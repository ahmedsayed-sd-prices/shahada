var C='shahada-v102', S=self.registration.scope;
var shell=new URL('index.html',S).href, home=new URL('./',S).href, bank=new URL('data.json',S).href;
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll([home,shell,bank].map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return /^shahada-v\d+$/.test(k)&&k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var q=e.request,u=new URL(q.url),canonical=u.origin+u.pathname;
if(q.method!=='GET'||(canonical!==home&&canonical!==shell))return;
e.respondWith(fetch(q).catch(function(){return caches.open(C).then(function(c){return c.match(canonical)}).then(function(r){return r||Response.error()})}));
});
