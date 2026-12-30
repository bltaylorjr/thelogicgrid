// Offline support: cache the app shell and engine and serve them from the cache.
// The build script fills in the version and the file list.
const VERSION = '64c5add341';
const FILES = ["./","THIRD-PARTY-NOTICES.txt","account/account.css","account/index.html","app.css","book-maker/index.html","engine/beats.js","engine/catalog-lite.js","engine/classroom.js","engine/games.js","engine/house-tuning.js","engine/lab-play.js","engine/lab-stories.js","engine/language.js","engine/layout.js","engine/line.js","engine/number-place-story.js","engine/options.js","engine/play.js","engine/rng.js","engine/story-parts.js","engine/tiers.js","fonts/atkinson-400-italic.woff2","fonts/atkinson-400.woff2","fonts/atkinson-700.woff2","fonts/cinzel-700.woff2","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","index.html","js/account-page.js","js/account-ui.js","js/account.js","js/ai.js","js/app.js","js/art.js","js/audio.js","js/author-credit.js","js/biometric.js","js/book-maker.js","js/campaign.js","js/cast.js","js/castbook.js","js/challenge.js","js/characters.js","js/cloud-config.js","js/clue-lang.js","js/clue-view.js","js/compete-ui.js","js/compete.js","js/computer-race.js","js/daily-email.js","js/daily-results.js","js/daily.js","js/design-preview.js","js/dialog-close.js","js/director.js","js/editions.js","js/effects.js","js/engine-client.js","js/engine-links.js","js/error-filter.js","js/errors.js","js/feedback.js","js/game-race.js","js/games.js","js/gender.js","js/grid.js","js/guest-limit.js","js/holiday-bonus.js","js/holiday-hide.js","js/hub.js","js/i18n.js","js/icons.js","js/idle.js","js/image-prep.js","js/kind-words.js","js/kit-games.js","js/kit-page.js","js/kit-share.js","js/kokoro-words.js","js/lab.js","js/lang-packs.js","js/learn.js","js/legal.js","js/license-download.js","js/license.js","js/lineup.js","js/looks.js","js/messages.js","js/np-engine.js","js/np-page.js","js/np-share.js","js/number-place.js","js/pace.js","js/page-visit.js","js/pdf-lite.js","js/perks.js","js/platform.js","js/portal-ads.js","js/portraits.js","js/print-pack.js","js/print.js","js/pull-refresh.js","js/puzzle-mail.js","js/puzzle-report.js","js/reminders.js","js/remote-config.js","js/report-handoff.js","js/report-page.js","js/setup-markup.js","js/share-result.js","js/share.js","js/site-design.js","js/site-lang.js","js/site-nav.js","js/site-report.js","js/social.js","js/special-badges.js","js/stats.js","js/store.js","js/storyline-fields.js","js/storyline-page.js","js/support.js","js/sync.js","js/tutorial-lessons.js","js/tutorial.js","js/updates.js","js/visit.js","js/wakelock.js","js/whisper.js","js/wizard-build.js","js/wizard-fields.js","js/wizard-form.js","js/wizard-help.js","js/wizard-ideas.js","js/wizard-kit-pdf.js","js/wizard-page.js","js/wizard-pdf.js","manifest.webmanifest","modules/cage-math/game.js","modules/cage-math/ui.js","modules/crossword/game.js","modules/crossword/ui.js","modules/grid-kit/kit.css","modules/grid-kit/kit.js","modules/grid-kit/learning.js","modules/grid-kit/lines.js","modules/grid-kit/markup.js","modules/grid-kit/picture.js","modules/grid-kit/print.js","modules/grid-kit/sound.js","modules/grid-kit/story.js","modules/island-bridges/game.js","modules/island-bridges/ui.js","modules/loop-line/game.js","modules/loop-line/ui.js","modules/more-or-less/game.js","modules/more-or-less/ui.js","modules/number-place/howto.js","modules/number-place/learning.js","modules/number-place/markup.js","modules/number-place/picture.js","modules/number-place/print.js","modules/number-place/sound.js","modules/number-place/styles.js","modules/number-place/ui.css","modules/number-place/ui.js","modules/picture-grid/game.js","modules/picture-grid/ui.js","modules/skyline/game.js","modules/skyline/ui.js","modules/star-field/game.js","modules/star-field/ui.js","modules/sum-cross/game.js","modules/sum-cross/ui.js","report/index.html","report/report.css","storyline/index.html","storyline/storyline.css","vendor/confetti/LICENSE.txt","vendor/confetti/confetti.module.js","vendor/dicebear/LICENSE-core.txt","vendor/dicebear/LICENSE-lorelei.txt","vendor/dicebear/LICENSE-notionists.txt","vendor/dicebear/LICENSE-open-peeps.txt","vendor/dicebear/dicebear.js","vendor/dompurify/LICENSE.txt","vendor/dompurify/purify.js","vendor/lucide/LICENSE.txt","wizard/check/index.html","wizard/index.html","wizard/wizard.css","fantastical/","ninetimesnine/","cage-math/","sum-cross/","picture-grid/","more-or-less/","skyline/","star-field/","loop-line/","island-bridges/","crossword/"];
const CACHE = `flg-${VERSION}`;

