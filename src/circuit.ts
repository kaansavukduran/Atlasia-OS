import { seq } from "./common";
// Pairs refer to A=0, B=1, carry-in=2 and earlier NAND outputs starting at 3.
export const adder = [0, 1, 0, 3, 1, 3, 4, 5, 6, 2, 6, 7, 2, 7, 8, 9, 3, 7];
export const validCircuit = (arr: number[]) =>
  arr.length % 2 === 0 &&
  arr.length <= 36 &&
  arr.every(
    (x, i) => Number.isInteger(x) && x >= 0 && x < 3 + Math.floor(i / 2),
  );
export function signals(arr: number[], a: number, b: number, cin: number) {
  if (!validCircuit(arr))
    throw Error("Yalnızca önceki kapılara bağlanabilirsin.");
  const data = [a, b, cin];
  for (let j = 0; j < arr.length; j += 2)
    data.push(1 - (data[arr[j]] & data[arr[j + 1]]));
  return data;
}
export function circuit(arr: number[], a: number, b: number, cin: number) {
  const values = signals(arr, a, b, cin);
  const label = (i: number) => ["A", "B", "C"][i] ?? "K" + (i - 2);
  const select = (j: number) =>
    `<select aria-label="K${1 + Math.floor(j / 2)} giriş ${1 + (j % 2)}" data-wire="${j}">${seq(
      3 + Math.floor(j / 2),
    )
      .map(
        (i) =>
          `<option value="${i}" ${arr[j] === i ? "selected" : ""}>${label(i)} · ${values[i]}</option>`,
      )
      .join("")}</select>`;
  return `<h2>NAND devre editörü</h2><p>A ve B toplanacak bitler, C sağdan gelen elde. Bağlantıları seçerek her kapının çıkışını değiştir.</p>
 <div class="choices">${[a, b, cin].map((x, i) => `<button data-a="cell:${i}" aria-pressed="${!!x}">${label(i)} · ${x}</button>`).join("")}</div>
 ${seq(arr.length / 2)
   .map(
     (i) =>
       `<div class="connections">${select(2 * i)} ${select(2 * i + 1)} → NAND → <b class="${values[i + 3] ? "lit" : ""}">K${i + 1} = ${values[i + 3]}</b></div>`,
   )
   .join("")}
 <div class="choices"><button data-a="wire:add" ${arr.length >= 36 ? "disabled" : ""}>Kapı ekle</button><button data-a="wire:remove" ${arr.length === 0 ? "disabled" : ""}>Son kapıyı kaldır</button><button data-a="wire:adder">Tam toplayıcıyı kur</button></div>
 <p>Tam toplayıcı örneğinde K4 ilk iki girişin XOR sonucudur. K8 toplamı, K9 yeni eldeyi taşır. K1 ile K7’yi tersleyen son kapıyı incele.</p>`;
}
