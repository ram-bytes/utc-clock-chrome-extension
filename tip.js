'use strict';

// When to show the "right-click to convert" tip. Pure logic, no DOM or chrome APIs.
//
// - Each showing lasts 3 popup opens, or until × is clicked.
// - Until the right-click converter is used, it comes back 1 week after the
//   first showing ends, 2 weeks after the second, 3 after the third, and so on.
// - Using the converter once ends it for good.

const TIP_OPENS = 3;
const TIP_WEEK  = 7 * 24 * 60 * 60 * 1000;

// showings: how many have started. opens: popup opens the current showing has
// had (0 = none running). endedAt: when the last showing ended, in ms.
const NEW_TIP_STATE = { showings: 0, opens: 0, endedAt: 0, used: false };

// Returns the state after a popup open, and whether the tip shows for it.
function onTipOpen(state, now) {
  const running = state.opens > 0;
  const due     = running || now - state.endedAt >= state.showings * TIP_WEEK;
  if (state.used || !due) return { tip: state, visible: false };

  const next = {
    ...state,
    showings: running ? state.showings : state.showings + 1,
    opens: state.opens + 1
  };
  return { tip: next.opens >= TIP_OPENS ? endTipShowing(next, now) : next, visible: true };
}

function endTipShowing(state, now) {
  return { ...state, opens: 0, endedAt: now };
}

if (typeof module !== 'undefined') module.exports = { NEW_TIP_STATE, TIP_WEEK, onTipOpen, endTipShowing };
