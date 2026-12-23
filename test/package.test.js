'use strict';

// Checks on the files that ship: the zone list, and that nothing refers to a
// missing file.

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const fs       = require('node:fs');
const path     = require('node:path');
const { ZONES } = require('../zones.js');
const { formatInZone } = require('../converter.js');

const ROOT     = path.join(__dirname, '..');
const read     = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists   = (file) => fs.existsSync(path.join(ROOT, file));
const manifest = JSON.parse(read('manifest.json'));

test('zones – 18 zones, each abbreviation listed once', () => {
  assert.equal(ZONES.length, 18);
  assert.equal(new Set(ZONES.map((z) => z.abbr)).size, 18);
});

test('zones – every zone has a city and can be converted', () => {
  for (const { abbr, iana, city } of ZONES) {
    assert.ok(city, `${abbr} has no city`);
    assert.match(formatInZone(new Date(0), iana, abbr), /: (1969-12-31|1970-01-01) \d\d:\d\d:\d\d \(\w{3}\)$/);
  }
});

test('manifest – every file it names exists', () => {
  const files = [...Object.values(manifest.icons), manifest.background.service_worker, manifest.action.default_popup];
  assert.deepEqual(files.filter((file) => !exists(file)), []);
});

test('manifest – icons are the size they claim', () => {
  for (const [size, file] of Object.entries(manifest.icons)) {
    const png = fs.readFileSync(path.join(ROOT, file));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [Number(size), Number(size)], file);
  }
});

// Site access would show every current user a permission warning on update.
test('manifest – asks for no access to websites', () => {
  assert.equal(manifest.host_permissions, undefined);
  assert.equal(manifest.content_scripts, undefined);
  assert.deepEqual(manifest.permissions, ['activeTab', 'alarms', 'contextMenus', 'scripting', 'storage']);
});

test('popup – every script and stylesheet it loads exists', () => {
  const files = [...read('popup.html').matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(files.includes('popup.js') && files.includes('zones.js'));
  assert.deepEqual(files.filter((file) => !exists(file)), []);
});

test('popup – Zone menu starts on "Pick a zone" with "+ Clock" off', () => {
  const html = read('popup.html');
  assert.match(html, /<option value="" disabled selected hidden>Pick a zone<\/option>/);
  assert.match(html, /<button id="add-zone"[^>]* disabled>/);
});
