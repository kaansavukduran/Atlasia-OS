import { validCircuit } from "./circuit";
import { AtlasFS, seed } from "./kernel";
import { lessons } from "./lessons";
export type Save = {
  circuit: number[];
  modes: Record<number, string>;
  disk: Record<string, string>;
  version: 1;
  bookmarks: number[];
  notes: Record<number, string>;
  programs: Record<number, string>;
  values: Record<number, number[]>;
  last: number;
  size: number;
  width: number;
};
export const state: Save = {
  circuit: [0, 1],
  modes: {},
  disk: { ...seed },
  version: 1,
  bookmarks: [],
  notes: {},
  programs: {},
  values: {},
  last: 0,
  size: 16,
  width: 390,
};
const db = new Promise<IDBDatabase>((resolve, reject) => {
  const req = indexedDB.open("atlasia-os", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("projects");
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
export function restore(s: Save) {
  if (
    s?.version !== 1 ||
    !validCircuit(s.circuit ?? []) ||
    !Object.values(s.modes ?? {}).every((x) => typeof x === "string") ||
    !Array.isArray(s.bookmarks) ||
    ![...s.bookmarks, s.last].every(
      (x) => Number.isInteger(x) && x >= 0 && x < lessons.length,
    ) ||
    ![s.size, s.width].every(Number.isFinite) ||
    ![s.programs, s.notes, s.values].every(
      (x) =>
        x &&
        typeof x === "object" &&
        Object.keys(x).every((k) => /^\d+$/.test(k)),
    ) ||
    ![...Object.values(s.notes), ...Object.values(s.programs)].every(
      (x) => typeof x === "string",
    ) ||
    !Object.values(s.values).every(
      (arr) =>
        Array.isArray(arr) &&
        arr.every((n) => Number.isInteger(n) && n >= 0 && n < 256),
    )
  )
    throw Error("Uyumlu bir Atlasia proje dosyası seç.");
  Object.assign(state, {
    circuit: s.circuit ?? [0, 1],
    modes: s.modes ?? {},
    disk: Object.fromEntries(new AtlasFS(s.disk).files),
    version: 1,
    bookmarks: s.bookmarks,
    notes: s.notes,
    programs: s.programs,
    values: s.values,
    last: s.last,
    size: Math.min(24, Math.max(14, s.size)),
    width: Math.max(320, Math.min(640, s.width)),
  });
}
export async function load() {
  const d = await db;
  const value = await new Promise<Save | undefined>((ok, fail) => {
    const req = d.transaction("projects").objectStore("projects").get("work");
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });
  if (value) restore(value);
}
export async function save() {
  try {
    const d = await db;
    const tx = d.transaction("projects", "readwrite");
    tx.objectStore("projects").put(state, "work");
    tx.onabort = warning;
  } catch {
    warning();
  }
}
export function warning() {
  document.body.classList.add("warning");
}
