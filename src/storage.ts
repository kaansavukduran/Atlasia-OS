import { checkTrails, type Trails } from "./session";
import { validCircuit } from "./circuit";
import { AtlasFS, seed } from "./kernel";
import { lessons } from "./lessons";
import { firstVisit } from "./journey";
import { historyLabs } from "./historyLessons";
import { structured } from "./labFields";
import { readPositions, replacePositions, type Positions } from "./positions";
import { defaultMath, readMath, type MathProgress } from "./math/progress";
export type Guide = {
  active: boolean;
  id: number;
  step: number;
  quiet: boolean;
  program: number[];
};
function firstStep(active = true): Guide {
  return { active, id: firstVisit.id, step: 0, quiet: false, program: [] };
}
export type Save = {
  math: MathProgress;
  guide: Guide;
  trails: Trails;
  technical: boolean;
  drafts: Record<string, string>;
  variants: Record<number, string>;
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
function initialState(): Save {
  return {
    math: defaultMath(),
    guide: firstStep(),
    technical: false,
    drafts: {},
    variants: {},
    circuit: [0, 1],
    modes: {},
    disk: { ...seed },
    version: 1,
    bookmarks: [],
    notes: {},
    programs: {},
    values: {},
    trails: {},
    last: firstVisit.id,
    size: 16,
    width: 448,
  };
}
export const state = initialState();
const db = new Promise<IDBDatabase>((resolve, reject) => {
  const req = indexedDB.open("atlasia-os", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("projects");
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
function optionalTexts(value: unknown, key: RegExp) {
  return (
    value === undefined ||
    (!!value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.entries(value).every(
        ([k, v]) => key.test(k) && typeof v === "string",
      ))
  );
}
function validated(s: Save): Save {
  if (
    s?.version !== 1 ||
    (s.trails !== undefined && !checkTrails(s.trails)) ||
    !optionalTexts(s.drafts, /^\d+(?:-local)?$/) ||
    !optionalTexts(s.variants, /^\d+$/) ||
    !Array.isArray(s.circuit ?? []) ||
    !validCircuit(s.circuit ?? []) ||
    (s.modes !== undefined &&
      (!s.modes || Array.isArray(s.modes) || typeof s.modes !== "object")) ||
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
        !Array.isArray(x) &&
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
  const g = s.guide;
  const guide = firstStep(!s.technical && s.last === firstVisit.id);
  if (
    g &&
    Number.isSafeInteger(g.id) &&
    lessons[g.id] &&
    Number.isSafeInteger(g.step) &&
    g.step >= 0
  ) {
    guide.id = g.id;
    guide.step = g.step;
    guide.active = g.active === true;
    guide.quiet = g.quiet === true;
    if (
      Array.isArray(g.program) &&
      g.program.length <= 3 &&
      g.program.every((n) => n === 0 || n === 1)
    )
      guide.program = g.program;
  }
  return {
    math: readMath(s.math),
    guide,
    technical: s.technical === true,
    drafts: s.drafts ?? {},
    variants: s.variants ?? {},
    circuit: s.circuit ?? [0, 1],
    modes: s.modes ?? {},
    disk: Object.fromEntries(new AtlasFS(s.disk).files),
    version: 1,
    bookmarks: s.bookmarks,
    notes: s.notes,
    programs: s.programs,
    values: s.values,
    last: s.last,
    trails: s.trails ?? {},
    size: Math.min(32, Math.max(14, s.size)),
    width: Math.max(320, Math.min(640, s.width)),
  };
}
export function restore(s: Save) {
  Object.assign(state, validated(s));
}
// A reload can cancel an in-flight IndexedDB transaction. Hold a short-lived
// copy until the browser confirms that the matching write has committed.
const pendingKey = "atlasia-os:pending:v1";
export async function load() {
  let pending: string | null = null;
  try {
    pending = localStorage.getItem(pendingKey);
  } catch {}
  if (pending) {
    try {
      restore(JSON.parse(pending));
      await save();
      return;
    } catch {
      warning();
    }
  }
  const d = await db;
  const value = await new Promise<Save | undefined>((ok, fail) => {
    const req = d.transaction("projects").objectStore("projects").get("work");
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });
  if (value) restore(value);
}
let replacing = false;
export async function save() {
  if (replacing) return;
  let pending = "";
  try {
    pending = JSON.stringify(state);
    localStorage.setItem(pendingKey, pending);
  } catch {
    pending = "";
  }
  try {
    const d = await db;
    const tx = d.transaction("projects", "readwrite");
    tx.objectStore("projects").put(state, "work");
    await new Promise<void>((ok, fail) => {
      tx.oncomplete = () => ok();
      tx.onabort = () => fail(tx.error);
    });
    if (pending && localStorage.getItem(pendingKey) === pending)
      localStorage.removeItem(pendingKey);
  } catch {
    warning();
  }
}
export function warning() {
  document.body.classList.add("warning");
}

// Keep manual checkpoints independent of the active project.
export async function checkpoint() {
  const key = "v:" + Date.now();
  const d = await db;
  return new Promise<void>((ok, fail) => {
    const tx = d.transaction("projects", "readwrite");
    tx.objectStore("projects").put(state, key);
    tx.oncomplete = () => ok();
    tx.onabort = () => fail(tx.error);
  });
}
export async function versions() {
  const d = await db;
  return new Promise<string[]>((ok, fail) => {
    const r = d.transaction("projects").objectStore("projects").getAllKeys();
    r.onsuccess = () =>
      ok(
        r.result
          .map(String)
          .filter((s) => /^(?:v|reset):\d+$/.test(s))
          .sort((a, b) => Number(b.split(":")[1]) - Number(a.split(":")[1])),
      );
    r.onerror = () => fail(r.error);
  });
}
// Commit the previous version and its replacement together. A failed write
// must leave both the open lesson and its saved reading positions intact.
async function replaceWork(next: Save, positions?: Positions, reset = false) {
  if (replacing) throw Error("Kayıt işlemi sürüyor.");
  replacing = true;
  try {
    const d = await db;
    const key = (reset ? "reset:" : "v:") + Date.now();
    const backup = { ...state, positions: readPositions() };
    const pending = localStorage.getItem(pendingKey);
    await new Promise<void>((ok, fail) => {
      const tx = d.transaction("projects", "readwrite");
      const store = tx.objectStore("projects");
      tx.oncomplete = () => ok();
      tx.onabort = () => fail(tx.error);
      store.add(backup, key);
      store.put(next, "work");
    });
    Object.assign(state, next);
    try {
      if (pending && localStorage.getItem(pendingKey) === pending)
        localStorage.removeItem(pendingKey);
      if (positions) replacePositions(positions);
    } catch {
      warning();
    }
    return key;
  } finally {
    replacing = false;
  }
}

export function resetTraining(keepWork: boolean) {
  const next = initialState();
  next.size = state.size;
  next.width = state.width;
  next.guide.quiet = state.guide.quiet;
  if (keepWork) {
    next.guide.program = state.guide.program;
    next.math.kept = state.math.kept;
    const { bookmarks, notes, drafts, disk, variants } = state;
    Object.assign(next, { bookmarks, notes, drafts, disk, variants });
    // The manually kept experiment is separate from the current attempt.
    for (const [id, { kept }] of Object.entries(state.trails)) {
      if (kept) next.trails[+id] = { version: 1, moves: [], kept };
    }
    // Older labs share the programs field with saved source code.
    for (const [id, text] of Object.entries(state.programs)) {
      const lab = lessons[+id]?.lab;
      if (!Object.hasOwn(historyLabs, lab) && !structured(lab))
        next.programs[+id] = text;
    }
  }
  return replaceWork(next, {}, true);
}

export async function recover(key: string) {
  const d = await db;
  const previous = await new Promise<Save & { positions?: Positions }>(
    (ok, fail) => {
      const r = d.transaction("projects").objectStore("projects").get(key);
      r.onsuccess = () => ok(r.result);
      r.onerror = () => fail(r.error);
    },
  );
  await replaceWork(validated(previous), previous.positions);
}
