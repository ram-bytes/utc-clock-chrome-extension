'use strict';

importScripts('converter.js');

const DEFAULT_COLORS = { bg: '#000000', accent: '#ffab00' };
let currentColors = { ...DEFAULT_COLORS };

function drawUTCIcon(size) {
  const canvas = new OffscreenCanvas(size, size);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = currentColors.bg;
  ctx.fillRect(0, 0, size, size);

  const fontSize = Math.round(size * 0.55);
  ctx.fillStyle = currentColors.accent;
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('UTC', size / 2, size * 0.35);

  return ctx.getImageData(0, 0, size, size);
}

let iconCache = null;
let iconCacheKey = null;

function setUTCIcon() {
  const key = `${currentColors.bg}|${currentColors.accent}`;
  if (iconCacheKey !== key) {
    iconCache = {
      16:  drawUTCIcon(16),
      48:  drawUTCIcon(48),
      128: drawUTCIcon(128),
    };
    iconCacheKey = key;
  }
  chrome.action.setIcon({ imageData: iconCache });
}

let lastMinute = -1;

function updateBadge() {
  const now = new Date();
  const minute = now.getUTCMinutes();

  if (minute === lastMinute) return;
  lastMinute = minute;

  const h = String(now.getUTCHours());
  const m = String(minute).padStart(2, '0');

  chrome.action.setBadgeText({ text: `${h}:${m}` });
  chrome.action.setTitle({ title: now.toISOString().replace('T', ' ').substring(0, 16) + ' UTC' });
}

function applyColors() {
  chrome.action.setBadgeBackgroundColor({ color: currentColors.accent });
  chrome.action.setBadgeTextColor({ color: currentColors.bg });
  setUTCIcon();
  lastMinute = -1;
  updateBadge();
}

function scheduleNextMinute() {
  const now = Date.now();
  const nextMinute = Math.ceil(now / 60000) * 60000;
  chrome.alarms.create('tick', {
    when: nextMinute,
    periodInMinutes: 1
  });
}

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'tick') updateBadge();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.colorPair) {
    currentColors = changes.colorPair.newValue;
    applyColors();
  }
});

// initDone prevents double-init when onInstalled/onStartup fires on the same
// SW activation as the module-level call below.
let initDone = false;

function init() {
  if (initDone) return;
  initDone = true;
  chrome.storage.local.get('colorPair', (result) => {
    if (result.colorPair) currentColors = result.colorPair;
    applyColors();
    chrome.alarms.get('tick', (alarm) => {
      if (!alarm) scheduleNextMinute();
    });
  });
}

// onInstalled/onStartup registration tells Chrome to start this SW on browser
// launch and extension install — without them the icon stays blank until the
// first alarm fires.
chrome.runtime.onInstalled.addListener(init);
chrome.runtime.onStartup.addListener(init);
init(); // also covers alarm wakeup (neither event fires in that case)

// ── RIGHT-CLICK CONVERT ──────────────────────────────────────────────────────

// Switched off for now. To turn it back on, along with its tip in the popup, add
// "activeTab", "contextMenus" and "scripting" to the permissions in manifest.json.
// chrome.contextMenus only exists with that permission.

const CONVERT_MENU_ID = 'convert-selection';

if (chrome.contextMenus) {
  chrome.runtime.onInstalled.addListener(addConvertMenu);
  chrome.contextMenus.onClicked.addListener(convertSelection);
}

function addConvertMenu() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: CONVERT_MENU_ID,
      title: 'Convert with UTC Clock',
      contexts: ['selection']
    });
  });
}

async function showBoxIn(target, text) {
  const [{ result: loaded }] = await chrome.scripting.executeScript({
    target,
    func: () => typeof showTimestampBox === 'function'
  });
  if (!loaded) {
    await chrome.scripting.executeScript({ target, files: ['converter.js', 'zones.js', 'box.js'] });
  }
  await chrome.scripting.executeScript({
    target,
    func: (selected) => showTimestampBox(selected),
    args: [text]
  });
}

async function convertSelection(info, tab) {
  if (info.menuItemId !== CONVERT_MENU_ID) return;
  const text = info.selectionText || '';
  await chrome.storage.local.set({ tip: { used: true } }); // ends the popup's tip, see tip.js

  // The clicked frame first. If that's an embedded page from another site we
  // have no access to it, so use the top of the main page instead.
  for (const frameId of new Set([info.frameId ?? 0, 0])) {
    try {
      await showBoxIn({ tabId: tab.id, frameIds: [frameId] }, text);
      return;
    } catch {
      // No access to this frame; try the next option.
    }
  }

  // Chrome blocks extensions on some pages (e.g. the Web Store): use the popup.
  const pendingEpoch = findTimestamp(text);
  if (pendingEpoch) await chrome.storage.session.set({ pendingEpoch });
  await chrome.action.openPopup();
}
