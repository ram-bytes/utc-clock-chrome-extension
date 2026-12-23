'use strict';

// Epochs, all the way to what a clock shows: typed digits, the clock someone gets
// by searching, and its time, date and offset.

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const { detectAndConvert, formatInZone } = require('../converter.js');
const { ZONES }  = require('../zones.js');
const { PLACES } = require('../places.js');
const { UTC_CLOCK, cityClock, airportClock, zoneClock, timeText, dateText, zoneText, findClocks } = require('../clocks.js');

const KINDS = { city: /^Cities/, airport: /^Airports$/, zone: /^Time zones$/ };

// The clock at the top of its group in the search.
function find(kind, text) {
  const group = findClocks(text, PLACES, ZONES).find(({ title }) => KINDS[kind].test(title));
  assert.ok(group, `no ${kind} found for "${text}"`);
  return group.clocks[0];
}

const offsetOf = (ms, clock) => zoneText(ms, clock).match(/UTC[+-]\d\d:\d\d$/)[0];

function shows(epoch, clock) {
  const { ms } = detectAndConvert(epoch);
  return `${timeText(ms, clock.iana, { h24: true, seconds: true })} ${dateText(ms, clock.iana)} ${offsetOf(ms, clock)}`;
}

// ── winter and summer ────────────────────────────────────────────────────────

const WINTER = '1768478400'; // Thu 15 Jan 2026 12:00:00 UTC
const SUMMER = '1784116800'; // Wed 15 Jul 2026 12:00:00 UTC

