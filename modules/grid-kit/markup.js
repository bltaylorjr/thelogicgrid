/*! The Logic Grid. © 2026 Bobby Taylor. All rights reserved. Terms: https://thelogicgrid.com/terms/ */
import{THEME_GROUPS as d}from"./story.js";const e=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);export function markup(s){const t=s.id,l=s.kind==="digits"||s.kind==="letters",a=s.kind==="letters",i=s.penNames||["Shade","Cross"];return`
<section class="gk-setup" id="${t}-setup-view" aria-labelledby="${t}-h">
  <div class="card gk-setup-card">
    <p class="gk-eyebrow">${e(s.eyebrow)}</p>
    <h2 class="gk-h" id="${t}-h" translate="no">${e(s.name)}</h2>
    <p class="gk-lede">${e(s.lede)}</p>
    <p class="gk-actions">
      <button class="btn primary" type="button" id="${t}-continue" hidden><span>Continue <small id="${t}-continue-name"></small></span></button>
      <button class="btn" type="button" id="${t}-daily-btn">Today's puzzle</button>
      <button class="btn quiet" type="button" id="${t}-suggest" hidden></button>
      <button class="btn quiet" type="button" id="${t}-howto-btn">How to play</button>
    </p>
    <p class="gk-help" id="${t}-daily-note"></p>
    <div class="gk-bonus" id="${t}-bonus" hidden></div>
    <form id="${t}-setup" novalidate>
      <fieldset><legend>Difficulty</legend><div class="gk-choices" id="${t}-levels"></div></fieldset>
      <fieldset id="${t}-size-field"><legend>Grid size</legend><div class="gk-choices chips" id="${t}-sizes"></div></fieldset>
      <div class="gk-field" id="${t}-theme-field">
        <label for="${t}-theme">Story theme</label>
        <select id="${t}-theme"><option value="surprise">Surprise me</option>${d.map(n=>`<optgroup label="${e(n.name)}">${n.themes.map(o=>`<option value="${o.id}">${e(o.name)}</option>`).join("")}</optgroup>`).join("")}</select>
      </div>
      <details class="gk-more">
        <summary>More options</summary>
        <div class="gk-more-body">
          <label class="gk-switch"><input type="checkbox" id="${t}-silent"> Silent mode <small class="gk-muted">grid only: no story, sound or animation</small></label>
          <label class="gk-switch"><input type="checkbox" id="${t}-moments"> Show story moments <small class="gk-muted">a short line now and then while you solve</small></label>
          <label class="gk-switch"><input type="checkbox" id="${t}-sfxplay"> Sound effects while solving <small class="gk-muted">marks, finished lines, hints</small></label>
          <label class="gk-switch"><input type="checkbox" id="${t}-sfxfinish"> Sound effects at the finish <small class="gk-muted">the solve fanfare</small></label>
          <label class="gk-switch"><input type="checkbox" id="${t}-adapt"> Tune puzzles to how I play</label>
          ${a?"":l?`<label class="gk-switch"><input type="checkbox" id="${t}-autoclean"> Clear notes when I place a number</label>`:`<label class="gk-switch"><input type="checkbox" id="${t}-autocross"> ${e(s.autoCrossLabel||"Cross out the rest of a line when it is finished")}</label>`}
          <label class="gk-switch"><input type="checkbox" id="${t}-highlight"> ${a?"Highlight the answer I am on":l?"Highlight related cells and matching numbers":e(s.highlightLabel||"Highlight the row and column I am on")}</label>
        </div>
      </details>
      <div class="gk-gen-row">
        <button class="btn primary big" type="submit" id="${t}-gen">Start puzzle</button>
        <p class="gk-status" id="${t}-status" role="status" aria-live="polite"></p>
        <p class="gk-muted gk-guest" id="${t}-guest" hidden></p>
      </div>
      <p class="gk-help" id="${t}-tuning-note"></p>
    </form>
  </div>

  <div class="gk-setup-side">
    <section class="card" aria-labelledby="${t}-saved-h">
      <div class="gk-row-head">
        <h3 id="${t}-saved-h">Saved puzzles</h3>
        <button class="btn quiet small" type="button" id="${t}-open-file">Open a puzzle file</button>
        <input type="file" id="${t}-file" accept=".json,application/json" hidden>
      </div>
      <p class="gk-muted" id="${t}-saved-empty">Puzzles save as you play. Start one and it appears here.</p>
      <ul class="gk-saved" id="${t}-saved"></ul>
      <p class="gk-undo-bar" id="${t}-undo-bar" role="status" hidden><span id="${t}-undo-text"></span> <button class="btn small" type="button" id="${t}-undo-delete">Undo</button></p>
    </section>
    ${s.gallery?`<section class="card" aria-labelledby="${t}-gallery-h"><h3 id="${t}-gallery-h">Your picture gallery</h3><p class="gk-muted" id="${t}-gallery-empty">Every picture you uncover is kept here.</p><ul class="gk-gallery" id="${t}-gallery"></ul></section>`:""}
    <section class="card" aria-labelledby="${t}-stats-h">
      <h3 id="${t}-stats-h">Stats and badges</h3>
      <div id="${t}-stats"></div>
      <ul class="gk-badges" id="${t}-badges"></ul>
    </section>
  </div>
</section>

<section class="gk-play" id="${t}-play-view" hidden>
  <div class="gk-head">
    <div>
      <p class="gk-eyebrow" id="${t}-kicker"></p>
      <h2 class="gk-h" id="${t}-title"></h2>
    </div>
    <div class="gk-meta"><span class="gk-time" aria-label="Time"><span id="${t}-time">0:00</span></span><span class="gk-muted" id="${t}-progress"></span>
      <button class="btn quiet small" type="button" id="${t}-pause" aria-keyshortcuts="P">Pause</button></div>
  </div>
  <p class="gk-story" id="${t}-story"></p>
  <div class="gk-coach card" id="${t}-coach" role="note" hidden>
    <p class="gk-coach-h">Tip <span id="${t}-coach-n"></span></p>
    <p id="${t}-coach-text"></p>
    <p class="gk-actions"><button class="btn small" type="button" id="${t}-coach-next">Next tip</button><button class="btn quiet small" type="button" id="${t}-coach-close">Got it</button></p>
  </div>
  <div class="gk-layout">
    <div class="gk-board-wrap">
      <div id="${t}-board" class="gk-board gk-${t}${s.kind==="edges"?" gk-ln":""}" role="${s.boardRole||"grid"}" aria-label="${e(s.name)} ${s.kind==="edges"?"board":"grid"}. ${e(s.boardHelp)}"></div>
      <p class="gk-paused-note" aria-hidden="true">Paused</p>
      <p class="gk-moment" id="${t}-moment" hidden><span id="${t}-moment-text"></span> <button class="gk-moment-x" type="button" id="${t}-moment-close" aria-label="Hide this story moment">×</button></p>
    </div>
    <div class="gk-side">
      <div class="gk-tools" role="toolbar" aria-label="Tools">
        <button class="btn small" type="button" id="${t}-undo" aria-keyshortcuts="Control+Z">Undo</button>
        <button class="btn small" type="button" id="${t}-redo" aria-keyshortcuts="Control+Y">Redo</button>
        <button class="btn small" type="button" id="${t}-erase" aria-keyshortcuts="Backspace">Erase</button>
        ${l&&!a?`<button class="btn small" type="button" id="${t}-notes-btn" aria-pressed="false" aria-keyshortcuts="N">Notes <span class="state">Off</span></button>
        <button class="btn small" type="button" id="${t}-auto" aria-keyshortcuts="A">Fill notes</button>`:""}
        <button class="btn small" type="button" id="${t}-hint-btn" aria-keyshortcuts="${a?"?":"H"}">Hint</button>
        <button class="btn small" type="button" id="${t}-check" aria-keyshortcuts="${a?"!":"C"}">Check</button>
      </div>
      ${a?`<div class="gk-clues" id="${t}-clues"></div>`:""}
      ${l?`<div class="gk-digits" id="${t}-digits" role="group" aria-label="${a?"Letters":"Numbers"}"></div>`:`<div class="gk-paint" role="group" aria-label="Pen">
        <button class="btn gk-pen" type="button" id="${t}-pen-fill" aria-pressed="true" aria-keyshortcuts="F"><span class="gk-swatch fill${s.kind==="edges"?" line":""}" aria-hidden="true"></span> ${e(i[0])}</button>
        <button class="btn gk-pen" type="button" id="${t}-pen-cross" aria-pressed="false" aria-keyshortcuts="X"><span class="gk-swatch cross" aria-hidden="true">×</span> ${e(i[1])}</button>
      </div>
      <p class="gk-help">${e(s.penHelp||"Tap a cell, or drag along a row or column to mark several. Tap a marked cell again to clear it.")}</p>`}
      <div class="gk-hint card" id="${t}-hint" role="status" aria-live="polite" hidden></div>
      <label class="gk-switch"><input type="checkbox" id="${t}-mistakes"> Show mistakes as I play</label>
      <details class="gk-rules-box">
        <summary>Rules and keys</summary>
        <ul id="${t}-rules"></ul>
        <p><button class="btn small" type="button" id="${t}-howto-play">How to play</button></p>
        <p class="gk-help">${e(s.keysHelp)}</p>
      </details>
      <p class="gk-print-row">
        <button class="btn quiet small" type="button" id="${t}-print">Print…</button>
        <button class="btn quiet small" type="button" id="${t}-save-file">Save to a file</button>
        <button class="btn quiet small" type="button" id="${t}-reveal">Show the answer</button>
        <button class="btn quiet small" type="button" id="${t}-new">New puzzle</button>
      </p>
      <div class="gk-confirm card" id="${t}-reveal-confirm" hidden>
        <p>Show the whole answer? This puzzle won't count as solved.</p>
        <p class="gk-actions"><button class="btn small primary" type="button" id="${t}-reveal-yes">Show it</button><button class="btn quiet small" type="button" id="${t}-reveal-no">Keep going</button></p>
      </div>
    </div>
  </div>
  <section class="gk-solved card" id="${t}-solved" hidden tabindex="-1" aria-labelledby="${t}-solved-h">
    <h2 id="${t}-solved-h">Solved!</h2>
    <p class="gk-ending" id="${t}-ending"></p>
    <p id="${t}-solved-text"></p>
    <fieldset class="gk-stars" id="${t}-stars"><legend>Rate this puzzle <span class="gk-muted">(optional, 1 star is poor, 5 is excellent)</span></legend>
      <label><input type="radio" name="${t}-rating" value="1"><span aria-hidden="true">★</span><span class="gk-sr">1 star, poor</span></label><label><input type="radio" name="${t}-rating" value="2"><span aria-hidden="true">★</span><span class="gk-sr">2 stars, fair</span></label><label><input type="radio" name="${t}-rating" value="3"><span aria-hidden="true">★</span><span class="gk-sr">3 stars, good</span></label><label><input type="radio" name="${t}-rating" value="4"><span aria-hidden="true">★</span><span class="gk-sr">4 stars, very good</span></label><label><input type="radio" name="${t}-rating" value="5"><span aria-hidden="true">★</span><span class="gk-sr">5 stars, excellent</span></label>
      <span class="gk-muted" id="${t}-stars-done" role="status"></span>
    </fieldset>
    <div class="gk-feel" role="group" aria-labelledby="${t}-feel-h">
      <p id="${t}-feel-h">How did that feel?</p>
      <button class="btn small" type="button" data-feel="easy">Too easy</button>
      <button class="btn small" type="button" data-feel="right">About right</button>
      <button class="btn small" type="button" data-feel="hard">Too hard</button>
      <span class="gk-muted" id="${t}-feel-done" role="status"></span>
    </div>
    <p class="gk-new-badges" id="${t}-new-badges" hidden></p>
    <p class="gk-adapt" id="${t}-adapt-note" hidden></p>
    <p class="gk-actions">
      <button class="btn primary" type="button" id="${t}-again">Next puzzle</button>
      <button class="btn" type="button" id="${t}-again-same" hidden></button>
      <button class="btn" type="button" id="${t}-share">Share my result</button>
      <button class="btn" type="button" id="${t}-steps-btn">Watch the solution</button>
      <button class="btn quiet" type="button" id="${t}-home">Back to setup</button>
    </p>
    <div class="gk-share-box" id="${t}-share-box" hidden>
      <p class="gk-help">Hold or right-click the picture to save or copy it. The text below is copied for you.</p>
      <div id="${t}-share-pic"></div>
    </div>
  </section>
  <p class="gk-sr" id="${t}-live" aria-live="assertive"></p>
  <p class="gk-sr" id="${t}-status-live" role="status" aria-live="polite"></p>
  <p class="gk-sr" id="${t}-moment-live" aria-live="polite"></p>
</section>

<dialog class="gk-dialog" id="${t}-print-dlg" aria-labelledby="${t}-print-h">
  <form method="dialog">
    <h2 id="${t}-print-h">Print</h2>
    <fieldset><legend>Grid</legend>
      <label class="gk-switch"><input type="radio" name="${t}-pmarks" value="blank" checked> Blank puzzle</label>
      <label class="gk-switch"><input type="radio" name="${t}-pmarks" value="marks"> With my marks</label>
    </fieldset>
    <fieldset><legend>Paper</legend>
      <label class="gk-switch"><input type="radio" name="${t}-paper" value="letter" checked> Letter</label>
      <label class="gk-switch"><input type="radio" name="${t}-paper" value="a4"> A4</label>
    </fieldset>
    <label class="gk-switch"><input type="checkbox" id="${t}-p-key" checked> Answer key on its own page</label>
    <label class="gk-switch"><input type="checkbox" id="${t}-p-steps"> Step-by-step solution</label>
    <p class="gk-actions"><button class="btn primary" value="print">Print</button><button class="btn quiet" value="cancel">Cancel</button></p>
  </form>
</dialog>

<dialog class="gk-dialog wide" id="${t}-howto-dlg" aria-labelledby="${t}-howto-h">
  <h2 id="${t}-howto-h">How to play ${e(s.name)}</h2>
  <div class="gk-howto" id="${t}-howto-body" tabindex="0"></div>
  <form method="dialog"><p class="gk-actions"><button class="btn quiet">Close</button></p></form>
</dialog>

<dialog class="gk-dialog wide" id="${t}-steps-dlg" aria-labelledby="${t}-steps-h">
  <h2 id="${t}-steps-h">The solution, step by step</h2>
  <div class="gk-steps-layout">
    <div class="gk-board gk-mini gk-${t}${s.kind==="edges"?" gk-ln":""}" id="${t}-steps-board" aria-hidden="true"></div>
    <div>
      <p class="gk-eyebrow" id="${t}-step-n"></p>
      <p class="gk-step-tech" id="${t}-step-tech"></p>
      <p id="${t}-step-why" aria-live="polite"></p>
      <p class="gk-actions">
        <button class="btn small" type="button" id="${t}-step-prev">Back</button>
        <button class="btn small primary" type="button" id="${t}-step-next">Next step</button>
        <button class="btn quiet small" type="button" id="${t}-step-end">Jump to the end</button>
      </p>
    </div>
  </div>
  <form method="dialog"><p class="gk-actions"><button class="btn quiet">Close</button></p></form>
</dialog>`}
