'use strict';

// When to show the "Leave a review" line. Pure logic, no DOM or chrome APIs.
//
// - Counted actions: copy epoch, "See date time", "+ Clock".
// - Shows at 10 actions, then every 50 (50, 100, 150, ...).
// - Once × has been clicked, shows every 100 instead (100, 200, 300, ...).
// - From 1,000 actions on, shows every 200 either way (1000, 1200, 1400, ...).
// - Each showing stays for that visit and the next one, then hides.
// - If it comes due while the right-click tip is showing, it waits, and both of
//   its visits come after the tip.
// - Three × clicks, or one click on the review link, end it for good.

const FIRST_AT        = 10;
const REPEAT_EVERY    = 50;
const DISMISSED_EVERY = 100;
const LONG_TERM_AT    = 1000;
const LONG_TERM_EVERY = 200;
const MAX_DISMISSALS  = 3;
const VISITS          = 2; // popup opens each showing lasts, including the first

// visits: popup opens the current showing has been seen in (0 = not showing)
const NEW_REVIEW_STATE = { actions: 0, visits: 0, waiting: false, dismissals: 0, reviewed: false };

function isReviewOver(state) {
  return state.reviewed || state.dismissals >= MAX_DISMISSALS;
}

function isReviewVisible(state) {
  return !isReviewOver(state) && state.visits > 0;
}

function isReviewDue(actions, dismissals) {
  if (actions >= LONG_TERM_AT) return actions % LONG_TERM_EVERY === 0;
  if (dismissals > 0) return actions % DISMISSED_EVERY === 0;
  return actions === FIRST_AT || actions % REPEAT_EVERY === 0;
}

function onReviewOpen(state) {
  if (!isReviewVisible(state)) return state;
  if (state.waiting) return { ...state, waiting: false }; // this is its first visit
  return { ...state, visits: state.visits >= VISITS ? 0 : state.visits + 1 };
}

// hidden: something else has its place in the popup right now
function onReviewAction(state, hidden = false) {
  if (isReviewOver(state)) return state;
  const actions = state.actions + 1;
  if (!isReviewDue(actions, state.dismissals)) return { ...state, actions };
  return { ...state, actions, visits: 1, waiting: hidden };
}

function onReviewDismiss(state) {
  return { ...state, visits: 0, dismissals: state.dismissals + 1 };
}

function onReviewClick(state) {
  return { ...state, visits: 0, reviewed: true };
}

if (typeof module !== 'undefined') {
  module.exports = {
    NEW_REVIEW_STATE, isReviewVisible, onReviewOpen, onReviewAction, onReviewDismiss, onReviewClick
  };
}
