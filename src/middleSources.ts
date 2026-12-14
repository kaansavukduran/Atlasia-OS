// Stable lesson IDs, including the legacy lessons now taught alongside CTSS and UNIX.
const ostep = "https://pages.cs.wisc.edu/~remzi/OSTEP/";
const posix = "https://pubs.opengroup.org/onlinepubs/9799919799/functions/";
const minix = "https://www.tuhs.org/cgi-bin/utree.pl?file=Minix1.1/usr/src/";
const ritchie = "https://www.nokia.com/bell-labs/about/dennis-m-ritchie/";
const coherent = "https://www.nesssoftware.com/home/mwc/";
const reading: [number[], string, string][] = [
  [
    [168, 92, 93, 228, 229],
    "OSTEP · İşlemci zamanlaması (PDF)",
    ostep + "cpu-sched.pdf",
  ],
  [
    [169, 170],
    "Multics tarih arşivi · CTSS ve Project MAC",
    "https://multicians.org/history.html",
  ],
  [[224, 225], "OSTEP · Süreçler ve durumları (PDF)", ostep + "cpu-intro.pdf"],
  [
    [226, 232],
    "OSTEP · İş parçacıkları ve yarışlar (PDF)",
    ostep + "threads-intro.pdf",
  ],
  [[227], "OSTEP · Bağlam değiştirme (PDF)", ostep + "cpu-mechanisms.pdf"],
  [
    [230, 231],
    "OSTEP · Çok seviyeli zamanlama (PDF)",
    ostep + "cpu-sched-mlfq.pdf",
  ],
  [[233], "OSTEP · Kilitler (PDF)", ostep + "threads-locks.pdf"],
  [[234], "OSTEP · Semaforlar (PDF)", ostep + "threads-sema.pdf"],
  [[235], "OSTEP · Eşzamanlılık sorunları (PDF)", ostep + "threads-bugs.pdf"],
  [
    [94, 239],
    "OSTEP · Sayfa değiştirme politikaları (PDF)",
    ostep + "vm-beyondphys-policy.pdf",
  ],
  [
    [236, 237],
    "OSTEP · Sayfalama ve adres hesabı (PDF)",
    ostep + "vm-paging.pdf",
  ],
  [[238], "OSTEP · Adres çevirisi ve TLB (PDF)", ostep + "vm-tlbs.pdf"],
  [
    [47],
    "MIT 6.004 · İşlemci tasarımı ve boru hattı",
    "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
  ],
  [
    [120, 122],
    "Dennis Ritchie · BCPL, B ve C dillerinin gelişimi",
    ritchie + "chist.html",
  ],
  [
    [171, 80, 172, 81, 83],
    "Dennis Ritchie · UNIX, dosyalar ve borular",
    ritchie + "hist.html",
  ],
  [[173, 174], "POSIX · Dosya izinleri", posix + "chmod.html"],
  [
    [175, 95, 240, 241],
    "OSTEP · Dosya sistemlerinin iç yapısı (PDF)",
    ostep + "file-implementation.pdf",
  ],
  [[176], "POSIX · fork", posix + "fork.html"],
  [[177], "POSIX · exec ailesi", posix + "exec.html"],
  [[178], "POSIX · wait ve waitpid", posix + "wait.html"],
  [[179], "POSIX · Süreç sonlandırma", posix + "exit.html"],
  [
    [242, 243],
    "OSTEP · Kesinti sonrası tutarlılık ve günlükleme (PDF)",
    ostep + "file-journaling.pdf",
  ],
  [
    [296],
    "Edgar F. Codd · İlişkisel veri modeli, 1970",
    "https://research.ibm.com/publications/a-relational-model-of-data-for-large-shared-data-banks",
  ],
  [
    [297],
    "PostgreSQL · Kayıt seçme",
    "https://www.postgresql.org/docs/current/tutorial-select.html",
  ],
  [
    [298],
    "PostgreSQL · Birincil anahtarlar",
    "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS",
  ],
  [
    [299],
    "PostgreSQL · Tabloları birleştirme",
    "https://www.postgresql.org/docs/current/tutorial-join.html",
  ],
  [
    [
      72, 73, 74, 75, 121, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133,
      134, 135, 140, 141, 142, 143, 147,
    ],
    "ISO C çalışma grubu · C11 komite taslağı, bölümler 6 ve 7 (PDF)",
    "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf",
  ],
  [
    [136, 137, 138, 139],
    "Linux man-pages · malloc, calloc, realloc ve free",
    "https://man7.org/linux/man-pages/man3/malloc.3.html",
  ],
  [
    [82, 182],
    "POSIX wc · Satır ve sözcük sayma",
    "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/wc.html",
  ],
  [
    [180, 181, 183],
    "POSIX grep · Metin seçme ve desenler",
    "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/grep.html",
  ],
  [
    [90],
    "POSIX · Yacc ile dilbilgisinden çözümleyici üretme",
    "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/yacc.html",
  ],
  [
    [208],
    "Crafting Interpreters · İfadeleri değerlendirme",
    "https://craftinginterpreters.com/evaluating-expressions.html",
  ],
  [
    [209, 210, 211],
    "Crafting Interpreters · Atlama ve döngüler",
    "https://craftinginterpreters.com/jumping-back-and-forth.html",
  ],
  [
    [123, 212, 213, 214, 215],
    "GCC · Derleyici iyileştirmeleri",
    "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html",
  ],
  [
    [97, 167, 144, 145, 146, 248, 249, 250, 251],
    "POSIX make · Bir programın yeniden derlenmesi",
    "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/make.html",
  ],
  [[96], "Steve Ness · Mark Williams Company arşivi", coherent + "index.php"],
  [
    [244],
    "Andrew Tanenbaum · COHERENT ekibine ilişkin düzeltme",
    "https://www.cs.vu.nl/~ast/brown/followup/",
  ],
  [
    [245],
    "COHERENT kılavuzu · Katkıda bulunanlar ve 80386 (PDF)",
    coherent + "doc/coherent/manual/pdf/preface.pdf",
  ],
  [[246], "COHERENT · Komutlar ve sistem kaynakları", coherent + "source.php"],
  [
    [247],
    "COHERENT kılavuzu · MicroEMACS ve David G. Conroy (PDF)",
    coherent + "doc/coherent/manual/pdf/emacs.pdf",
  ],
  [
    [288],
    "4.2BSD · socket sistem çağrısı",
    "https://www.tuhs.org/cgi-bin/utree.pl?file=4.2BSD/usr/man/man2/socket.2",
  ],
  [
    [289],
    "IETF · IPv4 adres önekleri",
    "https://www.rfc-editor.org/rfc/rfc4632.html",
  ],
  [
    [290, 104, 105, 292, 293],
    "IETF · TCP sıra numaraları ve onaylar",
    "https://www.rfc-editor.org/rfc/rfc9293.html",
  ],
  [
    [291],
    "IETF · UDP datagramları",
    "https://www.rfc-editor.org/rfc/rfc768.html",
  ],
  [
    [294],
    "IETF · DNS kavramları ve ad alanları",
    "https://www.rfc-editor.org/rfc/rfc1034.html",
  ],
  [
    [216],
    "Amsterdam Compiler Kit · Tasarım ve tarihçe",
    "https://tack.sourceforge.net/about.html",
  ],
  [
    [217],
    "GCC projesi · İlk sürüm ve yayın tarihleri",
    "https://gcc.gnu.org/releases.html",
  ],
  [
    [219, 91],
    "GCC · Derleme evreleri ve çıktı seçenekleri",
    "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html",
  ],
  [
    [99],
    "MINIX 1.1 · Sistemi oluşturma kuralları",
    minix + "tools/MINIX/makefile",
  ],
  [[98], "MINIX 1.1 · Dosya hizmetinin istek döngüsü", minix + "fs/main.c"],
  [[252], "MINIX 1.1 · Önyükleme kodu", minix + "tools/MINIX/bootblok.s"],
  [[253], "MINIX 1.1 · Çekirdek başlangıcı", minix + "kernel/main.c"],
  [
    [254, 256],
    "MINIX 1.1 · Süreç tablosunun alanları",
    minix + "kernel/proc.h",
  ],
  [[255], "MINIX 1.1 · Bellek yöneticisi", minix + "mm/main.c"],
  [
    [257, 258],
    "MINIX 1.1 · Süreçler ve mesaj iletimi",
    minix + "kernel/proc.c",
  ],
  [[259], "MINIX 1.1 · Okuma sistem çağrısı", minix + "fs/read.c"],
];
export const middleSources: Record<number, [string, string]> = {};
for (const [ids, title, url] of reading)
  for (const id of ids) middleSources[id] = [title, url];