const CASES = [
  // [kind, search, name on the clock, winter, summer]
  ['city', 'new york',    'New York',    '07:00:00 Thu, Jan 15, 2026 UTC-05:00', '08:00:00 Wed, Jul 15, 2026 UTC-04:00'],
  ['city', 'chicago',     'Chicago',     '06:00:00 Thu, Jan 15, 2026 UTC-06:00', '07:00:00 Wed, Jul 15, 2026 UTC-05:00'],
  ['city', 'denver',      'Denver',      '05:00:00 Thu, Jan 15, 2026 UTC-07:00', '06:00:00 Wed, Jul 15, 2026 UTC-06:00'],
  ['city', 'phoenix',     'Phoenix',     '05:00:00 Thu, Jan 15, 2026 UTC-07:00', '05:00:00 Wed, Jul 15, 2026 UTC-07:00'], // no summer time
  ['city', 'los angeles', 'Los Angeles', '04:00:00 Thu, Jan 15, 2026 UTC-08:00', '05:00:00 Wed, Jul 15, 2026 UTC-07:00'],
  ['city', 'honolulu',    'Honolulu',    '02:00:00 Thu, Jan 15, 2026 UTC-10:00', '02:00:00 Wed, Jul 15, 2026 UTC-10:00'],
  ['city', 'london',      'London',      '12:00:00 Thu, Jan 15, 2026 UTC+00:00', '13:00:00 Wed, Jul 15, 2026 UTC+01:00'],
  ['city', 'paris',       'Paris',       '13:00:00 Thu, Jan 15, 2026 UTC+01:00', '14:00:00 Wed, Jul 15, 2026 UTC+02:00'],
  ['city', 'bengaluru',   'Bengaluru',   '17:30:00 Thu, Jan 15, 2026 UTC+05:30', '17:30:00 Wed, Jul 15, 2026 UTC+05:30'],
  ['city', 'kathmandu',   'Kathmandu',   '17:45:00 Thu, Jan 15, 2026 UTC+05:45', '17:45:00 Wed, Jul 15, 2026 UTC+05:45'],
  ['city', 'tokyo',       'Tokyo',       '21:00:00 Thu, Jan 15, 2026 UTC+09:00', '21:00:00 Wed, Jul 15, 2026 UTC+09:00'],
  ['city', 'sydney',      'Sydney',      '23:00:00 Thu, Jan 15, 2026 UTC+11:00', '22:00:00 Wed, Jul 15, 2026 UTC+10:00'], // summer is January
  ['city', 'auckland',    'Auckland',    '01:00:00 Fri, Jan 16, 2026 UTC+13:00', '00:00:00 Thu, Jul 16, 2026 UTC+12:00'],

  ['airport', 'JFK', 'JFK', '07:00:00 Thu, Jan 15, 2026 UTC-05:00', '08:00:00 Wed, Jul 15, 2026 UTC-04:00'],
  ['airport', 'ORD', 'ORD', '06:00:00 Thu, Jan 15, 2026 UTC-06:00', '07:00:00 Wed, Jul 15, 2026 UTC-05:00'],
  ['airport', 'DEN', 'DEN', '05:00:00 Thu, Jan 15, 2026 UTC-07:00', '06:00:00 Wed, Jul 15, 2026 UTC-06:00'],
  ['airport', 'PHX', 'PHX', '05:00:00 Thu, Jan 15, 2026 UTC-07:00', '05:00:00 Wed, Jul 15, 2026 UTC-07:00'],
  ['airport', 'SFO', 'SFO', '04:00:00 Thu, Jan 15, 2026 UTC-08:00', '05:00:00 Wed, Jul 15, 2026 UTC-07:00'],
  ['airport', 'ANC', 'ANC', '03:00:00 Thu, Jan 15, 2026 UTC-09:00', '04:00:00 Wed, Jul 15, 2026 UTC-08:00'],
  ['airport', 'YYT', 'YYT', '08:30:00 Thu, Jan 15, 2026 UTC-03:30', '09:30:00 Wed, Jul 15, 2026 UTC-02:30'],
  ['airport', 'GRU', 'GRU', '09:00:00 Thu, Jan 15, 2026 UTC-03:00', '09:00:00 Wed, Jul 15, 2026 UTC-03:00'],
  ['airport', 'LHR', 'LHR', '12:00:00 Thu, Jan 15, 2026 UTC+00:00', '13:00:00 Wed, Jul 15, 2026 UTC+01:00'],
  ['airport', 'FRA', 'FRA', '13:00:00 Thu, Jan 15, 2026 UTC+01:00', '14:00:00 Wed, Jul 15, 2026 UTC+02:00'],
  ['airport', 'DXB', 'DXB', '16:00:00 Thu, Jan 15, 2026 UTC+04:00', '16:00:00 Wed, Jul 15, 2026 UTC+04:00'],
  ['airport', 'DEL', 'DEL', '17:30:00 Thu, Jan 15, 2026 UTC+05:30', '17:30:00 Wed, Jul 15, 2026 UTC+05:30'],
  ['airport', 'SIN', 'SIN', '20:00:00 Thu, Jan 15, 2026 UTC+08:00', '20:00:00 Wed, Jul 15, 2026 UTC+08:00'],
  ['airport', 'HND', 'HND', '21:00:00 Thu, Jan 15, 2026 UTC+09:00', '21:00:00 Wed, Jul 15, 2026 UTC+09:00'],
  ['airport', 'ADL', 'ADL', '22:30:00 Thu, Jan 15, 2026 UTC+10:30', '21:30:00 Wed, Jul 15, 2026 UTC+09:30'],
  ['airport', 'SYD', 'SYD', '23:00:00 Thu, Jan 15, 2026 UTC+11:00', '22:00:00 Wed, Jul 15, 2026 UTC+10:00'],
  ['airport', 'heathrow', 'LHR', '12:00:00 Thu, Jan 15, 2026 UTC+00:00', '13:00:00 Wed, Jul 15, 2026 UTC+01:00'],

  // A time zone's clock follows its place all year, so EST and EDT show the same.
  ['zone', 'UTC',      'UTC',      '12:00:00 Thu, Jan 15, 2026 UTC+00:00', '12:00:00 Wed, Jul 15, 2026 UTC+00:00'],
  ['zone', 'AEST',     'AEST',     '23:00:00 Thu, Jan 15, 2026 UTC+11:00', '22:00:00 Wed, Jul 15, 2026 UTC+10:00'],
  ['zone', 'BST',      'BST',      '12:00:00 Thu, Jan 15, 2026 UTC+00:00', '13:00:00 Wed, Jul 15, 2026 UTC+01:00'],
  ['zone', 'CDT',      'CDT',      '06:00:00 Thu, Jan 15, 2026 UTC-06:00', '07:00:00 Wed, Jul 15, 2026 UTC-05:00'],
  ['zone', 'CEST',     'CEST',     '13:00:00 Thu, Jan 15, 2026 UTC+01:00', '14:00:00 Wed, Jul 15, 2026 UTC+02:00'],
  ['zone', 'CET',      'CET',      '13:00:00 Thu, Jan 15, 2026 UTC+01:00', '14:00:00 Wed, Jul 15, 2026 UTC+02:00'],
  ['zone', 'China ST', 'China ST', '20:00:00 Thu, Jan 15, 2026 UTC+08:00', '20:00:00 Wed, Jul 15, 2026 UTC+08:00'],
  ['zone', 'CST',      'CST',      '06:00:00 Thu, Jan 15, 2026 UTC-06:00', '07:00:00 Wed, Jul 15, 2026 UTC-05:00'],
  ['zone', 'EDT',      'EDT',      '07:00:00 Thu, Jan 15, 2026 UTC-05:00', '08:00:00 Wed, Jul 15, 2026 UTC-04:00'],
  ['zone', 'EST',      'EST',      '07:00:00 Thu, Jan 15, 2026 UTC-05:00', '08:00:00 Wed, Jul 15, 2026 UTC-04:00'],
  ['zone', 'IST',      'IST',      '17:30:00 Thu, Jan 15, 2026 UTC+05:30', '17:30:00 Wed, Jul 15, 2026 UTC+05:30'],
  ['zone', 'JST',      'JST',      '21:00:00 Thu, Jan 15, 2026 UTC+09:00', '21:00:00 Wed, Jul 15, 2026 UTC+09:00'],
  ['zone', 'KST',      'KST',      '21:00:00 Thu, Jan 15, 2026 UTC+09:00', '21:00:00 Wed, Jul 15, 2026 UTC+09:00'],
  ['zone', 'MDT',      'MDT',      '05:00:00 Thu, Jan 15, 2026 UTC-07:00', '06:00:00 Wed, Jul 15, 2026 UTC-06:00'],
  ['zone', 'MSK',      'MSK',      '15:00:00 Thu, Jan 15, 2026 UTC+03:00', '15:00:00 Wed, Jul 15, 2026 UTC+03:00'],
  ['zone', 'MST',      'MST',      '05:00:00 Thu, Jan 15, 2026 UTC-07:00', '06:00:00 Wed, Jul 15, 2026 UTC-06:00'],
  ['zone', 'PDT',      'PDT',      '04:00:00 Thu, Jan 15, 2026 UTC-08:00', '05:00:00 Wed, Jul 15, 2026 UTC-07:00'],
  ['zone', 'PST',      'PST',      '04:00:00 Thu, Jan 15, 2026 UTC-08:00', '05:00:00 Wed, Jul 15, 2026 UTC-07:00'],
  ['zone', 'SGT',      'SGT',      '20:00:00 Thu, Jan 15, 2026 UTC+08:00', '20:00:00 Wed, Jul 15, 2026 UTC+08:00'],
];

