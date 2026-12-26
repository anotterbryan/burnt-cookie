// Shows turn alerts, and opens the right game when one is tapped.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(Promise.all([self.registration.showNotification('Burnt Cookie',{body:d.body||'It\'s your turn!',icon:'icon-192.png',tag:d.match||'bc',data:{m:d.match}}),
  d.badge>0&&self.navigator.setAppBadge?self.navigator.setAppBadge(d.badge).catch(()=>{}):0]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL(e.notification.data?.m?'./#m='+e.notification.data.m:'./',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async c=>{if(c[0]){c[0].postMessage({go:e.notification.data?.m});return c[0].focus()}return self.clients.openWindow(url)}))});
