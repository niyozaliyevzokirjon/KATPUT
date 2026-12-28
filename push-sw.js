self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('KATPUT',{body:'Yangi taksi buyurtmasi',icon:'icon-192.png',tag:'taxi',renotify:true,vibrate:[300,200,300,200,300]})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>w.length?w[0].focus():clients.openWindow('./')))});
