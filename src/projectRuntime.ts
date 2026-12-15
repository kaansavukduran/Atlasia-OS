import { signals, validCircuit } from "./circuit";
import { bin, CPU, hex, assemble, ops } from "./machine";
import { compileAtlas } from "./atlas";
import { AtlasFS, Kernel } from "./kernel";
import { emptyJournal, transact, replay } from "./inventory";
import { experiment } from "./experiments";

export type Result = {
  output: string;
  trace: string;
  comparison?: { bits: number; text: string; bytes: number; halted: boolean }[];
  atlas?: string;
  firstAddition?: {
    a: number;
    b: number;
    value: number;
    carry: boolean;
    overflow: boolean;
  };
};

function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw Error(message);
}
function lines(source: string) {
  return source
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
}
const name = (i: number) => ["A", "B", "C"][i] ?? "K" + (i - 2);
export function circuitSource(gates: number[]) {
  check(
    validCircuit(gates) && gates.length === 18,
    "Önce devre editöründe dokuz NAND kapısı kur. K8 toplamın, K9 eldenin çıkışı olacak.",
  );
  const rows = ["A = 255", "B = 1"];
  for (let i = 0; i < 9; i++)
    rows.push(
      `K${i + 1} = NAND ${name(gates[2 * i])} ${name(gates[2 * i + 1])}`,
    );
  return rows.join("\n");
}
function ripple(source: string): Result {
  const code = lines(source);
  check(
    code.length === 11,
    "İlk iki satıra A ve B’yi yaz. Ardından K1 ile K9 arasındaki kapıların bağlantılarını gir.",
  );
  const [a, b] = ["A", "B"].map((letter, i) => {
    const row = code[i].match(/^([AB])\s*=\s*(\d+)$/);
    check(
      row && row[1] === letter && +row[2] < 256,
      letter + " = 0 ile 255 arasında bir tam sayı olmalı.",
    );
    return +row[2];
  });
  const gates = code.slice(2).flatMap((line, i) => {
    const match = line.match(
      /^K(\d)\s*=\s*NAND\s+([ABC]|K[1-9])\s+([ABC]|K[1-9])$/,
    );
    check(
      match && +match[1] === i + 1,
      "Satır " + (i + 3) + " · K" + (i + 1) + " = NAND A B biçimini kullan.",
    );
    return match
      .slice(2)
      .map((x) => (x.startsWith("K") ? +x[1] + 2 : "ABC".indexOf(x)));
  });
  let matches = 0;
  let mismatch = "";
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      let low = 0,
        c = 0;
      for (let bit = 0; bit < 4; bit++) {
        const gatesOut = signals(gates, (x >> bit) & 1, (y >> bit) & 1, c);
        low |= gatesOut[10] << bit;
        c = gatesOut[11];
      }
      if (low + 16 * c === x + y) matches++;
      else
        mismatch ||= `İlk sapma · ${x} + ${y} = ${x + y}, devrede ${low} + 16 × ${c}.`;
    }
  }
  let carry = 0,
    sum = 0;
  const trace = ["Bit  A B  Gelen  K8  K9"];
  for (let i = 0; i < 8; i++) {
    const x = (a >> i) & 1,
      y = (b >> i) & 1;
    const v = signals(gates, x, y, carry);
    trace.push(` ${i}   ${x} ${y}    ${carry}     ${v[10]}   ${v[11]}`);
    sum += v[10] << i;
    carry = v[11];
  }
  trace.push(
    "",
    "K8 sütununu aşağıdan yukarıya oku. Son K9, dokuzuncu bittir.",
  );
  return {
    output: `${bin(sum)} = ${sum} · Elde ${carry}\nDevre ${256 * carry + sum} · Aritmetik toplam ${a + b}\nDört bit · ${matches}/256 çiftte alt dört bit + 16 × elde = A + B. ${mismatch}`,
    trace: trace.join("\n"),
  };
}

function stepWithAddition(cpu: CPU): Result["firstAddition"] {
  if (cpu.mem[cpu.pc] !== Object.keys(ops).indexOf("ADD")) {
    cpu.step();
    return;
  }
  const register = cpu.mem[cpu.pc + 1];
  const a = cpu.r[register],
    b = cpu.r[cpu.mem[cpu.pc + 2]];
  cpu.step();
  return {
    a,
    b,
    value: cpu.r[register],
    carry: cpu.carry,
    overflow: cpu.overflow,
  };
}

