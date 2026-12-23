'use strict';

const $ = (id) => document.getElementById(id);

// Saved settings load a moment after the popup opens. This copy of the theme is
// there at once, so the light theme doesn't open with a flash of the dark one.
document.documentElement.dataset.theme = localStorage.getItem('theme') || DEFAULT_SETTINGS.theme;

// The same page is the toolbar popup and the window that openInWindow opens.
const inWindow = location.search === '?window';
document.documentElement.toggleAttribute('data-window', inWindow);

const mainView    = $('main-view');
const epochInput  = $('epoch');
const copyBtn     = $('copy');
const convertBtn  = $('convert');
const searchInput = $('search');
const resultsEl   = $('results');
const clocksEl    = $('clocks');

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ── STATE ────────────────────────────────────────────────────────────────────

let now      = Date.now();
let moment   = null; // the moment shown on every clock, or null for the current time
let middle   = null; // the moment in the middle of every bar, or null for the current time
let epoch    = null; // the digits that were converted, while their moment is shown
let typed    = null; // what's in the epoch field while someone is in it or has changed it
let clocks   = [];
let settings = { ...DEFAULT_SETTINGS };
let accent   = '#ffab00'; // until one is picked, as in background.js and popup.css

let countUse = () => {}; // set once the review line's state has loaded

const shownMoment = () => moment ?? now;
const barMiddle   = () => middle ?? now;

function show(next) {
  if ('moment' in next) moment = next.moment;
  if ('middle' in next) middle = next.middle;
  if ('epoch' in next) epoch = next.epoch;
  if ('typed' in next) typed = next.typed;
  render();
}

const backToNow = () => show({ moment: null, middle: null, epoch: null, typed: null });

// Bars stay centered on now for anything they can reach from there.
const middleFor = (ms) => (Math.abs(ms - now) <= DAY ? null : ms);

// ── EPOCH ────────────────────────────────────────────────────────────────────

let valueOnFocus = '';

epochInput.addEventListener('focus', () => {
  valueOnFocus = epochInput.value;
  typed = valueOnFocus; // holds still while someone is in the field
});
epochInput.addEventListener('blur', () => {
  if (epochInput.value === valueOnFocus) show({ typed: null });
  // Changed but not converted: leave it for them to convert or copy.
});

// Only digits, max 19 (nanoseconds up to year 2286)
epochInput.addEventListener('input', () => {
  typed = epochInput.value.replace(/\D/g, '').slice(0, 19);
  epochInput.value = typed;
  render();
});
epochInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  convertBtn.click();
});

function showEpoch(digits) {
  if (!/^\d+$/.test(digits)) return;
  const { ms } = detectAndConvert(digits);
  valueOnFocus = digits;
  show({ moment: ms, middle: middleFor(ms), epoch: digits, typed: null });
}

// Clicking a button blurs the field first, which can change its value, so take
// the value from when the button was pressed.
let pressedValue = null;
[copyBtn, convertBtn].forEach((btn) => btn.addEventListener('mousedown', () => { pressedValue = epochInput.value; }));
function takeValue() {
  const value = pressedValue ?? epochInput.value;
  pressedValue = null;
  return value;
}

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(takeValue());
  countUse();
});
convertBtn.addEventListener('click', () => {
  showEpoch(takeValue());
  countUse();
});
$('reset').addEventListener('click', backToNow);

// ── CLOCKS ───────────────────────────────────────────────────────────────────

const BADGES = { airport: 'Airport', zone: 'Time zone' };

let cards = []; // the parts of each clock's card that change, in the order of `clocks`

function saveClocks() {
  chrome.storage.local.set({ clocks });
}

