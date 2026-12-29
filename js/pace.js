/*! The Logic Grid. © 2026 Bobby Taylor. All rights reserved. Terms: https://thelogicgrid.com/terms/ */
export function whileVisible(i,t){let e=!1;setInterval(()=>{document.hidden?e=!0:i()},t),document.addEventListener("visibilitychange",()=>{!document.hidden&&e&&(e=!1,i())})}