function assembly(source: string, showBytes: boolean): Result {
  const program = assemble(source);
  check(program.bytes.length, "En az bir komut gir. Programı HALT ile bitir.");
  const cpu = new CPU(program);
  const trace: string[] = [];
  if (showBytes) {
    const rows = source.split("\n"),
      starts = [...program.lines.keys()];
    for (const [i, address] of starts.entries()) {
      const bytes = program.bytes
        .slice(address, starts[i + 1])
        .map((x) => hex(x).slice(2));
      trace.push(
        `${hex(address, 4)}  ${bytes.join(" ").padEnd(11)} ${rows[program.lines.get(address)!].trim()}`,
      );
    }
    trace.push("");
  }
  const mem = () =>
    `R0 ${cpu.r[0]} · R1 ${cpu.r[1]} · [2000] ${cpu.mem[0x2000]}`;
  trace.push("Başlangıç · " + mem());
  let firstAddition: Result["firstAddition"];
  while (!cpu.halted && cpu.ticks < 10000) {
    if (firstAddition) cpu.step();
    else firstAddition = stepWithAddition(cpu);
    if (cpu.ticks <= 48)
      trace.push(`${cpu.last} → PC ${hex(cpu.pc, 4)} · ${mem()}`);
  }
  if (cpu.ticks > 48)
    trace.push("İlk 48 komut gösterildi.", "Son durum · " + mem());
  return {
    firstAddition,
    output: `${cpu.out.trim() || "Çıktı yok"}\n${cpu.ticks} komut · ${cpu.halted ? "HALT" : "Sınırda durdu, döngü koşulunu incele."}`,
    trace: trace.join("\n"),
  };
}

function queue(source: string): Result {
  const [mode, ...rows] = lines(source);
  check(
    ["FIFO", "LIFO"].includes(mode) && rows.length > 0 && rows.length <= 12,
    "FIFO veya LIFO ile başla. Sonra her satıra görev adı ve süre yaz.",
  );
  const ready: { id: string; remaining: number }[] = [];
  const trace: string[] = [],
    order: string[] = [];
  for (const row of rows) {
    const cancel = row.match(/^iptal\s+([A-Za-z]\w*)$/);
    if (cancel) {
      const index = ready.findIndex((task) => task.id === cancel[1]);
      check(index >= 0, "İptal için bekleyen bir görev adı yaz.");
      ready.splice(index, 1);
      trace.push(
        cancel[1] +
          " iptal edildi. Kalan · " +
          (ready.map((x) => x.id).join(" ") || "Kuyruk boş"),
      );
      continue;
    }
    const parts = row.match(/^([A-Za-z]\w*)\s+(\d+)$/);
    check(
      parts && +parts[2] > 0 && +parts[2] <= 20,
      "A 2 örneğindeki gibi ad ve 1–20 arasında süre kullan. İptal için iptal A yaz.",
    );
    check(!ready.some((t) => t.id === parts[1]), "Her göreve farklı ad ver.");
    ready.push({ id: parts[1], remaining: +parts[2] });
  }
  while (ready.length) {
    const task = (mode === "FIFO" ? ready.shift() : ready.pop())!;
    order.push(task.id);
    if (--task.remaining) ready.push(task);
    trace.push(
      `${task.id} çalıştı → ${ready.map((x) => x.id + "(" + x.remaining + ")").join(" ") || "Kuyruk boş"}`,
    );
  }
  return { output: order.join(" → ") || "Kuyruk boş", trace: trace.join("\n") };
}

function pipe(source: string): Result {
  const steps = experiment("shell", source);
  return {
    output: steps.at(-1)!.body,
    trace: steps.map((x) => x.title + "\n" + x.body).join("\n\n"),
  };
}