function buildClocks() {
  cards = clocks.map((clock, i) => {
    const card = el('section', 'card clock');
    const top  = el('div', 'clock-top');

    const place = el('div', 'clock-place');
    const title = el('div', 'clock-title');
    title.append(el('span', 'clock-name', clock.name));
    if (BADGES[clock.kind]) title.append(el('span', 'badge', BADGES[clock.kind]));
    const line = el('div', 'clock-line');
    const zone = el('span');
    line.append(el('span', '', shortPlace(clock)), zone);
    place.append(title, line);

    const when = el('div', 'clock-moment');
    const time = el('div', 'clock-time');
    const date = el('div', 'clock-date');
    when.append(time, date);
    top.append(place, when);

    const bottom = el('div', 'clock-bar');
    const bar    = el('input', 'bar');
    Object.assign(bar, { type: 'range', min: -STEPS, max: STEPS, step: 1 });
    bar.setAttribute('aria-label', `${clock.name}, slide back or ahead in time`);
    bar.addEventListener('input', () => slideTo(Number(bar.value)));
    bar.addEventListener('pointerdown', grabBar);
    bar.addEventListener('keydown', keyPastEnd);
    const remove = el('button', 'remove', '×');
    remove.type  = 'button';
    remove.title = 'Remove';
    remove.setAttribute('aria-label', `Remove ${clock.name}`);
    remove.addEventListener('click', () => {
      clocks.splice(i, 1);
      saveClocks();
      buildClocks();
      render();
    });
    bottom.append(bar, remove);

    card.append(top, bottom);
    return { clock, card, zone, time, date, bar, trackKey: '' };
  });
  clocksEl.replaceChildren(...cards.map((c) => c.card));
  if (!clocks.length) clocksEl.append(el('div', 'no-clocks', 'No clocks. Search above to add one.'));
}

function addClock(clock) {
  clocks.push(clock);
  saveClocks();
  buildClocks();
  setQuery('');
  render();
  clocksEl.scrollTop = clocksEl.scrollHeight; // it's added at the end
  countUse();
}

// ── TIME SLIDER ──────────────────────────────────────────────────────────────

function slideTo(step) {
  const ms = step === 0 && middle === null ? null : momentAt(barMiddle(), step);
  show({ moment: ms, epoch: null, typed: null });
}

function slidePastEnd(way, steps) {
  const ms = moment + way * steps * QUARTER;
  show({ moment: ms, middle: ms - way * DAY, epoch: null, typed: null }); // the handle stays at the end
}

// Which end of the bar the handle is at: 1, -1, or 0 for neither.
function endReached() {
  if (moment === null) return 0;
  const step = stepAt(barMiddle(), moment);
  return Math.abs(step) === STEPS ? Math.sign(step) : 0;
}

const ROLL_EVERY = 100; // ms
const ROLL_DELAY = 4;   // ticks at an end before it starts to roll

// Holding the handle at either end keeps time rolling that way, a day about every
// 2.5 seconds at first, and then faster. Let go and the handle stays at that end;
// hold it there again to go further.
function grabBar() {
  let ticks = 0;
  const roll = setInterval(() => {
    const way = endReached();
    ticks = way ? ticks + 1 : 0;
    if (ticks >= ROLL_DELAY) slidePastEnd(way, ticks < 30 ? 4 : ticks < 65 ? 12 : 48);
  }, ROLL_EVERY);

  const release = new AbortController();
  const letGo   = () => {
    release.abort();
    clearInterval(roll);
  };
  ['pointerup', 'pointercancel', 'blur'].forEach((type) => window.addEventListener(type, letGo, { signal: release.signal }));
}

function keyPastEnd(e) {
  const way = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (!way || endReached() !== way) return;
  e.preventDefault();
  slidePastEnd(way, 1);
}

// Where the middle of the 16px handle sits, from 0 (the bar's left end) to 1.
const alongBar = (part, handle = 16) => `calc(${handle / 2}px + (100% - ${handle}px) * ${part.toFixed(4)})`;

function trackColors(clock) {
  const part = (step) => alongBar((step + STEPS) / (2 * STEPS));
  const stops = barParts(barMiddle(), clock.iana, settings)
    .map(({ night, from, to }) => `var(${night ? '--night' : '--accent-bar'}) ${part(from)} ${part(to)}`);
  return `linear-gradient(90deg, ${stops.join(', ')})`;
}

// ── DRAW ─────────────────────────────────────────────────────────────────────

function setText(node, text) {
  if (node.textContent !== text) node.textContent = text;
}