for (const [kind, text, name, winter, summer] of CASES) {
  test(`${kind} – "${text}" in winter and summer`, () => {
    const clock = find(kind, text);
    assert.equal(clock.kind, kind);
    assert.equal(clock.name, name);
    assert.equal(shows(WINTER, clock), winter);
    assert.equal(shows(SUMMER, clock), summer);
  });
}

test('time zones – every one in the list is tested above', () => {
  const tested = CASES.filter(([kind]) => kind === 'zone').map(([, , name]) => name);
  assert.deepEqual(tested.sort(), ['UTC', ...ZONES.map((z) => z.abbr)].sort());
});

// ── the days clocks change ───────────────────────────────────────────────────

const CHANGES = [
  // [kind, search, what happens, first epoch after it, a second before, at the change]
  ['city',    'new york', 'skips 2 AM in March',      '1772953200', '01:59:59 Sun, Mar 8, 2026 UTC-05:00', '03:00:00 Sun, Mar 8, 2026 UTC-04:00'],
  ['airport', 'JFK',      'repeats 1 AM in November', '1793512800', '01:59:59 Sun, Nov 1, 2026 UTC-04:00', '01:00:00 Sun, Nov 1, 2026 UTC-05:00'],
  ['zone',    'PST',      'skips 2 AM in March',      '1772964000', '01:59:59 Sun, Mar 8, 2026 UTC-08:00', '03:00:00 Sun, Mar 8, 2026 UTC-07:00'],
  ['city',    'london',   'skips 1 AM in March',      '1774746000', '00:59:59 Sun, Mar 29, 2026 UTC+00:00', '02:00:00 Sun, Mar 29, 2026 UTC+01:00'],
  ['airport', 'LHR',      'repeats 1 AM in October',  '1792890000', '01:59:59 Sun, Oct 25, 2026 UTC+01:00', '01:00:00 Sun, Oct 25, 2026 UTC+00:00'],
  ['airport', 'SYD',      'repeats 2 AM in April',    '1775318400', '02:59:59 Sun, Apr 5, 2026 UTC+11:00', '02:00:00 Sun, Apr 5, 2026 UTC+10:00'],
  ['city',    'sydney',   'skips 2 AM in October',    '1791043200', '01:59:59 Sun, Oct 4, 2026 UTC+10:00', '03:00:00 Sun, Oct 4, 2026 UTC+11:00'],
];

