'use strict';

// Runs background.js against a fake `chrome`, to test the right-click converter.

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const fs       = require('node:fs');
const path     = require('node:path');
const vm       = require('node:vm');

const ROOT = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

const settle = () => new Promise((resolve) => setImmediate(resolve));

// blockedFrames: frame ids Chrome refuses to run scripts in.
// converterOn: false leaves out chrome.contextMenus, as Chrome does without the
// permission.
function loadBackground({ blockedFrames = [], alreadyLoaded = false, converterOn = true } = {}) {
  const calls     = { menus: [], injected: [], shown: [], local: {}, session: {}, popups: 0 };
  const listeners = { installed: [], clicked: [] };
  const event     = (list) => ({ addListener: (fn) => list.push(fn) });
  const noop      = () => {};

  const chrome = {
    action: {
      setIcon: noop, setBadgeText: noop, setTitle: noop,
      setBadgeBackgroundColor: noop, setBadgeTextColor: noop,
      openPopup: async () => { calls.popups++; }
    },
    alarms: { create: noop, get: noop, onAlarm: event([]) },
    contextMenus: {
      removeAll: (done) => { calls.menus = []; done(); },
      create: (item) => calls.menus.push(item),
      onClicked: event(listeners.clicked)
    },
    runtime: { onInstalled: event(listeners.installed), onStartup: event([]) },
    scripting: {
      executeScript: async ({ target, files, args }) => {
        const [frameId] = target.frameIds;
        if (blockedFrames.includes(frameId)) throw new Error('Cannot access contents of the page');
        if (files) calls.injected.push({ frameId, files: [...files] });
        if (args) calls.shown.push({ frameId, text: args[0] });
        return [{ result: alreadyLoaded }];
      }
    },
    storage: {
      onChanged: event([]),
      local:   { get: noop, set: async (items) => { Object.assign(calls.local, items); } },
      session: { set: async (items) => { Object.assign(calls.session, items); } }
    }
  };

  if (!converterOn) delete chrome.contextMenus;

  const context = vm.createContext({ chrome });
  context.importScripts = (...files) => files.forEach((file) => vm.runInContext(read(file), context));
  vm.runInContext(read('background.js'), context);

  return {
    calls,
    install: () => listeners.installed.forEach((fn) => fn()),
    click: async (info) => {
      listeners.clicked.forEach((fn) => fn({ menuItemId: 'convert-selection', frameId: 0, ...info }, { id: 1 }));
      await settle();
    }
  };
}

const plain = (value) => JSON.parse(JSON.stringify(value)); // drops the vm's own prototypes

test('background – adds one menu item, for selected text only', () => {
  const bg = loadBackground();
  bg.install();
  bg.install(); // e.g. an update
  assert.deepEqual(plain(bg.calls.menus), [
    { id: 'convert-selection', title: 'Convert with UTC Clock', contexts: ['selection'] }
  ]);
});

test('background – with the converter switched off, starts up and adds no menu item', () => {
  const bg = loadBackground({ converterOn: false });
  bg.install();
  assert.deepEqual(bg.calls.menus, []);
});

test('background – shows the box in the clicked frame with the selected text', async () => {
  const bg = loadBackground();
  await bg.click({ selectionText: '1705320000', frameId: 7 });
  assert.deepEqual(bg.calls.injected, [{ frameId: 7, files: ['converter.js', 'zones.js', 'box.js'] }]);
  assert.deepEqual(bg.calls.shown, [{ frameId: 7, text: '1705320000' }]);
  assert.equal(bg.calls.popups, 0);
});

test('background – does not load the box twice in the same page', async () => {
  const bg = loadBackground({ alreadyLoaded: true });
  await bg.click({ selectionText: '1705320000' });
  assert.deepEqual(bg.calls.injected, []);
  assert.equal(bg.calls.shown.length, 1);
});

test('background – uses the main page when the clicked frame is blocked', async () => {
  const bg = loadBackground({ blockedFrames: [7] });
  await bg.click({ selectionText: '1705320000', frameId: 7 });
  assert.deepEqual(bg.calls.shown, [{ frameId: 0, text: '1705320000' }]);
  assert.equal(bg.calls.popups, 0);
});

test('background – opens the popup with the timestamp when the page is blocked', async () => {
  const bg = loadBackground({ blockedFrames: [0] });
  await bg.click({ selectionText: '"ts": 1705320000,' });
  assert.deepEqual(plain(bg.calls.session), { pendingEpoch: '1705320000' });
  assert.equal(bg.calls.popups, 1);
});

test('background – using the converter marks the tip as used', async () => {
  const bg = loadBackground();
  await bg.click({ selectionText: '1705320000' });
  assert.deepEqual(plain(bg.calls.local), { tip: { used: true } });
});

test('background – ignores other menu items', async () => {
  const bg = loadBackground();
  await bg.click({ menuItemId: 'something-else', selectionText: '1705320000' });
  assert.deepEqual(plain(bg.calls.local), {});
  assert.deepEqual(bg.calls.shown, []);
});
