/*! The Logic Grid. © 2026 Bobby Taylor. All rights reserved. Terms: https://thelogicgrid.com/terms/ */
const r=/\b(?:chrome|moz|safari(?:-web)?|ms-browser)-extension:\/\//;export function fromAddOn(s){const t=String(s||"");if(!t)return!1;const e=t.split(`
`).filter(n=>/:\d+(?::\d+)?\)?\s*$/.test(n.trim()));return e.length?r.test(e[0]):r.test(t)}
