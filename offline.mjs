import { readdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
const assets = [
  "./",
  ...(await readdir("dist", { recursive: true, withFileTypes: true }))
    .filter((x) => x.isFile() && x.name !== "sw.js")
    .map(
      (x) =>
        "./" +
        x.parentPath.slice(5) +
        (x.parentPath.length > 4 ? "/" : "") +
        x.name,
    ),
];
await writeFile(
  "dist/sw.js",
  `const key='atlasia-${randomUUID()}'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(${JSON.stringify(assets)}))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('atlasia-')&&k!==key)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(key).then(async c=>await c.match(e.request,{ignoreSearch:true,ignoreVary:true})||fetch(e.request)))})`,
);
