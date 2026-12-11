var V="shift-tracker-v2",SHELL=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=="GET")return;
 var ours=u.origin===location.origin,sdk=(u.hostname==="www.gstatic.com"&&u.pathname.indexOf("/firebasejs/")===0)||(u.hostname==="cdn.jsdelivr.net"&&u.pathname.indexOf("/npm/leaflet@")===0);
 if(!ours&&!sdk)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(n){var c=n.clone();caches.open(V).then(function(h){h.put("./",c)});return n}).catch(function(){return caches.match("./")}));return}
 e.respondWith(caches.match(r).then(function(hit){var net=fetch(r).then(function(n){if(n&&n.ok){var c=n.clone();caches.open(V).then(function(h){h.put(r,c)})}return n}).catch(function(){return hit});return hit||net}))});