function render() {
  const ms    = shownMoment();
  const moved = moment !== null;
  const { h24 } = settings;

  const value = typed ?? epoch ?? String(Math.floor(ms / 1000));
  if (epochInput.value !== value) epochInput.value = value;
  const digits = typed ?? epoch; // the label follows what's being typed, before it's converted
  setText($('unit-label'), `Assumed: ${digits ? detectAndConvert(digits).unit : 'seconds'}`);
  setText($('when'), moved ? distanceText(ms, now) : 'Now');
  mainView.classList.toggle('moved', moved);
  // Digits that were typed but not converted can be undone too.
  $('reset').disabled = !moved && (typed === null || typed === valueOnFocus);

  // With no clocks left, a converted epoch still needs somewhere to show.
  $('utc-result').hidden = !(epoch && !clocks.length);
  setText($('utc-date'), dateText(ms, 'UTC'));
  setText($('utc-time'), `${timeText(ms, 'UTC', settings)} UTC`);

  const step     = moved ? stepAt(barMiddle(), ms) : 0;
  const nowPart  = (now - barMiddle()) / (2 * DAY) + 0.5;
  const nowMark  = nowPart < 0 || nowPart > 1 ? '-9px' : alongBar(nowPart, 14);
  const slid     = moved && !epoch;
  const trackKey = [Math.floor(barMiddle() / QUARTER), Math.ceil(barMiddle() / QUARTER), settings.day, settings.evening].join();
  const barTitle = 'Slide back or ahead in time. Hold at an end to keep going. '
    + `Grey is evening and night, ${minuteText(settings.evening, h24)} to ${minuteText(settings.day, h24)}.`;

  for (const card of cards) {
    const { clock, bar } = card;
    const date = dateText(ms, clock.iana);
    setText(card.zone, ` · ${zoneText(ms, clock)}`);
    setText(card.time, timeText(ms, clock.iana, settings));
    setText(card.date, date);
    card.time.classList.toggle('night', slid && isNight(ms, clock.iana, settings));
    card.date.classList.toggle('other-day', date !== dateText(now, clock.iana));

    if (bar.valueAsNumber !== step) bar.value = step;
    bar.setAttribute('aria-valuetext', $('when').textContent);
    bar.style.setProperty('--now', nowMark);
    if (card.trackKey !== trackKey) {
      card.trackKey = trackKey;
      bar.style.setProperty('--track', trackColors(clock));
    }
    bar.title = barTitle;
  }

  if (resultRows.length) {
    resultRows.forEach(({ clock, time, added }) => setText(time, added ? 'Added' : timeText(ms, clock.iana, settings)));
  }
  setText($('icon-badge'), new Date(now).toISOString().slice(11, 16).replace(/^0/, ''));
  fitWindow();
}

// Every tick waits for the next real second, so the clocks never run behind.
function tickOnTheSecond() {
  setTimeout(() => {
    tickOnTheSecond();
    now = Date.now();
    render();
  }, 1000 - Date.now() % 1000);
}
tickOnTheSecond();

// ── SEARCH ───────────────────────────────────────────────────────────────────

let resultRows  = []; // [{ clock, row, time, added }]
let highlighted = null;

function setQuery(text) {
  searchInput.value = text;
  renderResults();
}

function renderResults() {
  const searching = searchInput.value.trim() !== '';
  const ms        = shownMoment();
  mainView.classList.toggle('searching', searching);
  $('clear-search').hidden = !searching;
  resultsEl.hidden = !searching;
  searchInput.setAttribute('aria-expanded', String(searching));
  resultRows = [];
  resultsEl.replaceChildren();
  resultsEl.scrollTop = 0;

  if (searching) {
    const taken = new Set(clocks.map(clockId));
    for (const { title, clocks: found } of findClocks(searchInput.value, PLACES, ZONES)) {
      resultsEl.append(el('div', 'group-title', title));
      for (const clock of found) {
        const added = taken.has(clockId(clock));
        const row   = el('button', 'result');
        const text  = el('span', 'result-text');
        const time  = el('span', 'result-time');
        text.append(el('span', 'result-name', clock.name), el('span', 'result-line', `${clock.place} · ${zoneText(ms, clock)}`));
        row.append(text, time);
        Object.assign(row, { type: 'button', id: `result-${resultRows.length}`, tabIndex: -1, disabled: added });
        row.setAttribute('role', 'option');
        const item = { clock, row, time, added };
        row.addEventListener('click', () => {
          addClock(clock);
          searchInput.focus();
        });
        // mousemove, not mouseover: scrolling with the arrow keys shouldn't count.
        row.addEventListener('mousemove', () => { if (!added) highlight(item); });
        resultRows.push(item);
        resultsEl.append(row);
      }
    }
    if (!resultRows.length) {
      resultsEl.append(el('div', 'no-match', 'No match. Try a city, a state, an airport code or a time zone.'));
    }
  }
  highlight(resultRows.find((item) => !item.added) || null);
  render();
}

