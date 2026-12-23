'use strict';

// Checks on the files that ship: the zone and place lists, and that nothing
// refers to a missing file.

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const fs       = require('node:fs');
const path     = require('node:path');
const { ZONES } = require('../zones.js');
const { PLACES } = require('../places.js');
const { cityClock, clockId } = require('../clocks.js');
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
  assert.deepEqual(manifest.permissions, ['alarms', 'storage']);
});

test('popup – every script and stylesheet it loads exists', () => {
  const files = [...read('popup.html').matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(['popup.js', 'zones.js', 'places.js', 'clocks.js'].every((file) => files.includes(file)));
  assert.deepEqual(files.filter((file) => !exists(file)), []);
});

test('popup – every element popup.js looks up is in popup.html', () => {
  const ids = [...read('popup.js').matchAll(/\$\('([^']+)'\)/g)].map((m) => m[1]);
  assert.ok(ids.length > 20);
  assert.deepEqual(ids.filter((id) => !read('popup.html').includes(`id="${id}"`)), []);
});

test('starting color – amber in the popup and in the toolbar icon', () => {
  assert.match(read('popup.js'), /^let accent\s+= '#ffab00';/m);
  assert.match(read('popup.css'), /^  --accent: #ffab00;/m);
  assert.match(read('background.js'), /DEFAULT_COLORS = \{ bg: '#000000', accent: '#ffab00' \}/);
});

test('places – every place is complete and its time zone works', () => {
  assert.ok(PLACES.length > 3600);
  assert.deepEqual(PLACES.filter((p) => !p.city || !p.country || !p.iana), []);
  for (const iana of new Set(PLACES.map((p) => p.iana))) new Intl.DateTimeFormat('en-US', { timeZone: iana });
});

test('places – no clock or airport code is listed twice', () => {
  const ids   = PLACES.map((p) => clockId(cityClock(p)));
  const codes = PLACES.flatMap((p) => p.airports.map((a) => a.code));
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
  assert.equal(new Set(codes).size, codes.length);
  assert.deepEqual(codes.filter((code) => !/^[A-Z0-9]{3}$/.test(code)), []);
});

test('places – has the capital of every US state and Canadian province', () => {
  const US = 'AL Montgomery,AK Juneau,AZ Phoenix,AR Little Rock,CA Sacramento,CO Denver,CT Hartford,DE Dover,FL Tallahassee,GA Atlanta,HI Honolulu,ID Boise,IL Springfield,IN Indianapolis,IA Des Moines,KS Topeka,KY Frankfort,LA Baton Rouge,ME Augusta,MD Annapolis,MA Boston,MI Lansing,MN Saint Paul,MS Jackson,MO Jefferson City,MT Helena,NE Lincoln,NV Carson City,NH Concord,NJ Trenton,NM Santa Fe,NY Albany,NC Raleigh,ND Bismarck,OH Columbus,OK Oklahoma City,OR Salem,PA Harrisburg,RI Providence,SC Columbia,SD Pierre,TN Nashville,TX Austin,UT Salt Lake City,VT Montpelier,VA Richmond,WA Olympia,WV Charleston,WI Madison,WY Cheyenne';
  const CA = 'AB Edmonton,BC Victoria,MB Winnipeg,NB Fredericton,NL St. John\'s,NS Halifax,ON Toronto,PE Charlottetown,QC Quebec City,SK Regina,NT Yellowknife,NU Iqaluit,YT Whitehorse';
  const listed  = (country) => new Set(PLACES.filter((p) => p.country === country).map((p) => `${p.code} ${p.city}`));
  assert.deepEqual(US.split(',').filter((capital) => !listed('US').has(capital)), []);
  assert.deepEqual(CA.split(',').filter((capital) => !listed('Canada').has(capital)), []);
});
