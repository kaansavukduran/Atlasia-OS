import { expect, it } from "vitest";
import { experiment, experiments } from "../src/experiments";
import { lessons } from "../src/lessons";
import { diagram } from "../src/labDiagrams";
import {
  initialProcesses,
  processStep,
  memoryStep,
  emptyMemory,
} from "../src/labSystems";
import { carries, relay } from "../src/labHardware";

it("her deneyin tüm başlangıç adımlarında bir gerekçe ve geçerli bir çizim var", () => {
  for (const l of lessons.slice(0, 360)) {
    if (!Object.hasOwn(experiments, l.lab)) continue;
    const frames = experiment(l.lab, l.initial);
    expect(frames.length, l.title).toBeGreaterThan(0);
    frames.forEach((f, i) => {
      expect(f.why, l.title + " / " + i).toBeTruthy();
      expect(diagram(l.lab, frames, i), l.title).not.toMatch(
        /undefined|NaN|Infinity/,
      );
    });
  }
});

it("dairesel sıra, bekleme, ilk yanıt ve değişim sayıları", () => {
  const end = (s: string) => experiment("scheduler", s).at(-1)!.schedule!;
  expect(end("1 8 8")).toEqual({
    changes: 15,
    rows: [
      { name: "A", left: 0, first: 0, end: 15, wait: 7 },
      { name: "B", left: 0, first: 1, end: 16, wait: 8 },
    ],
  });
  expect(end("4 8 8").changes).toBe(3);
  expect(end("1 1 1 8").changes).toBe(2);
  expect(end("5 9 2 1").rows[2]).toMatchObject({ first: 7, end: 8, wait: 7 });
  for (const quantum of [1, 2, 3, 4, 10, 30]) {
    const times = [30, 10, 7, 1, 1, 2];
    const frames = experiment("scheduler", [quantum, ...times].join(" "));
    for (const frame of frames) {
      frame.schedule!.rows.forEach((r, i) => {
        const ran = frame.values!.filter((x) => x === r.name).length;
        expect(r.left).toBe(times[i] - ran);
        expect(r.wait).toBe((r.end ?? frame.values!.length) - ran);
      });
      expect(frame.schedule!.changes).toBe(
        frame.values!.filter((x, i, a) => i !== 0 && a[i - 1] !== x).length,
      );
    }
  }
});

it("sanal bellek, ağ kaybı, Make ve derleme", () => {
  const belady = " 1 2 3 4 1 2 5 1 2 3 4 5";
  expect(experiment("paging", "3" + belady).at(-1)!.body).toMatch(/9$/);
  expect(experiment("paging", "4" + belady).at(-1)!.body).toMatch(/10$/);
  const packets = experiment("network", "12 5 2");
  expect(packets[2].packet).toEqual({
    total: 12,
    ack: 5,
    length: 5,
    lost: true,
  });
  expect(packets[3].packet?.ack).toBe(5);
  expect(packets.at(-1)?.packet?.ack).toBe(12);
  expect(experiment("make", "").at(-1)!.make?.changed).toHaveLength(0);
  expect(experiment("make", "math.c").at(-1)!.make?.changed).toEqual([
    "math.c",
    "math.o",
    "program",
  ]);
  const tree = experiment("compiler", "print(2+3*4)");
  expect(tree[1].syntax).toEqual(["print (+ 2 (* 3 4))"]);
  expect(tree.at(-1)!.body.trim()).toBe("14");
  expect(diagram("compiler", tree, 1)).toContain("<code>+</code><ul>");
  const mixed = experiment(
    "compiler",
    "let a = 1\nlet b = 2\nprint(a + b * 2)",
  );
  expect(diagram("compiler", mixed, 1)).toContain("<code>*</code><ul>");
  for (const [kind, source] of [
    ["network", "4 4 2"],
    ["pointer", "1 4 2"],
    ["scheduler", "2 5"],
    ["cobol", "1,234 2"],
    ["sort", ""],
  ]) {
    expect(() => experiment(kind, source)).toThrow();
  }
});

it("dal birleşimi, hızlı ilerleme ve güvenli etiketler", () => {
  const git =
    "commit kök\nbranch yan\nswitch yan\ncommit <style>\nswitch main\n";
  const ff = experiment("git", git + "merge yan");
  expect(ff.at(-1)!.git).toHaveLength(2);
  expect(ff.at(-1)!.values).toEqual(["* main → C2", "yan → C2"]);
  const merge = experiment("git", git + "commit yeni\nmerge yan");
  expect(merge.at(-1)!.git!.at(-1)?.parents).toEqual(["C3", "C2"]);
  expect(diagram("git", merge, 6)).not.toContain("<style>");
});
it("fork, exec, wait ve exit süreç ilişkisini korur", () => {
  let s = processStep(initialProcesses(), 1, "fork");
  s = processStep(s, 2, "exec");
  expect(s.rows[1]).toMatchObject({ id: 2, program: "listele", parent: 1 });
  s = processStep(s, 1, "wait");
  expect(s.rows[0].status).toBe("bekliyor");
  s = processStep(s, 2, "exit");
  expect(s.rows).toEqual(initialProcesses().rows);
  s = processStep(s, 1, "fork");
  s = processStep(s, 3, "exit");
  expect(s.rows[1].status).toBe("bitti");
  expect(processStep(s, 1, "wait").rows).toEqual(initialProcesses().rows);
});
it("çağrıdan dönüş öbeği serbest bırakmaz", () => {
  let m = memoryStep(emptyMemory(), "call", 0);
  m = memoryStep(m, "malloc", 12);
  m = memoryStep(m, "ret", 0);
  expect(m.heap).toEqual([{ at: 0, size: 12, scope: "f1" }]);
  expect(memoryStep(m, "malloc", 5).note).toContain("NULL");
  expect(memoryStep(m, "0", 0).heap).toHaveLength(0);
});
it("röleler ve onluk 99 + 1 için elde zinciri", () => {
  expect(relay("AND", 1, 0)).toContain("sönük");
  expect(relay("OR", 0, 1)).toContain("yanıyor");
  expect(carries(99, 1).match(/class="lit"/g)).toHaveLength(2);
});
