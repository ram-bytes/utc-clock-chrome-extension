'use strict';

const { test } = require('node:test');
const assert   = require('node:assert/strict');
const {
  NEW_REVIEW_STATE, isReviewVisible, onReviewOpen, onReviewAction, onReviewDismiss, onReviewClick
} = require('../review.js');

function act(state, times) {
  for (let i = 0; i < times; i++) state = onReviewAction(state);
  return state;
}

// Action counts, up to `limit`, at which the line newly appears. After each
// showing, `end` says how it finished.
function showings(limit, end) {
  const shownAt = [];
  let s = NEW_REVIEW_STATE;
  for (let i = 0; i < limit; i++) {
    s = onReviewAction(s);
    if (isReviewVisible(s)) {
      shownAt.push(s.actions);
      s = end(s);
    }
  }
  return shownAt;
}

const ignore = (s) => onReviewOpen(onReviewOpen(s));

test('review – ignored: 10, every 50, then every 200 from 1,000', () => {
  const every50 = Array.from({ length: 20 }, (_, i) => (i + 1) * 50); // 50 … 1000
  assert.deepEqual(showings(1450, ignore), [10, ...every50, 1200, 1400]);
});

test('review – dismissed once: every 100, then every 200 from 1,000', () => {
  const end = (s) => (s.actions === 10 ? onReviewDismiss(s) : ignore(s));
  assert.deepEqual(showings(1450, end),
    [10, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200, 1400]);
});

test('review – dismissed later: switches to every 100 from then on', () => {
  const end = (s) => (s.actions === 50 ? onReviewDismiss(s) : ignore(s));
  assert.deepEqual(showings(350, end), [10, 50, 100, 200, 300]);
});

test('review – dismissed three times: never shows again', () => {
  assert.deepEqual(showings(1450, onReviewDismiss), [10, 100, 200]);
});

test('review – three dismissals need not be in a row', () => {
  const end = (s) => ([10, 300, 1200].includes(s.actions) ? onReviewDismiss(s) : ignore(s));
  assert.equal(showings(2000, end).at(-1), 1200);
});

test('review – each showing stays for the next visit, then hides', () => {
  let s = onReviewOpen(act(NEW_REVIEW_STATE, 10));
  assert.equal(isReviewVisible(s), true);
  s = onReviewOpen(s);
  assert.equal(isReviewVisible(s), false);
});

test('review – due while hidden by the tip: still gets two visits afterwards', () => {
  let s = act(NEW_REVIEW_STATE, 9);
  s = onReviewOpen(onReviewAction(s, true));
  assert.equal(isReviewVisible(s), true);
  s = onReviewOpen(s);
  assert.equal(isReviewVisible(s), true);
  s = onReviewOpen(s);
  assert.equal(isReviewVisible(s), false);
});

test('review – opening the popup is not an action', () => {
  let s = act(NEW_REVIEW_STATE, 9);
  for (let i = 0; i < 5; i++) s = onReviewOpen(s);
  assert.equal(isReviewVisible(s), false);
});

test('review – clicking the link ends it for good', () => {
  assert.deepEqual(showings(350, onReviewClick), [10]);
});
