'use strict';

function detectAndConvert(valStr) {
  const len = valStr.length;
  if (len <= 10) return { unit: 'seconds',      ms: Number(valStr) * 1000 };
  if (len <= 13) return { unit: 'milliseconds',  ms: Number(valStr) };
  if (len <= 16) return { unit: 'microseconds',  ms: Number(valStr.slice(0, -3)) };
  return            { unit: 'nanoseconds',   ms: Number(valStr.slice(0, -6)) };
}

// Finds the first Unix timestamp in selected text, e.g. `"ts": 1705320000,`.
// Returns its digits, or null. Needs 9+ digits so that ordinary numbers aren't
// read as dates in 1970, and skips negatives and digits inside IDs like a1b2.
function findTimestamp(text) {
  const plain = text.replace(/\b\d{1,3}(?:,\d{3}){2,}\b/g, (n) => n.replace(/,/g, ''));
  const match = plain.match(/(?<![A-Za-z0-9.])(?<!(?:^|[^A-Za-z0-9])-)\d{9,19}(?![A-Za-z0-9])/);
  return match ? match[0] : null;
}

function formatUTC(date) {
  const wd = date.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'short' });
  return `UTC: ${date.toISOString().replace('T', ' ').substring(0, 19)} (${wd})`;
}

function formatInZone(date, ianaZone, abbr) {
  const formatted = date.toLocaleString('en-CA', {
    timeZone: ianaZone,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hourCycle: 'h23'
  }).replace(', ', ' ');
  // Weekday from the zone itself, so it follows that zone's calendar day.
  const wd = date.toLocaleDateString('en-US', { timeZone: ianaZone, weekday: 'short' });
  return `${abbr}: ${formatted} (${wd})`;
}

if (typeof module !== 'undefined') module.exports = { detectAndConvert, findTimestamp, formatUTC, formatInZone };
