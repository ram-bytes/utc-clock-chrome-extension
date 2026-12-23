'use strict';

// The popup's clocks, search and time slider. Pure logic, no DOM or chrome APIs.

// ── CLOCKS ───────────────────────────────────────────────────────────────────
// A clock is { kind: 'city' | 'airport' | 'zone', name, place, iana }. It's saved
// whole, so a saved clock keeps working if the lists in places.js change.

const UTC_CLOCK = { kind: 'zone', name: 'UTC', place: 'Universal Time', iana: 'UTC' };

// Countries whose states are well enough known to show on a city's clock.
const SHOWS_REGION = new Set(['US', 'Canada', 'Mexico', 'Brazil', 'UK', 'South Africa', 'India', 'Australia']);

function placeText({ city, region, country }) {
  const parts = [SHOWS_REGION.has(country) && region !== city && region, country !== city && country];
  return parts.filter(Boolean).join(', ') || country;
}

const cityClock    = (p) => ({ kind: 'city', name: p.city, place: placeText(p), iana: p.iana });
const airportClock = (p, code) => ({ kind: 'airport', name: code, place: `${p.city}, ${p.country}`, iana: p.iana });
const zoneClock    = (z) => ({ kind: 'zone', name: z.abbr, place: z.label, iana: z.iana });

const clockId = (c) => [c.kind, c.name, c.kind === 'city' ? c.place : ''].join(':');

// Room on a card for about 19 letters, so a longer place shows its state alone.
function shortPlace(clock) {
  const [region, country] = clock.place.split(', ');
  return clock.kind === 'city' && country && clock.place.length > 19 ? region : clock.place;
}

// The clocks to show when none are saved yet in today's format. Someone who has
// used an earlier version (which saved a color the first time its popup opened)
// keeps their time zones, with UTC on top as before. A new user gets a few cities.
function firstClocks({ worldZones, colorPair }, zones, places) {
  if (!worldZones && !colorPair) {
    const city = (name) => cityClock(places.find((p) => p.city === name));
    return [UTC_CLOCK, city('New York'), city('London'), city('Tokyo')];
  }
  const saved = Array.isArray(worldZones) ? worldZones : [];
  return [UTC_CLOCK, ...saved.map(({ abbr, iana }) => {
    const zone = zones.find((z) => z.abbr === abbr);
    return zone ? zoneClock(zone) : { kind: 'zone', name: abbr, place: iana, iana };
  })];
}

// ── TIME TEXT ────────────────────────────────────────────────────────────────

const formatters = new Map();

function formatter(locale, options) {
  const key = locale + JSON.stringify(options);
  if (!formatters.has(key)) formatters.set(key, new Intl.DateTimeFormat(locale, options));
  return formatters.get(key);
}

const zoneNamePart = (locale, iana, style, ms) =>
  formatter(locale, { timeZone: iana, timeZoneName: style }).formatToParts(ms).find((p) => p.type === 'timeZoneName').value;

function timeText(ms, iana, { h24, seconds }) {
  return formatter('en-US', {
    timeZone: iana, hour: h24 ? '2-digit' : 'numeric', minute: '2-digit', second: seconds ? '2-digit' : undefined, hourCycle: h24 ? 'h23' : 'h12'
  }).format(ms);
}

