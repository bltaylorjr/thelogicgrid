/*! The Logic Grid. © 2026 Bobby Taylor. All rights reserved. Terms: https://thelogicgrid.com/terms/ */
export function platform(){if(window.__TAURI_INTERNALS__||window.__TAURI__)return"desktop";const i=navigator.userAgent||"";return/Android/i.test(i)&&window.NativeBridge?"android":/iPhone|iPad/i.test(i)&&window.webkit?.messageHandlers?"ios":"web"}
