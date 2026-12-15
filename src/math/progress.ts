import { byId, byTime } from "./catalog";

export const defaultMath = () => ({
  revision: 2,
  active: false,
  id: byTime[0].id,
  stage: 0,
  learn: false,
  passed: [] as string[], // Retain legacy 5.0 records on import, never use them to gate a topic.
  values: {} as Record<string, number>,
  walks: {} as Record<string, number>,
  kept: {} as Record<string, number>,
});
export type MathProgress = ReturnType<typeof defaultMath>;

export function readMath(raw?: Partial<MathProgress>): MathProgress {
  const p = defaultMath();
  if (!raw) return p;
  if (raw.id && byId.has(raw.id)) {
    p.active = raw.active === true;
    p.id = raw.id;
    // The old free lab is now last. Its former question becomes a guided experiment.
    if ([0, 1, 2, 3].includes(raw.stage!))
      p.stage = raw.revision === 2 ? raw.stage! : [0, 1, 3, 2][raw.stage!];
  }
  p.learn = raw.learn === true;
  if (Array.isArray(raw.passed))
    p.passed = Array.from(new Set(raw.passed.filter((id) => byId.has(id))));
  for (const field of ["values", "kept", "walks"] as const) {
    for (const [id, value] of Object.entries(raw[field] ?? {})) {
      const t = byId.get(id);
      if (!t || !Number.isSafeInteger(value)) continue;
      if (
        field === "walks"
          ? value >= 0 && value < t.explore.length
          : value >= t.lab.min && value <= t.lab.max
      )
        p[field][id] = value;
    }
  }
  return p;
}
