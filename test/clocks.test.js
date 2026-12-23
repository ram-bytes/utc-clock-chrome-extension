'use strict';

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const { ZONES }  = require('../zones.js');
const { PLACES } = require('../places.js');
const {
  UTC_CLOCK, DEFAULT_SETTINGS, DAY, QUARTER, STEPS, shortPlace, firstClocks,
  timeText, dateText, zoneText, distanceText, isNight, minuteText,
  momentAt, stepAt, barParts, findClocks
} = require('../clocks.js');

const HOURS  = DEFAULT_SETTINGS;
const WINTER = Date.UTC(2026, 11, 23, 6, 41, 12); // Wed 23 Dec 2026 06:41:12 UTC
const SUMMER = Date.UTC(2026, 6, 1, 12, 0, 0);
const MIN    = 60 * 1000;

const search = (text) => findClocks(text, PLACES, ZONES);
const titles = (text) => search(text).map((g) => g.title);
const first  = (text) => search(text)[0].clocks[0];
const clock  = (text) => first(text);

// ── first clocks ─────────────────────────────────────────────────────────────

test('first clocks – a new user gets UTC, New York, London and Tokyo', () => {
  const clocks = firstClocks({}, ZONES, PLACES);
  assert.deepEqual(clocks.map((c) => `${c.kind} ${c.name} ${c.iana}`), [
    'zone UTC UTC', 'city New York America/New_York', 'city London Europe/London', 'city Tokyo Asia/Tokyo'
  ]);
});

test('first clocks – an existing user keeps their zones in order, with UTC on top', () => {
  const saved = {
    colorPair: { bg: '#000000', accent: '#ffab00' },
    worldZones: [{ abbr: 'JST', iana: 'Asia/Tokyo' }, { abbr: 'EST', iana: 'America/New_York' }]
  };
  assert.deepEqual(firstClocks(saved, ZONES, PLACES), [
    UTC_CLOCK,
    { kind: 'zone', name: 'JST', place: 'Japan', iana: 'Asia/Tokyo' },
    { kind: 'zone', name: 'EST', place: 'Eastern Time', iana: 'America/New_York' }
  ]);
});

test('first clocks – an existing user with no zones still sees only UTC', () => {
  assert.deepEqual(firstClocks({ colorPair: { accent: '#ffab00' } }, ZONES, PLACES), [UTC_CLOCK]);
  assert.deepEqual(firstClocks({ colorPair: { accent: '#ffab00' }, worldZones: [] }, ZONES, PLACES), [UTC_CLOCK]);
});

// ── text on a clock ──────────────────────────────────────────────────────────

test('time – 12-hour and 24-hour, with seconds', () => {
  const ny = (h24) => timeText(WINTER, 'America/New_York', { h24, seconds: true }).replace(/\s/g, ' ');
  assert.equal(ny(false), '1:41:12 AM');
  assert.equal(ny(true), '01:41:12');
  assert.equal(timeText(Date.UTC(2026, 0, 1), 'UTC', { h24: true, seconds: true }), '00:00:00');
});

test('time – 12-hour and 24-hour, without seconds', () => {
  const ny = (h24) => timeText(WINTER, 'America/New_York', { h24, seconds: false }).replace(/\s/g, ' ');
  assert.equal(ny(false), '1:41 AM');
  assert.equal(ny(true), '01:41');
  assert.equal(timeText(Date.UTC(2026, 0, 1), 'UTC', { h24: true, seconds: false }), '00:00');
});

test('settings – starts dark, with seconds showing', () => {
  assert.equal(DEFAULT_SETTINGS.theme, 'dark');
  assert.equal(DEFAULT_SETTINGS.seconds, true);
});

test('date – is the clock\'s own day', () => {
  assert.equal(dateText(WINTER, 'America/Los_Angeles'), 'Tue, Dec 22, 2026');
  assert.equal(dateText(WINTER, 'Asia/Tokyo'), 'Wed, Dec 23, 2026');
});