function highlight(item) {
  if (highlighted) highlighted.row.setAttribute('aria-selected', 'false');
  highlighted = item;
  if (item) {
    item.row.setAttribute('aria-selected', 'true');
    searchInput.setAttribute('aria-activedescendant', item.row.id);
  } else {
    searchInput.removeAttribute('aria-activedescendant');
  }
}

function moveHighlight(by) {
  const free = resultRows.filter((item) => !item.added);
  if (!free.length) return;
  highlight(free[(free.indexOf(highlighted) + by + free.length) % free.length]);
  highlighted.row.scrollIntoView({ block: 'nearest' });
}

searchInput.addEventListener('input', renderResults);
searchInput.addEventListener('keydown', (e) => {
  if (e.isComposing || !searchInput.value.trim()) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    moveHighlight(e.key === 'ArrowDown' ? 1 : -1);
  } else if (e.key === 'Enter' && highlighted) {
    e.preventDefault();
    addClock(highlighted.clock);
  } else if (e.key === 'Escape') {
    e.preventDefault(); // clears the search instead of closing the popup
    setQuery('');
  }
});
$('clear-search').addEventListener('click', () => {
  setQuery('');
  searchInput.focus();
});

// ── SETTINGS ─────────────────────────────────────────────────────────────────

const ICON_BG = '#000000';

const COLORS = [
  ['Indigo', '#6366f1'],
  ['White',  '#ffffff'],
  ['Green',  '#00ff00'],
  ['Cyan',   '#00e5ff'],
  ['Amber',  '#ffab00'],
  ['Red',    '#ff1744'],
  ['Blue',   '#448aff'],
  ['Orange', '#ff6d00'],
];

function showView(name) {
  mainView.hidden = name !== 'main';
  $('settings-view').hidden = name !== 'settings';
  fitWindow();
}

$('open-settings').addEventListener('click', () => { showView('settings'); $('close-settings').focus(); });
$('close-settings').addEventListener('click', () => { showView('main'); $('open-settings').focus(); });

$('format-toggle').addEventListener('click', () => saveSettings({ h24: !settings.h24 }));

function saveSettings(change) {
  settings = { ...settings, ...change };
  chrome.storage.local.set({ settings });
  renderSettings();
  render();
}

// background.js redraws the toolbar icon when colorPair changes.
function saveAccent(color) {
  accent = color;
  chrome.storage.local.set({ colorPair: { bg: ICON_BG, accent } });
  renderSettings();
}

const swatches = COLORS.map(([name, color]) => {
  const swatch = el('button', 'swatch');
  swatch.type  = 'button';
  swatch.title = name;
  swatch.setAttribute('aria-label', name);
  swatch.style.setProperty('--swatch', color);
  swatch.addEventListener('click', () => saveAccent(color));
  return { swatch, color };
});
const customSwatch = el('label', 'swatch');
const customInput  = el('input');
customSwatch.title = 'Pick any color';
customInput.type   = 'color';
customInput.setAttribute('aria-label', 'Pick any color');
customInput.addEventListener('input', () => saveAccent(customInput.value));
customSwatch.append(customInput);
$('colors').append(...swatches.map((s) => s.swatch), customSwatch);

const hourSelects = { day: $('day-start'), evening: $('evening-start') };
for (const [name, select] of Object.entries(hourSelects)) {
  for (let minute = 0; minute < 24 * 60; minute += 30) select.add(new Option('', minute));
  select.addEventListener('change', () => saveSettings({ [name]: Number(select.value) }));
}
$('theme-dark').addEventListener('click', () => saveSettings({ theme: 'dark' }));
$('theme-light').addEventListener('click', () => saveSettings({ theme: 'light' }));
$('format-12').addEventListener('click', () => saveSettings({ h24: false }));
$('format-24').addEventListener('click', () => saveSettings({ h24: true }));
$('seconds-show').addEventListener('click', () => saveSettings({ seconds: true }));
$('seconds-hide').addEventListener('click', () => saveSettings({ seconds: false }));