function scientific(source: string): Result {
  const [config, amounts, ...rest] = lines(source);
  const step = config.match(/^yörünge\s+([\d.]+)\s+([\d.]+)\s+(\d+)$/);
  check(
    step && amounts?.startsWith("kuruş ") && !rest.length,
    "İlk satıra yörünge, adım, hız ve tur sayısını yaz. İkinci satıra kuruş ve yedişer haneli kayıtları ekle.",
  );
  const orbit = experiment("orbit", step.slice(1).join(" "));
  const values = amounts.split(/\s+/).slice(1);
  check(values.length > 0 && values.length <= 20, "1–20 tutar kullan.");
  const money = values.map((x) => {
    check(
      /^\d{7}$/.test(x),
      "Her tutarı tam yedi rakamla yaz. 300 kuruş için 0000300 kullan.",
    );
    return x + " → " + experiment("cobol", x + " 2").at(-1)!.body;
  });
  const total = values.reduce((sum, x) => sum + +x, 0);
  const perLine = values.reduce((sum, x) => sum + Math.round(+x / 2), 0);
  const rounding = `Yarı payı en yakın kuruşa yuvarla. Tam yarımda yukarı çık.\nSatır satır · ${perLine} kuruş\nToplamdan · ${Math.round(total / 2)} kuruş`;
  const samples = [...new Set([orbit[0], orbit[1], orbit.at(-1)!])];
  return {
    output: `${total} kuruş = ${Math.floor(total / 100)},${String(total % 100).padStart(2, "0")} TL\n${orbit.at(-1)!.title}\n${orbit.at(-1)!.body}`,
    trace: [
      ...money,
      rounding,
      orbit.at(-1)!.why!,
      "",
      ...samples.map((x) => x.title + "\n" + x.body),
    ].join("\n"),
  };
}

