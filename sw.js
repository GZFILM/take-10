// TAKE 10: עבודה בלי אינטרנט. קודם הרשת, ואם אין, העותק השמור במכשיר.
// כל האפליקציות של גל יושבות על אותה כתובת (gzfilm.github.io), ולכן מוחקים רק cache שמתחיל ב-PREFIX שלנו.
const PREFIX = 'take10-';
const CACHE = PREFIX + 'v10';   // בכל פרסום מעלים את המספר
const FILES = ['./', 'index.html', 'style.css', 'questions.js', 'adult.js', 'prizes.js', 'art.js', 'app.js', 'manifest.webmanifest',
  'fonts/rubik-hebrew-4.woff2', 'fonts/rubik-latin-5.woff2',
  'icons/take10-icon-180.png', 'icons/take10-icon-192.png', 'icons/take10-icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.cache === 'reload' && req.mode !== 'navigate') return;   // כפתור הרענון: ישר לרשת, בלי העותק השמור, כדי לדעת באמת אם יש אינטרנט
  if (req.url.includes('/media/')) return;   // סרטונים: רק מהרשת ורק כשלוחצים, לא נשמרים במכשיר
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await Promise.race([fetch(req, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000))]);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await cache.match('index.html') : undefined) || Response.error();
    }
  })());
});