test('zone – letters and offset follow daylight saving', () => {
  assert.equal(zoneText(WINTER, clock('new york')), 'EST UTC-05:00');
  assert.equal(zoneText(SUMMER, clock('new york')), 'EDT UTC-04:00');
  assert.equal(zoneText(WINTER, clock('london')), 'GMT UTC+00:00');
  assert.equal(zoneText(SUMMER, clock('london')), 'BST UTC+01:00');
  assert.equal(zoneText(WINTER, clock('bengaluru')), 'IST UTC+05:30');
  assert.equal(zoneText(WINTER, clock('dubai')).endsWith('UTC+04:00'), true);
  assert.equal(zoneText(WINTER, UTC_CLOCK), 'UTC+00:00');
});

test('place – states show where they are well known, and long places are shortened', () => {
  assert.equal(clock('bengaluru').place, 'Karnataka, India');
  assert.equal(clock('paris').place, 'France');
  assert.equal(clock('new york').place, 'US');
  assert.equal(clock('singapore').place, 'Singapore');
  assert.equal(shortPlace(clock('sydney')), 'New South Wales');
  assert.equal(shortPlace(clock('los angeles')), 'California, US');
});

const DISTANCES = [
  [0, 'Just now'], [-42 * 1000, '42s ago'], [20 * 1000, 'In 20s'],
  [-3 * MIN, '3m ago'], [59.6 * MIN, 'In 1h'], [2 * 60 * MIN + 15 * MIN, 'In 2h 15m'], [-DAY, '24h ago'],
  [-DAY - 30 * MIN, '1 day ago'], [-3 * DAY, '3 days ago'], [5.5 * DAY, 'In 5 days'],
  [-30 * DAY, '1 month ago'], [31 * DAY, 'In 1 month'], [-365 * DAY, '1 year ago'], [-364 * DAY, '11 months ago'],
];
for (const [gap, expected] of DISTANCES) {
  test(`distance – ${expected}`, () => assert.equal(distanceText(WINTER + gap, WINTER), expected));
}

test('distance – far years', () => {
  assert.equal(distanceText(0, WINTER), '56 years ago');
  assert.equal(distanceText(Date.UTC(2286, 10, 20), WINTER), 'In 259 years');
});

// ── day and night ────────────────────────────────────────────────────────────

test('night – 6 PM to 7 AM on the clock\'s own time', () => {
  const tokyo = (h, m = 0) => Date.UTC(2026, 0, 2, h - 9, m);
  assert.equal(isNight(tokyo(17, 59), 'Asia/Tokyo', HOURS), false);
  assert.equal(isNight(tokyo(18), 'Asia/Tokyo', HOURS), true);
  assert.equal(isNight(tokyo(6, 59), 'Asia/Tokyo', HOURS), true);
  assert.equal(isNight(tokyo(7), 'Asia/Tokyo', HOURS), false);
  assert.equal(isNight(Date.UTC(2026, 0, 2, 3), 'UTC', HOURS), true);
  assert.equal(isNight(Date.UTC(2026, 0, 2, 12), 'UTC', HOURS), false);
});

test('night – hours that don\'t cross midnight', () => {
  const hours = { day: 10 * 60, evening: 2 * 60 };
  const at    = (h) => isNight(Date.UTC(2026, 0, 2, h), 'Africa/Abidjan', hours); // UTC+0
  assert.deepEqual([1, 2, 9, 10, 23].map(at), [false, true, true, false, false]);
});

test('night – minutes as text', () => {
  assert.deepEqual([0, 390, 720, 1320].map((m) => minuteText(m, false)), ['12:00 AM', '6:30 AM', '12:00 PM', '10:00 PM']);
  assert.deepEqual([0, 390, 1320].map((m) => minuteText(m, true)), ['00:00', '06:30', '22:00']);
});

// ── slider ───────────────────────────────────────────────────────────────────

const utc = (ms) => new Date(ms).toISOString().slice(5, 19);

test('slider – steps land on quarter hours, both ways', () => {
  assert.deepEqual([-2, -1, 0, 1, 2].map((n) => utc(momentAt(WINTER, n))),
    ['12-23T06:15:00', '12-23T06:30:00', '12-23T06:41:12', '12-23T06:45:00', '12-23T07:00:00']);
});