function renderSettings() {
  const { theme, h24, seconds, day, evening } = settings;

  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  document.documentElement.style.setProperty('--accent', accent);
  const isPreset = COLORS.some(([, color]) => color === accent);
  swatches.forEach(({ swatch, color }) => {
    swatch.classList.toggle('on', color === accent);
    swatch.setAttribute('aria-pressed', String(color === accent));
  });
  customSwatch.classList.toggle('on', !isPreset);
  customSwatch.style.setProperty('--swatch', isPreset ? 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)' : accent);
  customInput.value = accent;

  [
    ['theme-dark', theme === 'dark'], ['theme-light', theme === 'light'],
    ['format-12', !h24], ['format-24', h24],
    ['seconds-show', seconds], ['seconds-hide', !seconds]
  ].forEach(([id, on]) => {
    $(id).classList.toggle('on', on);
    $(id).setAttribute('aria-pressed', String(on));
  });

  const [format, otherFormat] = h24 ? [24, 12] : [12, 24];
  $('format-toggle').textContent = `${format}h`;
  $('format-toggle').title = `Switch to ${otherFormat}-hour time`;
  $('format-toggle').setAttribute('aria-label', `${format}-hour time, switch to ${otherFormat}-hour`);

  // Day and evening can't start at the same time.
  for (const [name, select] of Object.entries(hourSelects)) {
    const other = name === 'day' ? evening : day;
    for (const option of select.options) {
      option.text = minuteText(Number(option.value), h24);
      option.disabled = Number(option.value) === other;
    }
    select.value = settings[name];
  }

  const percent = (minute) => `${(minute / 14.4).toFixed(2)}%`;
  const [from, to]      = [Math.min(day, evening), Math.max(day, evening)];
  const [outer, inside] = evening > day ? ['--night', '--accent-bar'] : ['--accent-bar', '--night'];
  $('hours-bar').style.background = `linear-gradient(90deg, var(${outer}) ${percent(from)}, `
    + `var(${inside}) ${percent(from)} ${percent(to)}, var(${outer}) ${percent(to)})`;
  $('hours-preview').setAttribute('aria-label', `Evening and night are ${minuteText(evening, h24)} to ${minuteText(day, h24)}`);
  document.querySelectorAll('.hours-scale span').forEach((label) => {
    const text = minuteText(Number(label.dataset.minute), h24);
    label.textContent = h24 ? text : text.replace(':00', '');
  });
}

// ── OWN WINDOW ───────────────────────────────────────────────────────────────

const CONTENT_WIDTH = 380;
const SEARCH_HEIGHT = 560; // room for the list of results, as in the popup
const TITLE_BAR     = 28;  // a first guess, which fitWindow corrects

// How tall everything is, with the whole clock list in view.
function contentHeight() {
  if (mainView.hidden) return $('settings-view').offsetHeight;
  const height = mainView.offsetHeight + clocksEl.scrollHeight - clocksEl.clientHeight;
  return mainView.classList.contains('searching') ? Math.max(height, SEARCH_HEIGHT) : height;
}

// Moves a window's corner just enough for all of it to be on the screen. Chrome
// refuses to put a window mostly off it.
function onScreen(left, top, width, height) {
  const { availLeft, availTop, availWidth, availHeight } = window.screen;
  return {
    left: Math.round(Math.max(availLeft, Math.min(left, availLeft + availWidth - width))),
    top:  Math.round(Math.max(availTop, Math.min(top, availTop + availHeight - height)))
  };
}

// The popup sizes itself, but a window has to be told. It's resized only when the
// content's height changes, so a size someone dragged it to stays until then.
let fittedHeight = 0;

async function fitWindow() {
  if (!inWindow || !clocksEl.childElementCount) return; // no clocks are built until they've loaded
  const content = contentHeight();
  if (content === fittedHeight) return;
  const isFirst = fittedHeight === 0;
  fittedHeight  = content;

  const [{ id, state }, zoom] = await Promise.all([chrome.windows.getCurrent(), chrome.tabs.getZoom()]);
  if (state !== 'normal') return;
  const frame  = window.outerHeight - window.innerHeight * zoom;
  const height = Math.min(Math.ceil(content * zoom + frame), window.screen.availHeight);
  const width  = isFirst
    ? Math.ceil(CONTENT_WIDTH * zoom + window.outerWidth - window.innerWidth * zoom)
    : window.outerWidth;
  await chrome.windows.update(id, { ...onScreen(window.screenX, window.screenY, width, height), width, height });
}

$('open-window').hidden = inWindow;
$('open-window').addEventListener('click', openInWindow);

