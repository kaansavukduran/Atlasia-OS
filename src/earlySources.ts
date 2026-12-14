// Lesson IDs remain independent of reading order.
const references: [number[], string, string][] = [
  [
    [2, 3, 27],
    "Alan Turing · Hesaplanabilir sayılar (1936, PDF)",
    "https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf",
  ],
  [
    [13, 16],
    "Claude Shannon · Röle ve anahtarlama devreleri (MIT, 1937)",
    "https://dspace.mit.edu/handle/1721.1/11173",
  ],
  [
    [1, 64],
    "IETF · ASCII kod tablosu (RFC 20)",
    "https://www.rfc-editor.org/rfc/rfc20",
  ],
  [
    [17, 18, 19],
    "Nand2Tetris · Boole mantığıyla devre kurma",
    "https://www.nand2tetris.org/project01",
  ],
  [
    [8, 11, 20, 21, 22, 23, 36, 39, 42],
    "Nand2Tetris · İkili aritmetik ve ALU",
    "https://www.nand2tetris.org/project02",
  ],
  [
    [15, 25, 26, 28, 30, 32, 33, 34],
    "Nand2Tetris · Sıralı mantık ve bellek",
    "https://www.nand2tetris.org/project03",
  ],
  [
    [49, 50, 52, 53, 54, 55, 56, 57, 58, 59, 65, 67, 71],
    "Nand2Tetris · Makine dili ve bellek eşlemeli aygıtlar",
    "https://www.nand2tetris.org/project04",
  ],
  [
    [37, 38, 40, 41, 43],
    "Nand2Tetris · İşlemci ve bilgisayar mimarisi",
    "https://www.nand2tetris.org/project05",
  ],
  [
    [51, 68, 69],
    "Nand2Tetris · Sembolik adlardan makine koduna",
    "https://www.nand2tetris.org/project06",
  ],
  [
    [14],
    "Computer History Museum · Nokta temaslı transistör",
    "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/",
  ],
  [
    [44],
    "Manchester Üniversitesi · Baby’nin donanım özellikleri",
    "https://curation.cs.manchester.ac.uk/computer50/www.computer50.org/mark1/new.baby.html",
  ],
  [
    [48, 70],
    "Cambridge Üniversitesi · EDSAC arşivi",
    "https://www.cl.cam.ac.uk/events/EDSAC99/",
  ],
  [
    [84],
    "IBM arşivi · FORTRAN ve John Backus",
    "https://www.ibm.com/history/fortran",
  ],
  [
    [76, 153, 154],
    "John McCarthy · Simgesel ifadeler ve Lisp (1960)",
    "https://www-formal.stanford.edu/jmc/recursive.html",
  ],
  [
    [89, 206],
    "ALGOL 60 · Gözden geçirilmiş dil raporu (PDF)",
    "https://www.softwarepreservation.org/projects/ALGOL/report/Algol60_revised_report_CACM.pdf",
  ],
  [
    [196, 197, 198, 199],
    "Crafting Interpreters · Karakterlerden belirteçlere",
    "https://craftinginterpreters.com/scanning.html",
  ],
  [
    [200, 201, 202],
    "Crafting Interpreters · İfadeleri ayrıştırma",
    "https://craftinginterpreters.com/parsing-expressions.html",
  ],
  [
    [205],
    "Crafting Interpreters · Deyimler ve değişkenler",
    "https://craftinginterpreters.com/statements-and-state.html",
  ],
  [
    [203],
    "Crafting Interpreters · Denetim akışı",
    "https://craftinginterpreters.com/control-flow.html",
  ],
  [
    [77],
    "Princeton · Kuyruklar ve yığınlar",
    "https://algs4.cs.princeton.edu/13stacks/",
  ],
  [
    [159],
    "Princeton · İkili arama ağaçları",
    "https://algs4.cs.princeton.edu/32bst/",
  ],
  [
    [164, 165, 166],
    "Princeton · Graflarda genişlik ve derinlik öncelikli gezinme",
    "https://algs4.cs.princeton.edu/41graph/",
  ],
  [
    [88],
    "Computer History Museum · Grace Hopper ve A-0",
    "https://www.computerhistory.org/timeline/1952/",
  ],
  [
    [87, 188, 192, 193, 194, 195],
    "GnuCOBOL · PICTURE alanları ve sayısal veriler",
    "https://gnucobol.sourceforge.io/HTML/gnucobpg.html",
  ],
  [
    [85, 190],
    "Glenn Fiedler · Zaman adımları ve Euler yöntemleri",
    "https://gafferongames.com/post/integration_basics/",
  ],
  [
    [189],
    "Python belgeleri · İkili kesirlerde gösterim hataları",
    "https://docs.python.org/3/tutorial/floatingpoint.html",
  ],
  [
    [160, 161, 162, 163],
    "Princeton · Özet tabloları ve çakışmalar",
    "https://algs4.cs.princeton.edu/34hash/",
  ],
  [
    [156, 157],
    "Princeton · Öncelik kuyrukları ve ikili öbek",
    "https://algs4.cs.princeton.edu/24pq/",
  ],
  [
    [45],
    "Computer History Museum · EDVAC raporu (1945)",
    "https://www.computerhistory.org/timeline/1945/",
  ],
  [
    [86],
    "IEEE Computer Society · Jean Sammet ve COBOL",
    "https://history.computer.org/pioneers/sammet.html",
  ],
  [
    [204],
    "Crafting Interpreters · Ad çözümleme",
    "https://craftinginterpreters.com/resolving-and-binding.html",
  ],
  [
    [46],
    "Cornell CS 3410 · Önbellek ve yerellik",
    "https://www.cs.cornell.edu/courses/cs3410/2024fa/notes/caches.html",
  ],
  [
    [184, 185, 187],
    "NASA · Yerçekimi ve mekanik",
    "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-1/",
  ],
  [
    [186, 191],
    "NASA · Yörünge türleri",
    "https://science.nasa.gov/learn/basics-of-space-flight/chapter4-1/",
  ],
  [
    [0, 4, 5, 6, 7, 9, 10, 29, 35, 151, 207],
    "Cornell CS 3410 · Anahtarlar ve sayı gösterimi",
    "https://www.cs.cornell.edu/courses/cs3410/2024fa/notes/numbers.html",
  ],
  [
    [12, 148, 149, 150],
    "Cornell CS 3410 · Mantık kapıları ve bit işlemleri",
    "https://www.cs.cornell.edu/courses/cs3410/2024fa/notes/logic.html",
  ],
  [
    [79],
    "Princeton · Algoritma maliyeti",
    "https://algs4.cs.princeton.edu/14analysis/",
  ],
  [
    [62, 63, 66],
    "Nand2Tetris · Çağrı ve geri dönüş düzeni",
    "https://www.nand2tetris.org/project08",
  ],
  [
    [31, 60],
    "Nand2Tetris · Sanal makinede yığın işlemleri",
    "https://www.nand2tetris.org/project07",
  ],
  [
    [152],
    "Nand2Tetris · Belleğe erişim ve kod üretimi",
    "https://www.nand2tetris.org/project11",
  ],
  [
    [78],
    "NIST · Kabarcık sıralaması",
    "https://xlinux.nist.gov/dads/HTML/bubblesort.html",
  ],
  [
    [158],
    "NIST · İkili arama",
    "https://xlinux.nist.gov/dads/HTML/binarySearch.html",
  ],
  [
    [155],
    "NIST · Halka kuyruk",
    "https://xlinux.nist.gov/dads/HTML/circularQueue.html",
  ],
  [
    [24],
    "Computer History Museum · Zuse’nin Z3’ü (1941)",
    "https://www.computerhistory.org/timeline/1941/",
  ],
  [
    [61],
    "Computer History Museum · EDSAC ve hazır yordamlar (1949)",
    "https://www.computerhistory.org/timeline/1949/",
  ],
];
export const earlySources: Record<number, [string, string]> = {};
for (const [ids, title, url] of references) {
  for (const id of ids) earlySources[id] = [title, url];
}