for (const [kind, text, what, epoch, before, after] of CHANGES) {
  test(`clocks change – ${kind} "${text}" ${what}`, () => {
    const clock = find(kind, text);
    assert.equal(shows(String(Number(epoch) - 1), clock), before);
    assert.equal(shows(epoch, clock), after);
  });
}

// ── kinds of epoch ───────────────────────────────────────────────────────────

test('epoch – seconds, milliseconds, microseconds and nanoseconds show the same on every kind of clock', () => {
  for (const clock of [find('city', 'new york'), find('airport', 'LHR'), find('zone', 'JST'), UTC_CLOCK]) {
    for (const extra of ['000', '000000', '000000000']) assert.equal(shows(SUMMER + extra, clock), shows(SUMMER, clock));
  }
});

const EPOCHS = [
  // [epoch, UTC, New York, HND]
  ['0',          '00:00:00 Thu, Jan 1, 1970 UTC+00:00',  '19:00:00 Wed, Dec 31, 1969 UTC-05:00', '09:00:00 Thu, Jan 1, 1970 UTC+09:00'],
  ['999999999',  '01:46:39 Sun, Sep 9, 2001 UTC+00:00',  '21:46:39 Sat, Sep 8, 2001 UTC-04:00',  '10:46:39 Sun, Sep 9, 2001 UTC+09:00'],
  ['1709208000', '12:00:00 Thu, Feb 29, 2024 UTC+00:00', '07:00:00 Thu, Feb 29, 2024 UTC-05:00', '21:00:00 Thu, Feb 29, 2024 UTC+09:00'],
  ['1767225599', '23:59:59 Wed, Dec 31, 2025 UTC+00:00', '18:59:59 Wed, Dec 31, 2025 UTC-05:00', '08:59:59 Thu, Jan 1, 2026 UTC+09:00'],
  ['2147483648', '03:14:08 Tue, Jan 19, 2038 UTC+00:00', '22:14:08 Mon, Jan 18, 2038 UTC-05:00', '12:14:08 Tue, Jan 19, 2038 UTC+09:00'],
];

for (const [epoch, utc, newYork, haneda] of EPOCHS) {
  test(`epoch – ${epoch} on UTC, city and airport clocks`, () => {
    assert.equal(shows(epoch, UTC_CLOCK), utc);
    assert.equal(shows(epoch, find('city', 'new york')), newYork);
    assert.equal(shows(epoch, find('airport', 'HND')), haneda);
  });
}

// ── every clock there is ─────────────────────────────────────────────────────

test('every city, airport and time zone – its time and date are UTC plus its offset', () => {
  const clocks = [
    UTC_CLOCK, ...ZONES.map(zoneClock),
    ...PLACES.flatMap((p) => [cityClock(p), ...p.airports.map((a) => airportClock(p, a.code))])
  ];
  assert.ok(clocks.length > 4700);

  for (const epoch of [WINTER, SUMMER]) {
    const { ms } = detectAndConvert(epoch);
    for (const clock of clocks) {
      const [, sign, h, m] = offsetOf(ms, clock).match(/([+-])(\d\d):(\d\d)/);
      const local = new Date(ms + Number(`${sign}1`) * (h * 60 + Number(m)) * 60000);
      const [weekday, day, month, year] = local.toUTCString().replace(',', '').split(' ');
      assert.equal(
        shows(epoch, clock),
        `${local.toISOString().slice(11, 19)} ${weekday}, ${month} ${Number(day)}, ${year} ${offsetOf(ms, clock)}`,
        `${clock.name}, ${clock.place}`
      );
    }
  }
});

test('every airport – typing its code finds it first, on its city\'s time', () => {
  for (const p of PLACES) {
    for (const { code } of p.airports) assert.deepEqual(find('airport', code), airportClock(p, code));
  }
});

test('on-page box – summer time, in every zone it offers', () => {
  for (const { abbr, iana } of ZONES) {
    const { ms }  = detectAndConvert(SUMMER);
    const [time]  = shows(SUMMER, find('zone', abbr)).split(' ');
    assert.equal(formatInZone(new Date(ms), iana, abbr), `${abbr}: 2026-07-15 ${time} (Wed)`);
  }
});