// There's one window at most: when it's already open, it comes to the front.
async function openInWindow() {
  // A moment that was converted or slid to is still shown in the window, even one
  // that's already open. Set before the window is focused or made, so it's never late.
  if (moment !== null) await chrome.storage.session.set({ windowEpoch: epoch ?? String(Math.floor(moment / 1000)) });

  const { windowId } = await chrome.storage.session.get('windowId');
  const isOpen = windowId !== undefined
    && await chrome.windows.update(windowId, { focused: true }).then(() => true, () => false);

  if (!isOpen) {
    const width  = CONTENT_WIDTH;
    const height = Math.min(contentHeight() + TITLE_BAR, window.screen.availHeight);
    const opened = await chrome.windows.create({
      url:  'popup.html?window',
      type: 'popup',
      ...onScreen(window.screenX, window.screenY, width, height),
      width,
      height
    });
    await chrome.storage.session.set({ windowId: opened.id });
  }
  window.close();
}

// The window and the popup can be open together, so each picks up what the other
// saves. Its own saves come back here too, and change nothing.
chrome.storage.onChanged.addListener(async (changes, area) => {
  if (area !== 'local' || !(changes.clocks || changes.settings || changes.colorPair)) return;
  const saved = await chrome.storage.local.get(['clocks', 'settings', 'colorPair']);
  const same  = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  if (saved.clocks && !same(saved.clocks, clocks)) {
    clocks = saved.clocks;
    buildClocks();
    renderResults();
  }
  const savedSettings = { ...DEFAULT_SETTINGS, ...saved.settings };
  const savedAccent   = saved.colorPair?.accent ?? accent;
  if (!same(savedSettings, settings) || savedAccent !== accent) {
    settings = savedSettings;
    accent   = savedAccent;
    renderSettings();
    render();
  }
});

// ── START ────────────────────────────────────────────────────────────────────

chrome.storage.local.get(['clocks', 'worldZones', 'colorPair', 'settings'], (saved) => {
  if (saved.colorPair) accent = saved.colorPair.accent;
  settings = { ...DEFAULT_SETTINGS, ...saved.settings };
  if (Array.isArray(saved.clocks)) {
    clocks = saved.clocks;
  } else {
    clocks = firstClocks(saved, ZONES, PLACES);
    saveClocks();
  }
  buildClocks();
  renderSettings();
  render();
  showPendingEpoch();
});

// An epoch sent here to be shown. The window gets windowEpoch from the popup, see
// openInWindow. The popup gets pendingEpoch from background.js: a timestamp that was
// right-clicked on a page where the on-page box can't be shown.
const SENT_EPOCH = inWindow ? 'windowEpoch' : 'pendingEpoch';

async function showPendingEpoch() {
  const { [SENT_EPOCH]: sent } = await chrome.storage.session.get(SENT_EPOCH);
  if (!sent) return;
  chrome.storage.session.remove(SENT_EPOCH);
  showView('main'); // the window may have been left on its settings
  showEpoch(sent);
}

if (inWindow) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'session' && changes.windowEpoch?.newValue) showPendingEpoch();
  });
}

// ── RIGHT-CLICK TIP ──────────────────────────────────────────────────────────
// The rules for when it shows are in tip.js. background.js marks it used, and
// says how to switch the converter on; while it's off, the tip never shows.

const tipEl = $('tip');

function showTip(saved) {
  if (!chrome.contextMenus) return false;

  const { tip, visible } = onTipOpen({ ...NEW_TIP_STATE, ...saved }, Date.now());
  if (!visible) return false;

  chrome.storage.local.set({ tip });
  tipEl.hidden = false;
  $('tip-dismiss').addEventListener('click', () => {
    chrome.storage.local.set({ tip: endTipShowing(tip, Date.now()) });
    tipEl.hidden = true;
  });
  return true;
}

// ── REVIEW LINE ──────────────────────────────────────────────────────────────
// The rules for when it shows are in review.js. It waits for a later visit while
// the tip is showing, so there's never more than one line.

const reviewEl = $('review');

chrome.storage.local.get(['review', 'tip'], (result) => {
  const tipShown = showTip(result.tip);
  let review = { ...NEW_REVIEW_STATE, ...result.review };

  function updateReview(next) {
    if (next !== review) chrome.storage.local.set({ review: next });
    review = next;
    reviewEl.hidden = tipShown || !isReviewVisible(review);
    fitWindow();
  }

  updateReview(tipShown ? review : onReviewOpen(review));

  // Counted in the other window, see OWN WINDOW.
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.review?.newValue) return;
    review = changes.review.newValue;
    updateReview(review);
  });

  countUse = () => updateReview(onReviewAction(review, tipShown));
  $('review-dismiss').addEventListener('click', () => updateReview(onReviewDismiss(review)));
  $('review-link').addEventListener('click', () => updateReview(onReviewClick(review)));
});