// Copies older than this could hit an error before they offered Reload, so
// they never updated (app errors from 1.16 kept arriving long after 1.17).
// An update over one of them takes over at once instead of waiting.
const MIN_GOOD = [1, 17, 0];
const older = (v, min) => {
  const x = String(v).split('.').map(Number);
  if (x.some(Number.isNaN)) return false;
  for (let i = 0; i < min.length; i++) if ((x[i] || 0) !== min[i]) return (x[i] || 0) < min[i];
  return false;
};
const stuckOld = () => caches.keys().then((keys) => keys.some((k) => k.startsWith('flg-') && k !== CACHE && older(k.slice(4), MIN_GOOD)));

self.addEventListener('install', (e) => {
  // Each file is fetched fresh ('reload'), never from the browser's own
  // short-term cache: a stale page saved next to new code made a broken copy
  // ("Cannot set properties of null") that stayed until the next update.
  // A first install takes over at once; an update waits until the player
  // chooses Reload (the page sends 'skip-waiting'), so a puzzle is never cut off.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(async () => {
    if (!self.registration.active || await stuckOld()) return self.skipWaiting();
  }));
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('flg-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Video is streamed with range requests; let the browser handle it directly.
  if (req.headers.has('range') || new URL(req.url).pathname.includes('/media/')) return;
  // The daily, weekly and special edition puzzles change: always from the network (the game keeps its own copy).
  if (/\/(daily|weekly|specials)\/.*\.json$/.test(new URL(req.url).pathname)) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreSearch: true });
    // Each version's files stay together in its own cache; new versions arrive
    // as a new service worker. Files not cached yet (voice engine) are added on first use.
    if (hit) return hit;
    const res = await fetch(req).catch(() => null);
    // Website pages (how to play, daily puzzle...) come from the network and
    // are not cached; offline, any page opens the game instead.
    if (req.mode === 'navigate') return res && res.status < 500 ? res : (await cache.match('./index.html')) || new Response('Offline', { status: 503 });
    if (res && res.ok) cache.put(req, res.clone());
    return res || new Response('Offline', { status: 503 });
  }));
});

// Daily case reminders (js/reminders.js, server/src/reminders.js): show the
// push, and open today's case in the game when it is tapped.
self.addEventListener('push', (e) => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) { data = {}; }
  e.waitUntil(self.registration.showNotification(String(data.title || "Today's case is ready").slice(0, 80), {
    body: String(data.body || 'A brand new mystery is waiting.').slice(0, 200),
    icon: new URL('icons/icon-192.png', self.registration.scope).href,
    badge: new URL('icons/icon-192.png', self.registration.scope).href,
    tag: 'flg-daily-case',
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL('./?play=daily', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => c.url.startsWith(self.registration.scope));
    if (open) return open.focus().then((c) => (c && 'navigate' in c ? c.navigate(url) : c));
    return self.clients.openWindow(url);
  }));
});
