// Service worker : rend l'app installable et affiche les notifications sur le téléphone.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { title: 'Pool des Idiots', body: e.data?.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Pool des Idiots', {
    body: d.body || '', tag: d.tag, data: { url: d.url || './' }, icon: './icon-192.png', badge: './icon-192.png',
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = e.notification.data?.url || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) { c.navigate(url); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
