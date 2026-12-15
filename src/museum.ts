import { byDate } from "./dates";
import { historyMachines } from "./historyMachines";
import { chronology } from "./chronology";
import { q, esc, icon } from "./common";
import { route, lessons } from "./lessons";

export const machines = [
  {
    name: "Z3",
    year: "1941",
    team: "Konrad Zuse · Berlin",
    lab: 45,
    spec: "Rölelerle ikili kayan nokta hesabı. Her sayı için 22 bit, veri belleğinde 64 sözcük.",
    io: "Delikli filmdeki komutlar sırayla okunuyordu. Sayı girişinde klavye, sonuç için lambalı gösterge kullanıldı.",
    trade:
      "Tekrarlı mühendislik hesaplarını otomatikleştirdi. Rölelerin mekanik hareketi işlem hızını kısıtlıyordu. Komutların ayrı filmde olmasıyla saklı programı karşılaştır.",
    url: "https://www.computerhistory.org/timeline/1941/",
  },
  {
    name: "EDVAC raporu",
    year: "1945",
    team: "John von Neumann · Moore School ekibinin çalışmalarını aktaran taslak",
    lab: 45,
    spec: "Bir tasarım belgesi. İkili aritmetik, merkezi denetim, bellek, giriş ve çıkış ayrı işlevler olarak ele alınıyor.",
    io: "Dış ortamdan okunan komutların da sayılar gibi içeride saklanması, programı değiştirmek için yeni bağlantılar kurma gereğini azaltır.",
    trade:
      "Bu tarih bir raporun dolaşıma girdiği yıldır. Sonradan yapılan makine ile rapordaki önerilerin özelliklerini birbirine karıştırmamak gerekir.",
    url: "https://web.mit.edu/STS.035/www/PDFs/edvac.pdf",
  },
  {
    name: "ENIAC",
    year: "1946",
    team: "J. Presper Eckert, John Mauchly ve Penn ekibi",
    lab: 44,
    spec: "Elektron tüpleriyle onluk hesap. Her biri on basamak ve işaret tutan 20 biriktirici. Bunlar çalışma yazmaçlarıydı.",
    io: "Program ekibi kablolar ve anahtarlarla işlem sırasını kuruyordu. Delikli kart aygıtları veri giriş ve çıkışını sağlıyordu.",
    trade:
      "Elektronik toplama hızlanmıştı ama yeni bir hesabı hazırlamak zaman alıyordu. Başlangıçtaki programlama düzeni ile daha sonraki saklı program uyarlamasını ayrı düşün.",
    url: "https://www.seas.upenn.edu/about/history-heritage/eniac/",
  },
  {
    name: "Manchester Baby",
    year: "1948",
    team: "Frederic Williams, Tom Kilburn ve Geoff Tootill",
    lab: 44,
    spec: "Seri ikili aritmetik ve ikinin tümleyeni. Williams–Kilburn tüpünde 32 adet 32 bitlik sözcük. Ana depo 1.024 bit.",
    io: "Program klavyeden bit bit giriliyor, sonuç ekrandaki noktalar ve çizgilerden okunuyordu. Başlangıçta çıkarma, atlama ve durdurma gibi az sayıda komut vardı.",
    trade:
      "Belleğin uzun bir program boyunca yenilenebildiğini gösterdi. Komutlar verilerle aynı sınırlı alanı paylaşıyordu. Bu deneyden sonra Manchester Mark 1 geliştirildi.",
    url: "https://curation.cs.manchester.ac.uk/computer50/www.computer50.org/mark1/new.baby.html",
  },
  {
    name: "EDSAC",
    year: "1949",
    team: "Maurice Wilkes ve Cambridge ekibi · İlk yükleme komutlarını David Wheeler yazdı.",
    lab: 70,
    spec: "Cıvalı gecikme hatları ve seri ikili aritmetik. Martin Richards’ın belgelediği tam düzende 512 adet 35 bitlik sözcük var. Bir uzun sözcük bir ayırıcı bitle iki 17 bitlik kısa konuma ayrılabiliyordu.",
    io: "Başlangıç yordamı simgesel komutları beş kanallı kâğıt şeritten okuyordu. Çıktı teleks yazıcısına gidiyordu.",
    trade:
      "Araştırmacılar aynı hesap yordamlarını yeniden kullanabildi. Gecikme hattında bir sözcüğü okumak için ilgili darbelerin alıcıya gelmesini beklemek gerekiyordu.",
    url: "https://www.cl.cam.ac.uk/~mr10/edsacposter.pdf",
  },
  ...historyMachines,
].sort((a, b) => byDate(a.year, b.year));
export function usage(count: number, width: number) {
  const babyWords = count * Math.ceil(width / 32),
    bytes = count * Math.ceil(width / 8);
  return { babyWords, bytes, spare: 32 - babyWords, atlasSpare: 65536 - bytes };
}
export function museum() {
  return `<p>İki makinede aynı sayıları sakla. Burada yalnızca yer ihtiyacını hesaplıyoruz. Tarihsel donanımı birebir çalıştırmıyoruz.</p>
 <div class="budget">
 <h3>Baby ve Atlas-8</h3>
 <label>Kaç sayı saklayalım? <output id="recordNum" for="recordCount"></output><input id="recordCount" type="range" value="32" min="1" max="64"></label>
 <label>Sayı başına bit <select id="precision"><option>8</option><option>16</option><option selected>32</option></select></label>
 <div id="capacity" aria-live="polite"></div>
 <p>Her sayı yeni bir konumda başlıyor. Baby’de bir sözcük 32 bit. Atlas-8’de bir adres 8 bitlik bir bayt seçiyor. 32 bitlik değer dört komşu adres kullanıyor.</p>
 <p>Programın kapladığı alanı ve ayrılmış adresleri hesaba katmadık. Atlas-8’de son adres ekrana ayrılmıştır. Bir sözcüğe dört küçük sayı paketlemek Baby’de yer kazandırabilir. Bu kez sayıları ayırmak için ek işlem gerekir.</p></div>
 <h3>Tarihsel makineler ve tasarımlar</h3>${machines.map((m) => `<details><summary>${m.year} · ${m.name}</summary><p><strong>${esc(m.team)}</strong></p><p>${m.spec}</p><p>${m.io}</p><p>${m.trade}</p><a class="row" href="${route(m.lab)}">${esc(lessons[m.lab].title)} ${icon("ArrowRight")}</a><a class="row" target="_blank" rel="noopener" href="${m.url}">Kaynak belge ${icon("ExternalLink")}</a></details>`).join("")}
 <h3>Diğer tasarımları dene</h3>${chronology
   .filter((i) => i >= 360)
   .map(
     (i) =>
       `<a class="row" href="${route(i)}">${esc(lessons[i].title)}${icon("ArrowRight")}</a>`,
   )
   .join("")}`;
}
export function wireMuseum() {
  const field = q("#recordCount") as HTMLInputElement,
    precision = q("#precision") as HTMLSelectElement;
  const update = () => {
    const n = +field.value,
      bits = +precision.value;
    q("#recordNum").textContent = String(n);
    const { babyWords, bytes, spare, atlasSpare } = usage(n, bits);
    q("#capacity").innerHTML = `<h3>Baby · ${babyWords} / 32 sözcük</h3>
   <div class="word-grid" aria-hidden="true">${Array.from({ length: 32 }, (_, i) => `<i class="${i < n ? "filled" : ""}"></i>`).join("")}</div>
   <p>${spare < 0 ? `${-spare} sayı sığmadı.` : spare === 0 ? "Bellek doldu." : `${spare} boş sözcük kaldı.`} ${n} × 32 bit = ${babyWords * 4} baytlık yer gerekir.</p>
   <h3>Atlas-8 · ${bytes} / 65.536 bayt</h3><p>${n} × ${bits / 8} bayt = ${bytes} bayt. Adres alanında ${atlasSpare.toLocaleString("tr-TR")} bayt kaldı.</p>`;
  };
  field.oninput = precision.onchange = update;
  update();
}
