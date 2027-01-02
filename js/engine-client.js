/*! The Logic Grid. © 2026 Bobby Taylor. All rights reserved. Terms: https://thelogicgrid.com/terms/ */
import{gameLink as t}from"./engine-links.js";const a=t("flg"),o=t("flg","ahead");export const generate=e=>a.call("generate",e),prepare=e=>o.call("generate",e),hint=(e,n)=>a.call("hint",{puzzle:e,marks:n});
