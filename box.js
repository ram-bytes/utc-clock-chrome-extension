'use strict';

// The small box shown next to a selected timestamp. background.js injects this
// file (after converter.js and zones.js) when "Convert with UTC Clock" is
// clicked, then calls showTimestampBox. Nothing runs on a page before that.

const UTC_ZONE = { abbr: 'UTC', iana: 'UTC', city: 'Universal time' };
const BOX_GAP  = 6; // px between the selection and the box, and the window edge

const BOX_CSS = `
  .box {
    position: fixed;
    width: 270px;
    box-sizing: border-box;
    padding: 8px;
    background: #111111;
    border: 1px solid #444444;
    border-radius: 6px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
    color: #cccccc;
    font: 12px/1.4 monospace;
    text-align: left;
  }
  .time { margin-bottom: 8px; color: #ffffff; font-size: 13px; font-weight: bold; }
  button, input {
    box-sizing: border-box;
    border: 1px solid #333333;
    border-radius: 3px;
    background: #222222;
    color: #cccccc;
    font: 11px/1.4 sans-serif;
    padding: 3px 6px;
  }
  button { cursor: pointer; }
  button:hover { background: #333333; color: #ffffff; }
  button:focus-visible, input:focus-visible { outline: 1px solid #ffab00; }
  .picker { margin-top: 6px; }
  .picker input { width: 100%; }
  .list { max-height: 150px; margin-top: 4px; overflow-y: auto; overscroll-behavior: contain; }
  .list button {
    display: flex;
    justify-content: space-between;
    width: 100%;
    border-color: transparent;
    background: none;
    font-family: monospace;
  }
  .list button:hover { background: #333333; }
  .list button[aria-pressed="true"] { color: #ffab00; }
  .none { padding: 4px 6px; color: #999999; }
  [hidden] { display: none !important; }
`;

let closeTimestampBox = null;

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}

// Returns a function giving the selection's current position, or null if the
// page has no usable one (e.g. the selection is in a frame we can't reach).
function selectionLocator() {
  const field = document.activeElement;
  if (field && /^(INPUT|TEXTAREA)$/.test(field.tagName)) {
    return () => field.getBoundingClientRect();
  }
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) return () => null;
  const range = selection.getRangeAt(0).cloneRange();
  return () => range.getBoundingClientRect();
}

async function showTimestampBox(text) {
  if (closeTimestampBox) closeTimestampBox();

  const locate = selectionLocator();
  const { boxZone } = await chrome.storage.local.get('boxZone');
  if (closeTimestampBox) closeTimestampBox(); // opened twice in quick succession

  let zone = ZONES.find((z) => z.abbr === boxZone) || UTC_ZONE;
  const value = findTimestamp(text);

  // ── Build ──

  const host = document.createElement('div');
  host.style.cssText = 'all: initial; position: fixed; top: 0; left: 0; z-index: 2147483647;';
  const root  = host.attachShadow({ mode: 'closed' });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(BOX_CSS);
  root.adoptedStyleSheets = [sheet];

  const box = makeEl('div', 'box');
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'UTC Clock');
  root.append(box);

  if (value) {
    buildResult();
  } else {
    box.append(makeEl('div', 'message', 'No Unix timestamp in the selected text. Select a number like 1705320000.'));
  }

  function buildResult() {
    const date = new Date(detectAndConvert(value).ms);

    const time      = makeEl('div', 'time');
    const changeBtn = makeEl('button', 'change', 'Change time zone');
    const picker    = makeEl('div', 'picker');
    const search    = makeEl('input', 'search');
    const list      = makeEl('div', 'list');
    picker.hidden = true;
    search.type = 'text';
    search.placeholder = 'Search zone or city';
    search.setAttribute('aria-label', 'Search zone or city');
    picker.append(search, list);
    box.append(time, changeBtn, picker);

    function render() {
      time.textContent = zone === UTC_ZONE ? formatUTC(date) : formatInZone(date, zone.iana, zone.abbr);
    }

    function pick(next) {
      zone = next;
      chrome.storage.local.set({ boxZone: zone.abbr });
      togglePicker(false);
      render();
    }

    function togglePicker(open) {
      picker.hidden = !open;
      changeBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        search.value = '';
        renderList();
        search.focus({ preventScroll: true });
      }
      place();
    }

    function matches() {
      const query = search.value.trim().toLowerCase();
      return [UTC_ZONE, ...ZONES].filter((z) =>
        `${z.abbr} ${z.city} ${z.iana.replace('_', ' ')}`.toLowerCase().includes(query));
    }

    function renderList() {
      const found = matches();
      list.replaceChildren(...found.map((z) => {
        const item = makeEl('button', '');
        item.append(makeEl('span', '', z.abbr), makeEl('span', '', z.city));
        item.setAttribute('aria-pressed', String(z === zone));
        item.addEventListener('click', () => pick(z));
        return item;
      }));
      if (!found.length) list.append(makeEl('div', 'none', 'No matching time zone'));
    }

    changeBtn.addEventListener('click', () => togglePicker(picker.hidden));
    search.addEventListener('input', () => { renderList(); place(); });
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing && search.value.trim() && matches().length) pick(matches()[0]);
    });
    render();
  }

  // ── Position: below the selection, or above it when there's no room ──

  let anchor = null;

  function place() {
    const rect = locate();
    if (rect && (rect.width || rect.height)) anchor = rect;

    const maxLeft = document.documentElement.clientWidth - box.offsetWidth - BOX_GAP;
    const maxTop  = window.innerHeight - box.offsetHeight - BOX_GAP;
    let left = maxLeft;
    let top  = BOX_GAP;
    if (anchor) {
      left = anchor.left;
      top  = anchor.bottom + BOX_GAP;
      if (top > maxTop) {
        const above = anchor.top - BOX_GAP - box.offsetHeight;
        top = above >= BOX_GAP ? above : Math.max(BOX_GAP, maxTop);
      }
    }
    box.style.left = `${Math.max(BOX_GAP, Math.min(left, maxLeft))}px`;
    box.style.top  = `${top}px`;
  }

  // ── Close: outside click or Escape ──

  const listeners = new AbortController();

  function close() {
    listeners.abort();
    host.remove();
    closeTimestampBox = null;
  }

  function listen(type, handler) {
    window.addEventListener(type, handler, { capture: true, signal: listeners.signal });
  }

  listen('pointerdown', (e) => { if (!e.composedPath().includes(host)) close(); });
  listen('keydown', (e) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation(); // don't also close a dialog the page has open
    close();
  });
  // A click in another frame isn't seen here, but it does take the focus away.
  listen('blur', (e) => {
    if (e.target !== window) return;
    if (window !== window.top || document.activeElement?.tagName === 'IFRAME') close();
  });
  listen('scroll', (e) => { if (e.target !== host) place(); });
  listen('resize', place);

  // Keep typing in the search field from triggering the page's own shortcuts.
  ['keydown', 'keypress', 'keyup'].forEach((type) => host.addEventListener(type, (e) => e.stopPropagation()));

  document.documentElement.append(host);
  closeTimestampBox = close;
  place();
}
