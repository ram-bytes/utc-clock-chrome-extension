'use strict';

// Time zones offered in the popup's Zone menu and in the on-page box.
// `city` is only shown in the on-page box, where the list is searchable.
const ZONES = [
  { abbr: 'AEST',     iana: 'Australia/Sydney',    city: 'Sydney' },
  { abbr: 'BST',      iana: 'Europe/London',       city: 'London' },
  { abbr: 'CDT',      iana: 'America/Chicago',     city: 'Chicago' },
  { abbr: 'CEST',     iana: 'Europe/Paris',        city: 'Paris' },
  { abbr: 'CET',      iana: 'Europe/Paris',        city: 'Paris' },
  { abbr: 'China ST', iana: 'Asia/Shanghai',       city: 'Shanghai' },
  { abbr: 'CST',      iana: 'America/Chicago',     city: 'Chicago' },
  { abbr: 'EDT',      iana: 'America/New_York',    city: 'New York' },
  { abbr: 'EST',      iana: 'America/New_York',    city: 'New York' },
  { abbr: 'IST',      iana: 'Asia/Kolkata',        city: 'Kolkata' },
  { abbr: 'JST',      iana: 'Asia/Tokyo',          city: 'Tokyo' },
  { abbr: 'KST',      iana: 'Asia/Seoul',          city: 'Seoul' },
  { abbr: 'MDT',      iana: 'America/Denver',      city: 'Denver' },
  { abbr: 'MSK',      iana: 'Europe/Moscow',       city: 'Moscow' },
  { abbr: 'MST',      iana: 'America/Denver',      city: 'Denver' },
  { abbr: 'PDT',      iana: 'America/Los_Angeles', city: 'Los Angeles' },
  { abbr: 'PST',      iana: 'America/Los_Angeles', city: 'Los Angeles' },
  { abbr: 'SGT',      iana: 'Asia/Singapore',      city: 'Singapore' },
];

if (typeof module !== 'undefined') module.exports = { ZONES };
