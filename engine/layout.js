/*! The Logic Grid. © 2026 Bobby Taylor. All rights reserved. Terms: https://thelogicgrid.com/terms/ */
export function gridLayout(n){const r=n.length,d=n.slice(1).map(o=>o.id),i=[0,...Array.from({length:r-2},(o,c)=>r-1-c)],e=i.map(o=>n[o].id),l=[];return i.forEach((o,c)=>{for(let t=1;t<=r-1-c;t++)l.push({row:n[o].id,column:n[t].id})}),{columns:d,rows:e,blocks:l}}
