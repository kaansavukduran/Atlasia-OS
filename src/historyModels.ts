// A frame describes what can be observed after one operation. Replaying the
// same inputs also reconstructs any prior step, without storing a DOM snapshot.
export type Observation = [name: string, value: number | string];
export type Frame = {
  change: string;
  why: string;
  values: Observation[];
  wheels?: number;
  pixels?: number[];
  columns?: number;
  timeline?: string[];
};
type Field = {
  name: string;
  min: number;
  max: number;
  choices?: string[];
};
type Model = {
  name: string;
  fields: Field[];
  grid?: { columns: string[]; label: string; row: string };
  frames: (input: number[]) => Frame[];
};
const field = (name: string, max: number, min = 0): Field => ({
  name,
  min,
  max,
});
const choice = (name: string, ...choices: string[]): Field => ({
  name,
  choices,
  min: 0,
  max: choices.length - 1,
});
const shot = (
  change: string,
  why: string,
  ...values: Observation[]
): Frame => ({ change, why, values });
const bitString = (n: number, width = 8) => n.toString(2).padStart(width, "0");
const byte = (n: number) => n.toString(16).toUpperCase().padStart(2, "0");
const grid = (label: string, row: string, ...columns: string[]) => ({
  label,
  row,
  columns,
});
const labels = ["Birler", "Onlar", "Yüzler"];
export const models: Record<string, Model> = {
  pascaline: {
    name: "Pascaline · Mekanik toplayıcı",
    fields: [field("Başlangıç", 999), field("Eklenecek sayı", 999)],
    frames([start, add]) {
      const result: Frame[] = [
        {
          ...shot(
            "Çarklar ayarlandı",
            "Sağdaki çark birleri gösterir. Önce bu çarkı çevir. 9’dan 0’a geçerken soldaki çark bir diş ilerleyecek.",
            ["Gösterge", start],
            ["Sırada", "Birler"],
          ),
          wheels: start,
        },
      ];
      let carry = 0,
        value = start,
        unit = 1;
      for (let k = 0; k < 3; k++, unit *= 10) {
        const a = Math.floor(value / unit) % 10,
          b = Math.floor(add / unit) % 10;
        const sum = a + b + carry;
        const action =
          labels[k] +
          " · " +
          a +
          " + " +
          b +
          (carry ? " + 1 (elde)" : "") +
          " = " +
          sum;
        value += ((sum % 10) - a) * unit;
        carry = +(sum >= 10);
        const explanation = carry
          ? "On diş tam bir tur eder. " +
            sum +
            " içinden 10’u ayırınca çarkta " +
            (sum % 10) +
            " kalır. " +
            (k === 2
              ? "Binler çarkı yok, bir binlik dışarı taştı."
              : "Bir " +
                (k === 0 ? "onluk" : "yüzlük") +
                " sola aktarılmayı bekliyor.")
          : "Toplam 10’dan küçük. Çark " +
            sum +
            " konumunda kalır ve sola elde göndermez.";
        const done = k === 2 || (!carry && add < unit * 10);
        result.push({
          ...shot(
            action,
            explanation +
              (done
                ? " İşlem bitti. " +
                  start +
                  " + " +
                  add +
                  " = " +
                  (start + add) +
                  "."
                : ""),
            ["Gösterge", value],
            ["Elde", carry],
            ["Sırada", done ? "Bitti" : labels[k + 1]],
          ),
          wheels: value,
        });
        if (done) break;
      }
      return result;
    },
  },
  cylinder: {
    name: "Kademeli silindir",
    fields: [
      field("Tur başına eklenen", 99, 1),
      field("Kolun tur sayısı", 9, 1),
    ],
    frames: ([a, b]) =>
      Array.from({ length: b + 1 }, (_, n) => ({
        ...shot(
          n
            ? n + ". tur · " + (n - 1) * a + " + " + a + " = " + n * a
            : "Kol başlangıçta",
          n
            ? "Silindir aynı ayarı yeniden kullandı. " +
                (n === b
                  ? "Bütün turlar bitti."
                  : "Kalan " + (b - n) + " tur da " + a + " ekleyecek.")
            : "Her tam turda basamakların önüne çıkan diş sayısı eklenecek miktarı belirler.",
          ["Tur", n + " / " + b],
          ["Birikim", n * a],
        ),
        wheels: n * a,
      })),
  },
  binaryWheel: {
    name: "İkili basamaklar",
    fields: [field("Onluk sayı", 255)],
    frames([n]) {
      let left = n,
        value = 0;
      const rows = [
        shot(
          "Sağdan başla",
          "Sayı tekse bir tane artacak. Bu artan, sağdaki ilk basamaktır.",
          ["Bölünecek", n],
          ["Bitler", "········"],
        ),
      ];
      for (let i = 0; i < 8; i++) {
        const digit = left % 2,
          quotient = Math.floor(left / 2);
        value += digit * 2 ** i;
        rows.push(
          shot(
            left + " = 2 × " + quotient + " + " + digit,
            (digit
              ? "Kalan 1, " + 2 ** i + " ağırlığı toplama katılır."
              : "Kalan 0, " + 2 ** i + " ağırlığı kullanılmaz.") +
              (i === 7
                ? " Sekiz basamağı da buldun."
                : " Şimdi bölüm olan " + quotient + " ile devam et."),
            ["Bölüm", quotient],
            ["Bitler", "·".repeat(7 - i) + bitString(value, i + 1)],
            ["Karşılık", value],
          ),
        );
        left = quotient;
      }
      return rows;
    },
  },
  weave: {
    name: "Delikli kart · Dokuma",
    fields: [],
    grid: grid("Delikli kartlar", "Kart", "1", "2", "3", "4", "5", "6"),
    frames: (rows) =>
      Array.from({ length: rows.length + 1 }, (_, i) => ({
        ...shot(
          i ? i + ". kart dokundu" : "Tezgâh hazır",
          i
            ? "Delikli konumlarda dikey iplik üste çıktı. Diğer konumlarda yatay iplik görünüyor."
            : "Bir kareye dokunarak delik aç ya da kapat. Her adımda bir sıra dokunur.",
          ["Okunan kart", i + " / " + rows.length],
          ["Desen", i ? bitString(rows[i - 1], 6) : "······"],
        ),
        pixels: rows.slice(0, i),
        columns: 6,
      })),
  },
  difference: {
    name: "Fark tablosu",
    fields: [
      field("İlk değer", 20),
      field("İlk artış", 10),
      field("İkinci fark", 8),
    ],
    frames: ([y, d, dd]) =>
      Array.from({ length: 6 }, (_, i) => {
        const z = y + i * d + ((i * (i - 1)) / 2) * dd;
        return shot(
          i
            ? "Değer " +
                (z - d - (i - 1) * dd) +
                " + " +
                (d + (i - 1) * dd) +
                " = " +
                z
            : "İlk satır",
          i
            ? "Önce eski artışı değere ekledik. Sonra artışa " +
                dd +
                " ekledik. Böylece bir sonraki satır hazır."
            : "Değer tablonun çıktısı, artış ise iki çıktı arasındaki fark. İkinci fark, artışın nasıl değişeceğini belirler.",
          ["Satır", i],
          ["Değer", z],
          ["Sonraki artış", d + i * dd],
          ["İkinci fark", dd],
        );
      }),
  },
  mill: {
    name: "Depo ve işlem birimi",
    fields: [
      field("A hücresi", 50),
      field("B hücresi", 50),
      choice("İşlem kartı", "Topla", "Çarp"),
    ],
    frames: ([a, b, op]) => {
      const c = op ? a * b : a + b;
      const memory = (
        work: string | number,
        out: string | number,
      ): Observation[] => [
        ["A", a],
        ["B", b],
        ["Değirmen", work],
        ["C", out],
      ];
      return [
        shot(
          "Giriş kartları",
          "Deponun iki hücresine sayı koyduk. Üçüncü hücre sonucu bekliyor.",
          ...memory("boş", "boş"),
        ),
        shot(
          "Değerleri oku",
          "Değişken kartları işlem için hangi sütunların kullanılacağını belirler.",
          ...memory(a + ", " + b, "boş"),
        ),
        shot(
          a + (op ? " × " : " + ") + b + " = " + c,
          "İşlem kartı yalnızca değirmenin ne yapacağını belirledi. Sonuç henüz depoya gitmedi.",
          ...memory(c, "boş"),
        ),
        shot(
          "C hücresine yaz",
          "Sonuç ayrı bir yerde durduğu için girişleri değiştirmeden bir sonraki hesapta kullanabiliriz.",
          ...memory("boş", c),
        ),
      ];
    },
  },
  loopCards: {
    name: "Döngü kartları",
    fields: [field("Son terim", 12, 1), field("Başlangıç toplamı", 100)],
    frames: ([end, start]) =>
      Array.from({ length: end + 1 }, (_, i) => {
        const sum = start + (i * (i + 1)) / 2;
        return shot(
          i
            ? "Toplam " + (sum - i) + " + " + i + " = " + sum
            : "Sayaç sıfırlandı",
          i === end
            ? "Sayaç sınıra ulaştı. Toplama kartına geri dönmüyoruz."
            : "Sayaç " +
                end +
                " değerinden küçük. Aynı kart dizisi bu kez " +
                (i + 1) +
                " eklemek üzere tekrar okunacak.",
          ["Sayaç", i],
          ["Toplam", sum],
          ["Yol", i === end ? "Dur" : "Tekrarla"],
        );
      }),
  },
  booleanTable: {
    name: "Mantıksal seçim",
    fields: [
      choice("A · Yuvarlak", "Hayır", "Evet"),
      choice("B · Mavi", "Hayır", "Evet"),
      choice("İşlem", "VE", "VEYA", "DEĞİL A", "A VE (DEĞİL B)"),
    ],
    frames: ([a, b, op]) => {
      const o = [a & b, a | b, 1 - a, a & (1 - b)][op];
      const why = [
        "İki özelliğin birlikte bulunması gerekir.",
        "Özelliklerden biri yeter. İkisi birlikte olsa da tek nesne seçilir.",
        "A tersine çevrilir. B sonuca hiç katılmaz.",
        "Mavi nesneleri dışarıda bıraktık. Geriye yalnızca mavi olmayan yuvarlaklar girebilir.",
      ][op];
      return [
        shot(
          "Özellikleri oku",
          "Hayır için 0, evet için 1 yazıyoruz.",
          ["A", a],
          ["B", b],
        ),
        shot("İşlemi kur", why, [
          "İfade",
          [
            a + " VE " + b,
            a + " VEYA " + b,
            "DEĞİL " + a,
            a + " VE " + (1 - b),
          ][op],
        ]),
        shot(
          o ? "Nesne seçildi" : "Nesne dışarıda",
          why,
          ["A", a],
          ["B", b],
          ["Çıkış", o],
        ),
      ];
    },
  },
  tabulator: {
    name: "Delikli kart · Sayım",
    fields: [
      choice(
        "Sayılacak kayıtlar",
        "Hepsi",
        "Okuyanlar",
        "Çalışanlar",
        "Okuyan ve çalışanlar",
      ),
    ],
    grid: grid("Kayıt destesi", "Kayıt", "Okur", "Çalışır", "Köy", "Kent"),
    frames: ([mode, ...rows]) => {
      let count = 0,
        bad = 0;
      const frames = [
        shot(
          "Sayaçlar sıfırda",
          "Her satır bir kişi. İlk iki delik birer özellik. Son iki sütundan tam biri delik olmalı.",
          ["Sayılan", 0],
          ["Hatalı", 0],
        ),
      ];
      rows.forEach((row, i) => {
        const valid = (row & 3) === 1 || (row & 3) === 2;
        const match = [true, !!(row & 8), !!(row & 4), (row & 12) === 12][mode];
        if (!valid) bad++;
        else if (match) count++;
        frames.push(
          shot(
            i + 1 + ". kayıt · " + bitString(row, 4),
            !valid
              ? "Yerleşim yeri belirsiz. Köy ve Kent sütunlarından yalnızca birini delip tekrar dene."
              : match
                ? "Yerleşim geçerli ve süzgeç koşulu sağlandı. Sayaç bir arttı."
                : "Kart geçerli, fakat istenen özellikler bir arada yok. Sayaç değişmedi.",
            ["Okunan", i + 1],
            ["Sayılan", count],
            ["Hatalı", bad],
          ),
        );
      });
      return frames;
    },
  },
  executive: {
    name: "Öncelik ve zaman sınırı",
    fields: [
      field("Ekran işi (adım)", 6, 1),
      field("Hesap işi (adım)", 5, 1),
      choice("Sıralama", "Ekran önce", "Hesap önce"),
    ],
    frames([screen, calc, priority]) {
      const queue = Array(screen).fill("E");
      queue.splice(priority ? 0 : screen, 0, ...Array(calc).fill("H"));
      const end = priority ? calc : screen + calc;
      return Array.from({ length: queue.length + 1 }, (_, i) => {
        const timeline = queue.map((job, j) => (j < i ? job : "·"));
        const left = calc - timeline.filter((v) => v === "H").length;
        const why =
          i >= end
            ? "Hesap " +
              end +
              ". adımda bitti. " +
              (end <= 4
                ? "Dördüncü adım sınırını tuttuk."
                : "İzin verilen süreyi geçtik.")
            : i >= 4
              ? "Dördüncü adım bitti ama hesap hâlâ bekliyor."
              : "Öncelikli iş bitmeden diğer işe geçmiyoruz.";
        return {
          ...shot(
            i
              ? queue[i - 1] === "H"
                ? "Hesap ilerledi"
                : "Ekran ilerledi"
              : "İki iş hazır",
            why,
            ["Süre", i],
            ["Kalan hesap", left],
            ["Son adım", 4],
          ),
          timeline,
        };
      });
    },
  },
  digit4004: {
    name: "Dört bitte onluk hesap",
    fields: [field("Birinci rakam", 9), field("İkinci rakam", 9)],
    frames([a, b]) {
      const sum = a + b,
        carry = +(sum >= 16),
        raw = sum % 16,
        fix = carry || raw > 9;
      return [
        shot(
          "Rakamları yerleştir",
          "Her rakam dört ikili basamak tutar.",
          ["A", bitString(a, 4)],
          ["B", bitString(b, 4)],
        ),
        shot(
          "İkili toplama",
          "Dört bit yalnız 0–15 aralığını tutar. Sonraki bit eldeye gider.",
          ["Alt dört bit", bitString(raw, 4)],
          ["Elde", carry],
        ),
        shot(
          "Onluk düzeltme",
          fix
            ? "İkili elde var veya sonuç 9’u aştı. 6 ekleyip dört biti tutuyoruz. Onluk elde 1."
            : "Geçerli bir rakam elde ettik. Düzeltmeye gerek yok.",
          ["Onlar", +fix],
          ["Birler", bitString((raw + (fix ? 6 : 0)) % 16, 4)],
          ["Toplam", sum],
        ),
      ];
    },
  },
  bitmap: {
    name: "Ekran belleği",
    fields: [],
    grid: grid("Nokta düzeni", "Satır", "1", "2", "3", "4", "5", "6"),
    frames: (rows) =>
      Array.from({ length: rows.length + 1 }, (_, i) => {
        const pixels = rows.map((v, j) => (j < i ? v : 0));
        return {
          ...shot(
            i ? i + ". satırı göster" : "Çizime hazırlan",
            i
              ? "Bir satırın altı bitini soldan sağa okuduk. Turuncu kare 1, açık renkli kare 0."
              : "Her konum ekranda tek noktayı belirler. İşaretleri açıp kapatabilirsin.",
            ["Satır", i],
            ["Bellekten", i ? bitString(rows[i - 1], 6) : "······"],
            ["Okunan bit", i * 6],
          ),
          pixels,
          columns: 6,
        };
      }),
  },
  wide8080: {
    name: "İki baytlık toplama",
    fields: [
      field("A sayısı", 65535),
      field("B sayısı", 65535),
      choice("Üst bayt komutu", "ADC · elde ile", "ADD · eldesiz"),
    ],
    frames([a, b, ignore]) {
      const low = (a & 255) + (b & 255),
        carry = low >> 8;
      const high = (a >> 8) + (b >> 8) + (ignore ? 0 : carry);
      return [
        shot(
          "Baytlara ayır",
          "Her iki onaltılık rakam bir bayt. Soldaki çift 256’lık paketleri sayar.",
          ["A", byte(a >> 8) + " " + byte(a & 255)],
          ["B", byte(b >> 8) + " " + byte(b & 255)],
        ),
        shot(
          "ADD · alt bayt",
          (a & 255) +
            " + " +
            (b & 255) +
            " = " +
            low +
            ". Alt sekiz bit kalır.",
          ["Alt", byte(low & 255)],
          ["Elde", carry],
        ),
        shot(
          (ignore ? "ADD" : "ADC") + " · üst bayt",
          ignore && carry
            ? "Alt baytın eldesini unuttuk. Bir 256’lık paket kayıp."
            : "Üst bayt 256’lık paketleri toplar. Son elde 1 ise tam sonuç 16 bite sığmıyor.",
          ["Üst", byte(high & 255)],
          ["Elde", high >> 8],
          ["16 bit sonuç", (high & 255) * 256 + (low & 255)],
        ),
      ];
    },
  },
  bdos: {
    name: "CP/M konsol çağrısı",
    fields: [
      field("Harf kodu", 90, 65),
      choice("Konsol bağlantısı", "Ekran", "Seri uçbirim"),
    ],
    frames([code, serial]) {
      const device = serial ? "Seri uçbirim" : "Ekran";
      return [
        shot(
          "Yazmaçları ayarla",
          "C yapılacak işi, E ise gösterilecek karakteri taşır.",
          ["C", 2],
          ["E", code],
        ),
        shot(
          "CALL 0005h",
          "CP/M girişini çağırdık. BDOS, 2 numaralı konsola yazma işini seçti.",
          ["İşlev", "C_WRITE"],
          ["Kod", code],
        ),
        shot(
          "BIOS çıkışı",
          "Donanıma özgü katman baytı seçili konsola gönderdi. Uygulamanın verdiği kod aynı kaldı.",
          ["Hedef", device],
          ["Harf", String.fromCharCode(code)],
        ),
      ];
    },
  },
  textpage: {
    name: "İmleç ve ekran sayfası",
    fields: [
      field("Başlangıç sütunu", 40, 1),
      choice("Yazı", "ATLAS", "OS", "APPLE"),
    ],
    frames([column, word]) {
      const text = ["ATLAS", "OS", "APPLE"][word];
      return Array.from({ length: text.length + 1 }, (_, i) => {
        const index = column - 1 + i;
        return shot(
          i ? text[i - 1] + " yazıldı" : "İmleci yerleştir",
          index === 40
            ? "Kırkıncı sütun doldu. İmleç alt satırın başına geçti."
            : "Yazılan her karakter imleci bir konum ilerletir. İmleç bir sonraki boş yeri gösterir.",
          ["Yazılan", text.slice(0, i) || "·"],
          ["İmleç satırı", Math.floor(index / 40) + 1],
          ["Sütun", (index % 40) + 1],
        );
      });
    },
  },
  bus86: {
    name: "Veri yolu ve hizalama",
    fields: [
      choice("İşlemci", "8086 · 16 bit", "8088 · 8 bit"),
      field("Başlangıç adresi", 254),
    ],
    frames([narrow, address]) {
      const split = narrow || address % 2;
      const first = shot(
        "16 bitlik okuma",
        "Adresler birer bayt gösterir. İki komşu baytı almak istiyoruz.",
        ["İlk adres", address],
        ["İkinci adres", address + 1],
      );
      return split
        ? [
            first,
            shot(
              "İlk baytı al",
              narrow
                ? "Veri yolu bir kerede bir bayt taşır."
                : "İlk adres tek. Baytlar farklı hizalı çiftlerde duruyor.",
              ["Adres", address],
              ["Alınan", 1],
            ),
            shot(
              "İkinci baytı al",
              "İki erişimden gelen baytlar bir sözcük oluşturdu.",
              ["Adres", address + 1],
              ["Alınan", 2],
              ["Aktarım", 2],
            ),
          ]
        : [
            first,
            shot(
              "Çifti birlikte al",
              "Çift başlangıç adresi ve 16 bitlik yol iki baytı birlikte okumaya izin verdi.",
              ["Alınan", 2],
              ["Aktarım", 1],
            ),
          ];
    },
  },
  dos: {
    name: "DOS · COM yerleşimi",
    fields: [
      field("Program (bayt)", 65536, 1),
      field("Yığın payı (bayt)", 4096, 2),
    ],
    frames([size, stack]) {
      const free = 65536 - 256 - size - stack;
      return [
        shot(
          "Tek bölüm ayır",
          "Modelde kod, veri ve yığın aynı 64 KiB içinde kalacak.",
          ["Kapasite", 65536],
        ),
        shot(
          "Program önekini koy",
          "İlk 256 bayt sisteme ait. Programın ilk komutu 0100h konumuna yerleşir.",
          ["Giriş", "0100h"],
          ["Kalan", 65280],
        ),
        shot(
          free < 0 ? "Yer yetmiyor" : "Plan uygun",
          free < 0
            ? "Daha küçük bir program veya daha küçük bir yığın payı dene."
            : "Yukarı doğru uzayan dosya ile aşağı doğru büyüyen yığın arasında kalan alanı hesapladık.",
          ["Yığın", stack],
          [free < 0 ? "Eksik bayt" : "Boş bayt", Math.abs(free)],
        ),
      ];
    },
  },
  sprite: {
    name: "Hareketli görüntü",
    fields: [field("Başlangıç X", 8), field("Yatay adım", 4, 1)],
    frames: ([start, speed]) =>
      Array.from({ length: 5 }, (_, i) => {
        const x = start + i * speed;
        const pixels = [0, 2, 7, 5, 0].map((v) => (v << 9) >>> x);
        return {
          ...shot(
            i ? "Konumu ilerlet" : "Şekli yükle",
            x >= 12
              ? "Şekil ekranın dışına çıktı. Görüntü verisi hâlâ aynı."
              : x > 9
                ? "Sağ kenarı geçen noktalar kırpıldı."
                : "Şeklin verisi değişmiyor. Yalnızca X konumunu değiştiriyoruz.",
            ["X", x],
            ["Şekil", "010 111 101"],
          ),
          pixels,
          columns: 12,
        };
      }),
  },
  blit: {
    name: "Maskeli blok aktarımı",
    fields: [
      field("Arka plan", 255),
      field("Ön plan", 255),
      field("Maske", 255),
    ],
    frames: ([bg, fg, mask]) => [
      shot(
        "Üç satırı oku",
        "Maskede 1 ön planı, 0 arka planı seçer.",
        ["Arka", bitString(bg)],
        ["Ön", bitString(fg)],
        ["Maske", bitString(mask)],
      ),
      shot(
        "Parçaları ayır",
        "Ön planı maskeyle, arka planı ters maskeyle VE işlemine aldık.",
        ["Arka", bitString(bg & ~mask)],
        ["Ön", bitString(fg & mask)],
      ),
      shot(
        "VEYA ile birleştir",
        "Seçilen parçalar farklı konumlarda duruyor. İkisini tek satırda topladık.",
        ["Sonuç", bitString((bg & ~mask) | (fg & mask))],
      ),
    ],
  },
  shiftArm: {
    name: "Kaydırmalı toplama",
    fields: [
      field("Taban adresi", 65535),
      field("Eleman indisi", 255),
      choice("Eleman genişliği", "1 bayt", "2 bayt", "4 bayt", "8 bayt"),
    ],
    frames: ([base, index, n]) => [
      shot(
        "İki yazmacı oku",
        "Dizi sıfırıncı elemandan başlar. İndis kaç eleman ilerleyeceğimizi söyler.",
        ["R1", base],
        ["R2", index],
      ),
      shot(
        "LSL #" + n,
        "İndisi " +
          n +
          " konum sola kaydırmak " +
          2 ** n +
          " ile çarpar. Bu değer bayt cinsinden uzaklıktır.",
        ["Uzaklık", index << n],
      ),
      shot(
        "ADD R0, R1, R2, LSL #" + n,
        "Taban ile uzaklığı topladık. Ayrı adımlarda izlediğin iki işlem bu biçimde tek komutta ifade edilebilir.",
        ["R0", base + (index << n)],
      ),
    ],
  },
  namespace: {
    name: "Plan 9 · Ad alanı",
    fields: [
      choice("A’nın bağı", "Yerel", "Uzak"),
      choice("B’nin bağı", "Yerel", "Uzak"),
    ],
    frames: ([a, b]) => {
      const read = (n: number) => (n ? "uzak.txt" : "yerel.txt");
      return [
        shot(
          "İki ayrı görünüm",
          "A ve B için bağımsız ad alanları kurduk. Her ikisi aynı yolu açacak.",
          ["Yol", "/ders/ad"],
        ),
        shot(
          "A yolu çözdü",
          "A kendi bağının gösterdiği dosya ağacından adı okudu.",
          ["A", read(a)],
        ),
        shot(
          "B yolu çözdü",
          a === b
            ? "Ayrı alanlar aynı ağacı seçti."
            : "Yol aynı, ama iki süreç farklı dosya ağaçlarını görüyor.",
          ["A", read(a)],
          ["B", read(b)],
        ),
      ];
    },
  },
  nt: {
    name: "Bellek koruması",
    fields: [
      choice("İstenen sayfa", "Kendi verim", "Çekirdek verisi"),
      choice("Erişim", "Doğrudan", "Sistem hizmeti"),
    ],
    frames: ([kernel, service]) => [
      shot("Uygulama okuma istiyor", "İstek kullanıcı kipinden geliyor.", [
        "Hedef",
        kernel ? "Çekirdek" : "Kullanıcı",
      ]),
      shot(
        service ? "İsteği doğrula" : "Sayfa iznini denetle",
        service
          ? "Örnek hizmet yalnızca çağıranın kendi verisini döndürür."
          : "İşlemcinin izin denetimi çağrının yapıldığı kipi dikkate alır.",
        ["Denetim", service ? "Hizmet" : "Donanım"],
      ),
      shot(
        kernel ? "Okuma engellendi" : "Okuma başarılı",
        kernel
          ? "Model uygulamaya ayrıcalıklı bellek vermiyor."
          : "Kendi sayfasına okuma izni var.",
        ["Sonuç", kernel ? (service ? "Erişim reddi" : "Erişim ihlali") : "42"],
      ),
    ],
  },
  zbuffer: {
    name: "Bir pikselde derinlik",
    fields: [
      field("A uzaklığı", 99, 1),
      field("B uzaklığı", 99, 1),
      choice("Çizim sırası", "A, sonra B", "B, sonra A"),
    ],
    frames([a, b, reverse]) {
      let z = 100,
        winner = "Boş";
      const frames = [
        shot(
          "Pikseli temizle",
          "Küçük uzaklık önde. Derinlik yalnız yeni değer daha küçükse güncellenir.",
          ["Derinlik", z],
        ),
      ];
      for (const i of reverse ? [1, 0] : [0, 1]) {
        const d = [a, b][i],
          label = ["A", "B"][i],
          replace = d < z;
        const why =
          d +
          (replace ? " < " : " ≥ ") +
          z +
          (replace
            ? " olduğundan piksel değişti."
            : " olduğundan önceki piksel kaldı.");
        if (replace) {
          z = d;
          winner = label;
        }
        frames.push(
          shot(label + " çizildi", why, ["Görünen", winner], ["Derinlik", z]),
        );
      }
      return frames;
    },
  },
  activity: {
    name: "Android ekran yaşam döngüsü",
    fields: [
      field("Seçilen satır", 99, 1),
      choice("Durum yönetimi", "Geçici alan", "Kaydet ve geri yükle"),
    ],
    frames: ([line, keep]) => [
      shot(
        "Ekran açık",
        "Okuyucu bir satır seçti. Seçim şu an ekran nesnesine ait.",
        ["Satır", line],
      ),
      shot(
        "Döndürme başladı",
        keep
          ? "Satır numarasının bir kopyasını sistemin saklayacağı küçük duruma yazdık."
          : "Eski ekran nesnesi kapanınca seçim de onunla birlikte kaybolacak.",
        ["Yedek", keep ? line : "Yok"],
      ),
      shot(
        "Yeni ekran oluşturuldu",
        keep
          ? "Kayıtlı seçim yeni ekranın açılışında okundu."
          : "Yeni nesne varsayılan ilk satırdan başladı.",
        ["Satır", keep ? line : 1],
      ),
    ],
  },
  unified: {
    name: "Paylaşılan görüntü belleği",
    fields: [
      field("Görüntü boyutu (MiB)", 512, 1),
      choice("Bellek düzeni", "Ayrı tamponlar", "Ortak tampon"),
    ],
    frames: ([size, shared]) => [
      shot("İşlemci görüntüyü oluşturdu", "Başlangıçta tek bir alan var.", [
        "Bellek (MiB)",
        size,
      ]),
      shot(
        "Grafik birimi devraldı",
        shared
          ? "Aynı alana erişim var. Yazma işinin bitmesini bekledik."
          : "İkinci alanı ayırıp görüntüyü grafik belleğine kopyaladık.",
        ["Bellek (MiB)", size * (shared ? 1 : 2)],
        ["Kopya (MiB)", shared ? 0 : size],
      ),
      shot(
        "İşlemci sonucu okudu",
        shared
          ? "Grafik birimi bitirince ortak sonuç okundu. İkinci bir kopya yok."
          : "Sonuç ilk alana geri kopyalandı. Her yönde bir görüntü taşındı.",
        ["En çok (MiB)", size * (shared ? 1 : 2)],
        ["Toplam kopya (MiB)", shared ? 0 : size * 2],
      ),
    ],
  },
};
