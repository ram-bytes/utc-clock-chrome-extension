'use strict';

// Time zones offered in the popup's search and in the on-page box.
// `label` is shown in the popup, and `city` in the on-page box.
const ZONES = [
  { abbr: 'AEST',     iana: 'Australia/Sydney',    city: 'Sydney',      label: 'Eastern Australia' },
  { abbr: 'BST',      iana: 'Europe/London',       city: 'London',      label: 'UK' },
  { abbr: 'CDT',      iana: 'America/Chicago',     city: 'Chicago',     label: 'Central Time' },
  { abbr: 'CEST',     iana: 'Europe/Paris',        city: 'Paris',       label: 'Central Europe' },
  { abbr: 'CET',      iana: 'Europe/Paris',        city: 'Paris',       label: 'Central Europe' },
  { abbr: 'China ST', iana: 'Asia/Shanghai',       city: 'Shanghai',    label: 'China' },
  { abbr: 'CST',      iana: 'America/Chicago',     city: 'Chicago',     label: 'Central Time' },
  { abbr: 'EDT',      iana: 'America/New_York',    city: 'New York',    label: 'Eastern Time' },
  { abbr: 'EST',      iana: 'America/New_York',    city: 'New York',    label: 'Eastern Time' },
  { abbr: 'IST',      iana: 'Asia/Kolkata',        city: 'Kolkata',     label: 'India' },
  { abbr: 'JST',      iana: 'Asia/Tokyo',          city: 'Tokyo',       label: 'Japan' },
  { abbr: 'KST',      iana: 'Asia/Seoul',          city: 'Seoul',       label: 'South Korea' },
  { abbr: 'MDT',      iana: 'America/Denver',      city: 'Denver',      label: 'Mountain Time' },
  { abbr: 'MSK',      iana: 'Europe/Moscow',       city: 'Moscow',      label: 'Moscow' },
  { abbr: 'MST',      iana: 'America/Denver',      city: 'Denver',      label: 'Mountain Time' },
  { abbr: 'PDT',      iana: 'America/Los_Angeles', city: 'Los Angeles', label: 'Pacific Time' },
  { abbr: 'PST',      iana: 'America/Los_Angeles', city: 'Los Angeles', label: 'Pacific Time' },
  { abbr: 'SGT',      iana: 'Asia/Singapore',      city: 'Singapore',   label: 'Singapore' },
];

if (typeof module !== 'undefined') module.exports = { ZONES };
