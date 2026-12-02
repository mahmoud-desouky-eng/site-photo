var C="site-photo-v8";
var A=["./","./index.html","./manifest.webmanifest"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(A.map(function(u){return fetch(new Request(u,{cache:"reload"})).then(function(r){if(r.ok)return c.put(u,r);});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
// Network first (always the newest version when online), cache only as the offline fallback.
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(function(n){if(n&&n.ok){var cp=n.clone();caches.open(C).then(function(c){c.put(e.request,cp);});}return n;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match("./index.html");});}));
});
