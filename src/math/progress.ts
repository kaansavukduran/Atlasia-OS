import { byId, byTime } from "./catalog";

export const defaultMath = () => ({
  active: false,
  id: byTime[0].id,
  stage: 0,
  learn: false,
  passed: [] as string[],
  values: {} as Record<string, number>,
});
export type MathProgress = ReturnType<typeof defaultMath>;

export function readMath(raw?: Partial<MathProgress>): MathProgress {
  const p = defaultMath();
  if (!raw) return p;
  if (raw.id && byId.has(raw.id)) {
    p.active = raw.active === true;
    p.id = raw.id;
    if ([0, 1, 2, 3].includes(raw.stage!)) p.stage = raw.stage!;
  }
  p.learn = raw.learn === true;
  if (Array.isArray(raw.passed))
    p.passed = Array.from(new Set(raw.passed.filter((id) => byId.has(id))));
  for (const [id, value] of Object.entries(raw.values ?? {})) {
    const lab = byId.get(id)?.lab;
    if (
      lab &&
      Number.isSafeInteger(value) &&
      value >= lab.min &&
      value <= lab.max
    )
      p.values[id] = value;
  }
  return p;
}