test('slider – from a middle that is already a quarter hour, no step repeats it', () => {
  const middle = Date.UTC(2026, 11, 23, 6, 45);
  assert.deepEqual([-1, 0, 1].map((n) => utc(momentAt(middle, n))), ['12-23T06:30:00', '12-23T06:45:00', '12-23T07:00:00']);
});

test('slider – every step finds its way back to itself', () => {
  for (const middle of [WINTER, Date.UTC(2026, 11, 23, 6, 45)]) {
    for (let step = -STEPS; step <= STEPS; step++) assert.equal(stepAt(middle, momentAt(middle, step)), step);
  }
});

test('slider – moments off the bar stay at its ends', () => {
  assert.equal(stepAt(WINTER, WINTER + 9 * DAY), STEPS);
  assert.equal(stepAt(WINTER, WINTER - 9 * DAY), -STEPS);
});

test('slider – day and night parts cover the whole bar and match each step', () => {
  for (const iana of ['America/New_York', 'Asia/Kolkata', 'Asia/Kathmandu', 'UTC']) {
    const parts = barParts(WINTER, iana, HOURS);
    assert.equal(parts[0].from, -STEPS);
    assert.equal(parts.at(-1).to, STEPS);
    parts.slice(1).forEach((part, i) => assert.equal(part.from, parts[i].to));
    for (const { night, from } of parts) {
      if (from !== 0) assert.equal(isNight(momentAt(WINTER, from), iana, HOURS), night);
    }
  }
  assert.equal(barParts(WINTER, 'UTC', HOURS).length, 5);
  assert.equal(barParts(WINTER, 'Asia/Tokyo', HOURS).length, 5);
});

test('slider – is a day each way', () => assert.equal(STEPS * QUARTER, DAY));

// ── search ───────────────────────────────────────────────────────────────────

test('search – nothing typed, nothing found', () => {
  assert.deepEqual(search('  '), []);
  assert.deepEqual(search('zzzz'), []);
});

test('search – what was typed decides which kind comes first', () => {
  assert.equal(titles('tok')[0], 'Cities');
  assert.equal(titles('JFK')[0], 'Airports');
  assert.equal(titles('TX')[0], 'Cities in Texas');
  assert.equal(titles('texas')[0], 'Cities in Texas');
  assert.equal(titles('PST')[0], 'Time zones');
  assert.equal(titles('ist')[0], 'Time zones');
});

test('search – the exact match is the first result', () => {
  const cases = {
    tokyo: 'Tokyo', 'new york': 'New York', JFK: 'JFK', est: 'EST', utc: 'UTC', gmt: 'UTC', heathrow: 'LHR',
    'san francisco': 'San Francisco', 'washington dc': 'Washington, DC', 'st louis': 'St. Louis', 'portland maine': 'Portland'
  };
  for (const [text, name] of Object.entries(cases)) assert.equal(first(text).name, name, text);
  assert.equal(first('portland maine').place, 'Maine, US');
});

test('search – a state lists its cities', () => {
  const texas = search('texas')[0].clocks.map((c) => c.name);
  assert.ok(['Austin', 'Dallas', 'Houston'].every((city) => texas.includes(city)));
});

test('search – a country lists its cities, largest first', () => {
  assert.deepEqual(search('japan')[0].clocks[0].name, 'Tokyo');
  assert.deepEqual(search('india')[0].clocks[0].name, 'Mumbai');
});

test('search – accents, old names and other spellings', () => {
  const cases = { 'sao paulo': 'São Paulo', zürich: 'Zurich', lodz: 'Łódź', bangalore: 'Bengaluru', bombay: 'Mumbai', nyc: 'New York', kiev: 'Kyiv' };
  for (const [text, name] of Object.entries(cases)) assert.equal(first(text).name, name, text);
});

test('search – the same state name in two countries says which', () => {
  assert.deepEqual(titles('punjab').slice(0, 2).sort(), ['Cities in Punjab, India', 'Cities in Punjab, Pakistan']);
});
