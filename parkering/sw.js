// Service worker för Parkering: visar push-notiser och öppnar appen vid tryck.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={title:'Parkering',body:''};
  try{d=e.data.json()}catch(_){if(e.data)d.body=e.data.text()}
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'ikon-192.png',badge:'ikon-192.png',tag:d.tag||undefined,lang:'sv'}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.includes('/parkering/'))return c.focus()}return clients.openWindow('/parkering/')}));
});
