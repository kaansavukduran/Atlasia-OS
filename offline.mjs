import { readdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const paths = (await readdir("dist", { recursive: true, withFileTypes: true }))
  .filter((x) => x.isFile() && x.name !== "sw.js")
  .map((x) => x.parentPath + "/" + x.name)
  .sort();
const version = createHash("sha256").update(await readFile("offline.mjs"));
for (const path of paths) version.update(path).update(await readFile(path));
const assets = ["./", ...paths.map((path) => "./" + path.slice(5))];
await writeFile(
  "dist/sw.js",
  `
const key='atlasia-os-v2-${version.digest("hex").slice(0, 20)}'
const assets=${JSON.stringify(assets)}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(key)
 try{
   await cache.addAll(assets.map(url=>new Request(url,{cache:"reload"})))
 }catch(err){ await caches.delete(key); throw err }
})()))
// Keep the previous version alive for open tabs until all its clients close.
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())
  if(k!==key&&(k.startsWith('atlasia-os-v2-')||/^atlasia-[a-f0-9-]{36}$/.test(k)))await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener("fetch",event=>{
 const request=event.request
 if(request.method!=="GET"||!request.url.startsWith(self.registration.scope))return
 event.respondWith(caches.open(key).then(async cache=>
   (await cache.match(request,{ignoreSearch:true,ignoreVary:true}))||fetch(request)
 ))
})`,
);
