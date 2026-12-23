'use strict';

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const { NEW_TIP_STATE, TIP_WEEK, onTipOpen, endTipShowing } = require('../tip.js');

const START = Date.UTC(2027, 0, 1);
const DAY   = TIP_WEEK / 7;

// Opens the popup once a day and returns the days on which the tip showed.
// `after` can change the state after an open in which it showed.
function shownDays(days, after = (tip) => tip) {
  const shown = [];
  let tip = NEW_TIP_STATE;
  for (let day = 0; day < days; day++) {
    const now    = START + day * DAY;
    const result = onTipOpen(tip, now);
    tip = result.tip;
    if (result.visible) {
      shown.push(day);
      tip = after(tip, now);
    }
  }
  return shown;
}

test('tip – 3 opens, then back after 1, 2, 3 and 4 weeks', () => {
  assert.deepEqual(shownDays(90), [
    0, 1, 2,
    9, 10, 11,   // 1 week after day 2
    25, 26, 27,  // 2 weeks after day 11
    48, 49, 50,  // 3 weeks after day 27
    78, 79, 80   // 4 weeks after day 50
  ]);
});

test('tip – × ends only the current showing', () => {
  assert.deepEqual(shownDays(50, endTipShowing), [0, 7, 21, 42]);
});

test('tip – using the converter ends it for good', () => {
  assert.deepEqual(shownDays(400, (tip) => ({ ...tip, used: true })), [0]);
});

test('tip – not back a moment before the week is up', () => {
  const tip = endTipShowing(onTipOpen(NEW_TIP_STATE, START).tip, START);
  assert.equal(onTipOpen(tip, START + TIP_WEEK - 1).visible, false);
  assert.equal(onTipOpen(tip, START + TIP_WEEK).visible, true);
});

test('tip – a showing left unfinished carries on whenever the popup is next opened', () => {
  let { tip } = onTipOpen(NEW_TIP_STATE, START);
  tip = onTipOpen(tip, START + 30 * DAY).tip;
  assert.deepEqual(tip, { showings: 1, opens: 2, endedAt: 0, used: false });
});