function language(source: string): Result {
  const [header, ...body] = lines(source);
  const [keyword, ...words] = header.split(/\s+/);
  check(
    keyword === "sözlük" &&
      words.length === 4 &&
      new Set(words).size === 4 &&
      words.every((x) => /^\p{L}+$/u.test(x)) &&
      body.length,
    "sözlük ile başla. Tanım, döngü, kapanış ve yazdırma için dört farklı sözcük seç. Altına programını yaz.",
  );
  const atlas = body
    .map((row) =>
      row.replace(
        /^(\p{L}+)(?=\s|\(|$)/u,
        (x) => ["let", "while", "end", "print"][words.indexOf(x)] ?? x,
      ),
    )
    .join("\n");
  const result = compareAtlas(atlas);
  result.trace = "Atlas kaynağı\n" + atlas + "\n\n" + result.trace;
  return result;
}

function memory(source: string): Result {
  const [policy, ...rows] = lines(source);
  const first = policy.match(/^dilim (\d+) çerçeve (\d+)$/);
  check(
    first && +first[2] >= 1 && +first[2] <= 8,
    "dilim 2 çerçeve 2 biçimini kullan. Çerçeve sayısı 1–8 olmalı.",
  );
  const pages = rows.map((row, i) => {
    const [task, ...numbers] = row.split(/\s+/);
    check(
      task === String.fromCharCode(65 + i) &&
        numbers.length &&
        numbers.every((x) => /^\d+$/.test(x) && +x < 256),
      "A, B diye sırala. Görev adının yanına 0–255 arasında sayfa numaraları ekle.",
    );
    return numbers.map(Number);
  });
  const scheduler = experiment(
    "scheduler",
    [first[1], ...pages.map((x) => x.length)].join(" "),
  ).at(-1)!;
  const frames: string[] = [],
    trace: string[] = [];
  let misses = 0;
  const waits = scheduler.schedule!.rows.map((r) => r.wait);
  const mean = (waits.reduce((a, b) => a + b, 0) / waits.length).toLocaleString(
    "tr-TR",
    { maximumFractionDigits: 2 },
  );
  const order = scheduler.values!;
  for (const task of order) {
    const page = task + pages[task.charCodeAt(0) - 65].shift();
    const hit = frames.includes(page);
    let gone: string | undefined;
    if (!hit) {
      misses++;
      if (frames.length === +first[2]) gone = frames.shift();
      frames.push(page);
    }
    trace.push(
      `${page} · ${hit ? "İsabet" : "Sayfa hatası"}${gone ? " · " + gone + " çıktı" : ""} → [${frames.join(", ")}]`,
    );
  }
  return {
    output: `${order.join(" ")}\n${scheduler.body}\nEn uzun bekleme · ${Math.max(...waits)}\nOrtalama bekleme · ${mean}\nSayfa hatası · ${misses}`,
    trace: trace.join("\n"),
  };
}

function microkernel(source: string): Result {
  const [header, ...commands] = lines(source);
  const [mode, cost = "1", ...extras] = header.split(/\s+/);
  check(
    !extras.length && /^\d{1,2}$/.test(cost) && +cost > 0,
    "Geçiş süresi için 1–99 arasında tam sayı yaz.",
  );
  check(
    (mode === "mesaj" || mode === "çağrı") && commands.length,
    "İlk satıra mesaj veya çağrı yaz. Sonra yaz ve oku komutlarını kullan.",
  );
  const fs = new AtlasFS({});
  const trace: string[] = [],
    output: string[] = [];
  for (const line of commands) {
    const [op, file, ...body] = line.split(/\s+/);
    check(
      file && ((op === "yaz" && body.length) || (op === "oku" && !body.length)),
      "yaz not.txt metin veya oku not.txt biçimini kullan.",
    );
    if (op === "yaz") {
      fs.write(file, body.join(" "));
      trace.push(file + " · AtlasFS dosyayı hazırladı.");
    } else {
      const stages = experiment("ipc", mode + " " + file);
      const value = fs.read(file);
      const hops = stages.length - 1;
      trace.push(
        `${line}\n${stages.at(-1)!.values!.join(" → ")}\n${hops} geçiş × ${cost} = ${hops * +cost} zaman birimi · Yanıt ${value}`,
      );
      output.push(value);
    }
  }
  return {
    output: output.join("\n") || "Henüz okuma yok.",
    trace: trace.join("\n"),
  };
}

// A disposable disk keeps project scripts isolated from the learner's AtlasFS.
function kernelScript(source: string): Result {
  const kernel = new Kernel(new AtlasFS({}));
  let log = "";
  for (const line of lines(source)) {
    const result = kernel.shell(line);
    log += "$ " + line + "\n" + result + "\n";
    check(log.length <= 32768, "Çıktı çok uzun. Daha küçük bir program dene.");
  }
  return { output: kernel.shell("ps"), trace: log.trim() };
}

function database(source: string): Result {
  if (source.trim().startsWith("sipariş ")) {
    let journal = emptyJournal();
    const trace: string[] = [];
    for (const row of lines(source)) {
      const parts = row.match(/^sipariş (\d+) (\d+) (kayıp|onay)$/);
      check(parts, "sipariş 7 2 kayıp veya sipariş 7 2 onay yaz.");
      const movement = { id: +parts[1], delta: +parts[2] };
      const send = () => {
        const r = transact(journal, movement);
        journal = r.journal;
        trace.push(
          "Fiş " +
            movement.id +
            (r.status === "duplicate"
              ? " · Tekrar, eski sonuç döndü."
              : " · Sipariş kaydedildi."),
        );
      };
      send();
      if (parts[3] === "kayıp") {
        trace.push("Onay kayboldu. Aynı numarayla tekrar gönderildi.");
        send();
      }
      trace.push("Onay ulaştı.");
    }
    const { accepted, balance } = replay(journal);
    return {
      output: `${accepted.size} sipariş · ${balance} ürün`,
      trace: trace.join("\n"),
    };
  }
  const [query, ...records] = lines(source);
  const spec = query.match(/^ara (\d+) paket (\d+) kayıp (\d+)$/);
  check(
    spec && records.length,
    "İlk satıra ara 7 paket 2 kayıp 2 yaz. Altına kayıtları gir.",
  );
  const data = new Map<number, string>();
  for (const line of records) {
    const row = line.match(/^(\d+)\s+(.+)$/);
    check(
      row && !data.has(+row[1]),
      "Her satıra farklı bir sayısal anahtar ve bir ad gir.",
    );
    data.set(+row[1], row[2]);
  }
  const steps = experiment("db", [spec[1], ...data.keys()].join(" "));
  const response = data.get(+spec[1]) ?? "Kayıt yok";
  const bytes = new TextEncoder().encode(response).length;
  const packets = experiment("network", [bytes, spec[2], spec[3]].join(" "));
  return {
    output: `${response} · ${bytes} bayt`,
    trace: [...steps, ...packets]
      .map((x) => x.title + " · " + x.body)
      .join("\n"),
  };
}

// Content-addressed blobs and trees get readable, local IDs. Commits form a DAG.
function history(source: string): Result {
  type Tree = Map<string, string>;
  const blobs = new Map<string, string>(),
    trees = new Map<string, string>();
  const commits: { snapshot: Tree; parents: number[] }[] = [
    { snapshot: new Map(), parents: [] },
  ];
  let branch = "main",
    files: Tree = new Map();
  const branches = new Map([[branch, 0]]);
  const trace: string[] = [];
  const head = () => branches.get(branch)!;
  const snapshot = () => commits[head()].snapshot;
  const key = (files: Tree) =>
    JSON.stringify([...files].sort(([x], [y]) => (x < y ? -1 : x > y ? 1 : 0)));
  function record(message: string, other?: number) {
    const parents = [head(), other].filter((id): id is number => !!id);
    const id = commits.push({ snapshot: new Map(files), parents }) - 1;
    if (!trees.has(key(files))) trees.set(key(files), "T" + (trees.size + 1));
    branches.set(branch, id);
    const entries = Array.from(
      files,
      ([path, body]) => path + " → " + blobs.get(body),
    );
    trace.push(
      `C${id} ← ${parents.map((x) => "C" + x).join(" + ") || "∅"} · ${message}\n${trees.get(key(files))} · ${entries.join(", ")}`,
    );
  }
  function ancestors(id: number, seen = new Set<number>()) {
    if (!seen.has(id)) {
      seen.add(id);
      commits[id].parents.forEach((parent) => ancestors(parent, seen));
    }
    return seen;
  }
  for (const line of lines(source)) {
    const [op, arg, ...rest] = line.split(/\s+/);
    check(arg, "Komutun yanına bir ad veya açıklama yaz.");
    if (op === "yaz") {
      check(rest.length, "yaz dosya metin biçimini kullan.");
      const body = rest.join(" ");
      files.set(arg, body);
      if (!blobs.has(body)) blobs.set(body, "B" + (blobs.size + 1));
    } else if (op === "commit") {
      check(
        key(files) !== key(snapshot()),
        "Önce yaz ile yeni bir içerik hazırla.",
      );
      record([arg, ...rest].join(" "));
    } else if (op === "branch") {
      check(
        !branches.has(arg) && head(),
        "İlk kaydı oluştur ve kullanılmayan bir dal adı seç.",
      );
      branches.set(arg, head());
    } else {
      check(
        op === "switch" || op === "merge",
        "yaz, commit, branch, switch veya merge kullan.",
      );
      const other = branches.get(arg);
      check(
        other && key(files) === key(snapshot()),
        "Geçerli bir dal adı kullan. Önce değişikliklerini commit ile kaydet.",
      );
      if (op === "switch") {
        branch = arg;
        files = new Map(snapshot());
      } else {
        const ours = ancestors(head()),
          theirs = ancestors(other);
        if (ours.has(other)) {
          trace.push("Dal zaten birleşmiş.");
        } else if (theirs.has(head())) {
          branches.set(branch, other);
          files = new Map(snapshot());
          trace.push("Hızlı ileri sarma → C" + other);
        } else {
          const base = Math.max(...[...ours].filter((id) => theirs.has(id)));
          trace.push("Ortak ata · C" + base);
          const old = commits[base].snapshot;
          for (const [path, body] of commits[other].snapshot) {
            if (old.get(path) === body) continue;
            check(
              files.get(path) === old.get(path) || files.get(path) === body,
              "Çakışma · Ortak ata C" +
                base +
                " · " +
                path +
                " iki dalda farklı değişti. İki yaz satırında ortak metne karar ver.",
            );
            files.set(path, body);
          }
          record("merge " + arg, other);
        }
      }
    }
  }
  return {
    output: [
      ...Array.from(
        branches,
        ([label, id]) => (label === branch ? "* " : "") + label + " → C" + id,
      ),
      ...Array.from(files, ([path, body]) => path + " · " + body),
    ].join("\n"),
    trace: trace.join("\n"),
  };
}

function borrow(source: string): Result {
  const queue: string[] = [],
    trace: string[] = [],
    output: string[] = [];
  let reading = false;
  for (const line of lines(source)) {
    if (line === "oku") {
      check(queue.length, "Kuyruk boş. Önce ekle ile ilk öğeyi oluştur.");
      reading = true;
      output.push("Ön · " + queue[0]);
    } else if (line === "bırak") reading = false;
    else {
      check(
        !reading,
        "Ön öğeye hâlâ paylaşılan bir başvuru var. Yazmadan önce bırak ekle.",
      );
      if (line === "çıkar")
        output.push("Çıkan · " + (queue.shift() ?? "Kuyruk boş"));
      else {
        const m = line.match(/^(ekle|iptal) (.+)$/);
        check(m, "ekle A, iptal A, oku, bırak veya çıkar kullan.");
        const index = queue.indexOf(m[2]);
        if (m[1] === "iptal") {
          check(index >= 0, "İptal için bekleyen bir görev adı yaz.");
          queue.splice(index, 1);
        } else {
          check(index < 0, "Her göreve farklı ad ver.");
          queue.push(m[2]);
        }
      }
    }
    trace.push(
      `${line} → [${queue.join(", ")}] · ${reading ? "Ödünç verildi" : "Yazılabilir"}`,
    );
  }
  output.push("Kalan · " + (queue.join(", ") || "Yok"));
  return { output: output.join("\n"), trace: trace.join("\n") };
}

export function compareAtlas(source: string): Result {
  const { program, asm, tree, tokens } = compileAtlas(source);
  const cpu = new CPU(program);
  let firstAddition: Result["firstAddition"];
  // Only report an ADD that actually executed. Unreached branches, print
  // strings and an empty multiplication loop must not invent an addition.
  while (!cpu.halted && cpu.ticks < 10000 && !firstAddition) {
    firstAddition = stepWithAddition(cpu);
  }
  cpu.run(10000 - cpu.ticks);
  const k = new Kernel(new AtlasFS({ "proje.at": source }));
  k.shell("atlasc proje.at");
  k.shell("başlat proje");
  const wide = k.run(10000);
  const comparison = [
    { bits: 8, text: cpu.out, bytes: program.bytes.length, halted: cpu.halted },
    {
      bits: 32,
      text: wide,
      bytes: k.images.get("proje")!.byteLength,
      halted: k.queue.length === 0,
    },
  ];
  const output = comparison.some((c) => !c.halted)
    ? "10.000 komut sınırında en az bir makine durakladı. Döngü koşulunu ve taşmayı incele. Kısmi çıktı gösteriliyor."
    : cpu.out === wide
      ? "İki makinenin çıktısı aynı. Ara işlemler taşsa bile son satırdaki değerler eşit olabilir."
      : "Çıktılar ayrıldı. Her aritmetik adımda Atlas-8 alt 8 biti, Atlas-32 alt 32 biti saklar. Taşan bir değer döngü koşulunu da değiştirebilir.";
  return {
    output,
    comparison,
    firstAddition,
    atlas: source,
    trace:
      "Belirteçler\n" +
      tokens.join(" · ") +
      "\n\nİfade ağacı\n" +
      tree.join("\n") +
      "\n\nAtlas-8 Assembly\n" +
      asm,
  };
}

export function replayAddition(
  source: string,
  addition: NonNullable<Result["firstAddition"]>,
) {
  const gates = lines(source).slice(2);
  return ripple(
    ["A = " + addition.a, "B = " + addition.b, ...gates].join("\n"),
  );
}

const runners = [
  ripple,
  (s: string) => assembly(s, false),
  (s: string) => assembly(s, true),
  (s: string) => assembly(s, false),
  queue,
  pipe,
  scientific,
  language,
  memory,
  microkernel,
  kernelScript,
  database,
  history,
  borrow,
  compareAtlas,
];
export function runProject(id: number, source: string) {
  check(
    source.trim(),
    "Başlamak için örneği yükle veya kaynak alanına kodunu yaz.",
  );
  check(
    source.length <= 4096 && lines(source).length <= 100,
    "Bir projede en fazla 4096 karakter ve 100 dolu satır kullan.",
  );
  return runners[id](source);
}

export function toDisk(
  snapshot: Record<string, string>,
  id: number,
  code: string,
) {
  const fs = new AtlasFS(snapshot);
  let serial = 0;
  let filename: string;
  do {
    filename = "proje" + (id + 1) + (serial++ || "") + ".at";
  } while (fs.files.has(filename) && fs.read(filename) !== code);
  fs.write(filename, code);
  return { filename, disk: Object.fromEntries(fs.files) };
}
