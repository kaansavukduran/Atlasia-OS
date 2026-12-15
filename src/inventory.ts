// A stock movement becomes visible only after its commit marker. A simulated
// interruption records the intent alone. Never trust a cached balance on reload.
export type Movement = { id: number; delta: number };
type Entry = Movement & { committed: boolean };
export type Journal = { version: 1; entries: Entry[] };
export const inventoryKey = "1500";
export const limit = 48;
export const emptyJournal = (): Journal => ({ version: 1, entries: [] });

function validate({ id, delta }: Movement) {
  if (!Number.isInteger(id) || id < 1 || id > 9999)
    throw Error("Fiş numarası 1 ile 9999 arasında bir tam sayı olmalı.");
  if (!Number.isInteger(delta) || !delta || Math.abs(delta) > 255)
    throw Error(
      "Giriş için 1 ile 255, çıkış için −1 ile −255 arasında bir tam sayı yaz.",
    );
}

export function replay(journal: Journal) {
  if (
    journal?.version !== 1 ||
    !Array.isArray(journal.entries) ||
    journal.entries.length > limit
  )
    throw Error("Bu günlük biçimi desteklenmiyor.");
  const accepted = new Map<number, number>();
  let balance = 0,
    interrupted = 0;
  for (const entry of journal.entries) {
    if (typeof entry?.committed !== "boolean")
      throw Error("İşlemin sonuç işareti eksik.");
    validate(entry);
    const { id, delta, committed } = entry;
    if (!committed) {
      interrupted++;
      continue;
    }
    if (accepted.has(id)) {
      if (accepted.get(id) !== delta)
        throw Error("Aynı fişte farklı miktarlar var.");
      continue;
    }
    if (balance + delta < 0)
      throw Error("Stok yetersiz. Çıkış miktarını azalt.");
    balance += delta;
    accepted.set(id, delta);
  }
  return { balance, interrupted, accepted };
}

export function readJournal(raw?: string): Journal {
  if (raw === undefined) return emptyJournal();
  const journal: Journal = JSON.parse(raw);
  replay(journal);
  return {
    version: 1,
    entries: journal.entries.map(({ id, delta, committed }) => ({
      id,
      delta,
      committed,
    })),
  };
}

export function transact(journal: Journal, movement: Movement, crash = false) {
  const { balance, accepted } = replay(journal);
  validate(movement);
  const { id, delta } = movement;
  const previous = accepted.get(id);
  if (previous !== undefined) {
    if (previous !== delta)
      throw Error(
        "Fiş " +
          id +
          " için daha önce " +
          previous +
          " kaydedildi. Yeni işlem için farklı numara seç.",
      );
    return { journal, status: "duplicate" as const };
  }
  if (balance + delta < 0) throw Error("Stok yetersiz. Çıkış miktarını azalt.");
  if (journal.entries.length >= limit)
    throw Error("Günlük dolu. Bir kopyasını indirip yeni defter aç.");
  const next: Journal = {
    version: 1,
    entries: [...journal.entries, { id, delta, committed: !crash }],
  };
  return {
    journal: next,
    status: crash ? ("crash" as const) : ("commit" as const),
  };
}

// Compile the history, not the computed total. First addition can then be
// replayed using the learner's own NAND circuit, including the 255 + 1 case.
export function stockProgram(journal: Journal) {
  const [first = 0, ...rest] = replay(journal).accepted.values();
  return [
    "let stok = " + first,
    ...rest.map((n) => "stok = stok " + (n > 0 ? "+ " : "- ") + Math.abs(n)),
    "print(stok)",
  ].join("\n");
}

// The stock ledger has a much smaller capacity. This separate program
// demonstrates wraparound at both unsigned machine widths without large literals.
export const widthProgram = `let n = 32
let p = 1
while n
p = p + p
n = n - 1
end
print(p - 1)
print(p)`;