function dateText(ms, iana) {
  return formatter('en-US', { timeZone: iana, weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).format(ms);
}

function offsetText(ms, iana) {
  const name = zoneNamePart('en-US', iana, 'longOffset', ms); // "GMT-05:00", or "GMT" at zero
  return 'UTC' + (name === 'GMT' ? '+00:00' : name.slice(3));
}

// Browsers only know a zone's letters (CET, IST, JST) in the English, or language,
// of places that use them.
const NAME_LOCALES = ['en-US', 'en-GB', 'en-AU', 'en-NZ', 'en-IN', 'en-ZA', 'en-CA', 'en-HK', 'en-SG', 'ja-JP'];
const FIXED_NAMES  = { 'Europe/Moscow': 'MSK', 'Asia/Seoul': 'KST' };
const zoneNames    = new Map();

function zoneLetters(ms, iana, offset) {
  if (FIXED_NAMES[iana]) return FIXED_NAMES[iana];
  const key = iana + offset;
  if (!zoneNames.has(key)) {
    const names = NAME_LOCALES.map((locale) => zoneNamePart(locale, iana, 'short', ms));
    const letters = names.find((name) => /^[A-Z]{3,5}$/.test(name) && name !== 'UTC');
    zoneNames.set(key, letters || (offset === 'UTC+00:00' ? 'GMT' : '')); // some browsers say "GMT+0"
  }
  return zoneNames.get(key);
}

// "EST UTC-05:00". A time zone's own clock already has its letters as the name.
function zoneText(ms, clock) {
  const offset = offsetText(ms, clock.iana);
  return clock.kind === 'zone' ? offset : `${zoneLetters(ms, clock.iana, offset)} ${offset}`.trim();
}

// How far a moment is from now: "In 2h 15m", "3 days ago".
function distanceText(ms, now) {
  const say     = (text) => (ms > now ? `In ${text}` : `${text} ago`);
  const count   = (n, unit) => say(`${n.toLocaleString('en-US')} ${unit}${n === 1 ? '' : 's'}`);
  const gap     = Math.abs(ms - now);
  const minutes = Math.round(gap / 60000);

  if (gap < 1000) return 'Just now';
  if (gap < 60000) return say(`${Math.floor(gap / 1000)}s`);
  if (minutes < 60) return say(`${minutes}m`);
  if (minutes <= 24 * 60) return say(`${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ''}`);

  // Whole calendar months, so the same date last month is "1 month ago".
  const [from, to] = [new Date(Math.min(ms, now)), new Date(Math.max(ms, now))];
  const intoMonth  = (d) => d.getTime() - Date.UTC(d.getUTCFullYear(), d.getUTCMonth());
  const months     = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + to.getUTCMonth() - from.getUTCMonth()
    - (intoMonth(to) < intoMonth(from) ? 1 : 0);
  if (months < 1) return count(Math.max(1, Math.floor(gap / DAY)), 'day');
  return months < 12 ? count(months, 'month') : count(Math.floor(months / 12), 'year');
}

// ── DAY AND NIGHT ────────────────────────────────────────────────────────────
// `day` and `evening` are when each starts, in minutes after midnight on each clock's
// own time. Night here is everything from the evening on, until day starts.

const DEFAULT_SETTINGS = { theme: 'dark', h24: false, seconds: true, day: 7 * 60, evening: 18 * 60 };

function isNight(ms, iana, { day, evening }) {
  const [h, m] = formatter('en-GB', { timeZone: iana, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .format(ms).split(':').map(Number);
  const minute = h * 60 + m;
  return evening > day ? minute >= evening || minute < day : minute >= evening && minute < day;
}

function minuteText(minute, h24) {
  const h = Math.floor(minute / 60);
  const m = String(minute % 60).padStart(2, '0');
  return h24 ? `${String(h).padStart(2, '0')}:${m}` : `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`;
}

// ── TIME SLIDER ──────────────────────────────────────────────────────────────
// A bar shows 24 hours either side of its middle. The middle is now, or a moment
// further away once someone slides past an end or converts a far-off epoch. Every
// step off the middle is a quarter hour on the clock.

const DAY     = 24 * 60 * 60 * 1000;
const QUARTER = 15 * 60 * 1000;
const STEPS   = DAY / QUARTER; // on each side of the middle

const quarterBefore = (ms) => Math.floor(ms / QUARTER) * QUARTER;
const quarterAfter  = (ms) => Math.ceil(ms / QUARTER) * QUARTER;

function momentAt(middle, step) {
  if (step === 0) return middle;
  return (step > 0 ? quarterBefore(middle) : quarterAfter(middle)) + step * QUARTER;
}

// The step nearest a moment, kept on the bar. Only the middle itself is step 0.
function stepAt(middle, ms) {
  if (ms === middle) return 0;
  return ms > middle
    ? Math.min(STEPS, Math.max(1, Math.round((ms - quarterBefore(middle)) / QUARTER)))
    : Math.max(-STEPS, Math.min(-1, Math.round((ms - quarterAfter(middle)) / QUARTER)));
}

// The bar's day and night parts, as [{ night, from, to }] in steps.
function barParts(middle, iana, settings) {
  const nightAt = (step) => isNight(step === 0 ? quarterBefore(middle) : momentAt(middle, step), iana, settings);
  const parts   = [];
  for (let step = -STEPS; step < STEPS; step++) {
    const night = nightAt(step);
    const last  = parts[parts.length - 1];
    if (last && last.night === night) last.to = step + 1;
    else parts.push({ night, from: step, to: step + 1 });
  }
  return parts;
}

// ── SEARCH ───────────────────────────────────────────────────────────────────

const MAX_ROWS = 30; // in each group of results

const COUNTRY_NAMES = { US: 'united states of america usa', UK: 'united kingdom great britain', UAE: 'united arab emirates' };

const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/đ/g, 'd').replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/ı/g, 'i').replace(/ß/g, 'ss').replace(/æ/g, 'ae')
  .replace(/['.]/g, '').replace(/[\s,/-]+/g, ' ').trim();

// True when a word in the (plain) text starts with the (plain) query.
const hasWord = (text, query) => ` ${text}`.includes(` ${query}`);

let searchIndex = null;

function getSearchIndex(places) {
  searchIndex ??= places.map((p) => {
    const names   = [p.city, ...p.aliases].map(plain);
    const country = plain(`${p.country} ${COUNTRY_NAMES[p.country] || ''}`);
    return {
      p, names, country,
      region: plain(p.region),
      plainCountry: plain(p.country),
      code: p.code.toLowerCase(),
      all: [...names, plain(p.region), p.code.toLowerCase(), country].join(' '),
      airports: p.airports.map((a) => ({ ...a, plainCode: a.code.toLowerCase(), plainName: plain(a.name) }))
    };
  });
  return searchIndex;
}

// Finds clocks for what was typed, as [{ title, clocks }]. The kind it matches
// exactly comes first: PST is a time zone, JFK an airport, TX a state.
function findClocks(text, places, zones) {
  const query = plain(text);
  if (!query) return [];
  const words    = query.split(' ');
  const cities   = [];
  const airports = [];
  const states   = new Map();
  let exactCity = false, exactAirport = false, exactZone = false, exactCountry = false, exactUsState = false;

  for (const item of getSearchIndex(places)) {
    const { p, names } = item;

    if (item.region && (item.region === query || item.code === query || (query.length >= 4 && item.region.startsWith(query)))) {
      const key = `${p.region}|${p.country}`;
      if (!states.has(key)) states.set(key, { region: p.region, country: p.country, found: [] });
      states.get(key).found.push(p);
      if (p.country === 'US' && item.region === query) exactUsState = true;
    }

    const exact   = names.includes(query);
    const byName  = names.some((name) => hasWord(name, query))
      || (words.length > 1 && names.some((name) => hasWord(name, words[0])) && words.every((word) => hasWord(item.all, word)));
    const country = item.plainCountry === query;
    if (exact) exactCity = true;
    if (country) exactCountry = true;
    if (byName || country || (query.length >= 3 && hasWord(item.country, query))) {
      cities.push({ p, rank: exact || country ? 0 : names.some((name) => name.startsWith(query)) ? 1 : byName ? 2 : 3 });
    }

    for (const a of item.airports) {
      const exactCode = a.plainCode === query;
      if (exactCode) exactAirport = true;
      if (a.plainCode.startsWith(query) || (query.length >= 3 && (hasWord(names[0], query) || hasWord(a.plainName, query)))) {
        airports.push({ clock: airportClock(p, a.code), rank: exactCode ? 0 : 1 });
      }
    }
  }

  // "Tokyo" is also the name of its own state: that's a city, not a list of one.
  for (const [key, { region, found }] of states) {
    if (found.every((p) => p.city === region)) states.delete(key);
  }
  const inStates = new Set([...states.values()].flatMap((state) => state.found));
  const sameName = (region) => [...states.values()].filter((state) => state.region === region).length > 1;

  const zoneRows = [];
  for (const z of [{ abbr: 'UTC', iana: 'UTC', label: 'Universal Time' }, ...zones]) {
    const abbr  = plain(z.abbr);
    const exact = abbr === query || (abbr === 'utc' && query === 'gmt')
      || (query.length >= 4 && z.label.endsWith(' Time') && plain(z.label).startsWith(query)); // e.g. "pacific"
    if (exact) exactZone = true;
    if (exact || abbr.startsWith(query) || (query.length >= 4 && hasWord(plain(`${z.label} ${z.iana.replace('_', ' ')}`), query))) {
      zoneRows.push({ clock: zoneClock(z), rank: exact ? 0 : 1 });
    }
  }

  const byRank      = (a, b) => a.rank - b.rank; // equal ranks stay largest city first
  const group       = (title, clocks) => ({ title, clocks: clocks.slice(0, MAX_ROWS) });
  const cityGroup   = group('Cities', cities.filter(({ p }) => !inStates.has(p)).sort(byRank).map(({ p }) => cityClock(p)));
  const airGroup    = group('Airports', airports.sort(byRank).map((a) => a.clock));
  const zoneGroup   = group('Time zones', zoneRows.sort(byRank).map((z) => z.clock));
  const stateGroups = [...states.values()].map(({ region, country, found }) => {
    const title = `Cities in ${region}${sameName(region) ? `, ${country}` : ''}`;
    const isSame = (p) => plain(p.city) === query;
    return group(title, [...found].sort((a, b) => isSame(b) - isSame(a)).map(cityClock));
  });

  const cityInState = [...inStates].some((p) => plain(p.city) === query);
  const order = exactZone ? [zoneGroup, airGroup, ...stateGroups, cityGroup]
    : exactAirport ? [airGroup, ...stateGroups, cityGroup, zoneGroup]
    : (exactCity && !cityInState) || (exactCountry && !exactUsState) ? [cityGroup, ...stateGroups, airGroup, zoneGroup]
    : [...stateGroups, cityGroup, airGroup, zoneGroup];
  return order.filter((g) => g.clocks.length);
}

if (typeof module !== 'undefined') {
  module.exports = {
    UTC_CLOCK, DEFAULT_SETTINGS, DAY, QUARTER, STEPS,
    cityClock, airportClock, zoneClock, clockId, shortPlace, firstClocks,
    timeText, dateText, zoneText, distanceText, isNight, minuteText,
    momentAt, stepAt, barParts, findClocks
  };
}
