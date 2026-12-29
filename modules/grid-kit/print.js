/*! The Logic Grid. © 2026 Bobby Taylor. All rights reserved. Terms: https://thelogicgrid.com/terms/ */
const i=o=>String(o).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);export function printableHtml(o,t,{marks:l=!1,paper:r="letter",answers:m=!0,steps:p=!1}={}){const e=o.p,c=l?e.givens.map((s,u)=>s||o.v[u]||0):e.givens.slice(),a=e.story?.title&&!e.picture?e.story.title:t.name;let n=`<!doctype html><html lang="en"><meta charset="utf-8"><title>${i(a)}</title><style>
    @page { size: ${r==="a4"?"A4":"letter"}; margin: 14mm; }
    body { font-family: "Atkinson Hyperlegible", "Segoe UI", system-ui, sans-serif; color: #000; margin: 0; }
    h1 { font-size: 20pt; margin: 0 0 2mm; } h2 { font-size: 14pt; margin: 0 0 3mm; }
    .meta { font-size: 10pt; margin: 0 0 3mm; color: #333; } .intro { font-size: 11pt; max-width: 160mm; margin: 0 0 4mm; }
    ul { margin: 0 0 5mm; padding-left: 5mm; font-size: 10pt; }
    table { border-collapse: collapse; margin: 0 auto; }
    .page { page-break-after: always; } .page:last-child { page-break-after: auto; }
    ol.steps { font-size: 9.5pt; columns: 2; column-gap: 8mm; padding-left: 6mm; } ol.steps li { break-inside: avoid; margin-bottom: 1.5mm; }
    ${t.printCss}
    @media print { * { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
  </style><body>`;return n+=`<section class="page"><h1>${i(a)}</h1><p class="meta">${i(t.name)} · ${i(e.difficulty.name)} · ${i(t.sizeLabel(e.size))}${o.daily?` · Daily ${i(o.daily)}`:""}</p>`,e.story?.intro&&(n+=`<p class="intro">${i(e.story.intro)}</p>`),n+=`<ul>${e.rules.map(s=>`<li>${i(s)}</li>`).join("")}</ul>${t.printBoard(e,c,{answers:!1})}</section>`,m&&(n+=`<section class="page"><h2>Answer key</h2>${t.printBoard(e,e.solution,{answers:!0})}</section>`),p&&(n+=`<section class="page"><h2>Step by step</h2><ol class="steps">${e.solvePath.map(s=>`<li><b>${i(s.techniqueName)}.</b> ${i(s.why)}</li>`).join("")}</ol></section>`),`${n}</body></html>`}export function printHtml(o){const t=document.createElement("iframe");t.style.cssText="position:fixed;width:0;height:0;border:0;right:0;bottom:0",document.body.append(t),t.contentDocument.open(),t.contentDocument.write(o),t.contentDocument.close(),setTimeout(()=>{t.contentWindow.focus(),t.contentWindow.print(),setTimeout(()=>t.remove(),1500)},80)}
