// Lesson IDs are permanent. Keep each reference next to the topics it explains.
const reading: [number[], string, string][] = [
  [
    [
      220, 221, 222, 223, 260, 261, 262, 263, 100, 101, 264, 265, 266, 267, 268,
      269, 270, 271, 276, 277, 278, 279,
    ],
    "Linux 0.01 · Kaynak kod arşivi",
    "https://www.kernel.org/pub/linux/kernel/Historic/",
  ],
  [
    [102, 284, 287],
    "Andrew Tanenbaum · Çekirdek tartışmasına yıllar sonra bakış",
    "https://www.cs.vu.nl/~ast/reliable-os/",
  ],
  [
    [285],
    "OSTEP · Sayfa değiştirme ilkeleri (PDF)",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf",
  ],
  [
    [286],
    "OSTEP · Zamanlama (PDF)",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf",
  ],
  [
    [331],
    "FreeBSD el kitabı · Projenin kökenleri",
    "https://docs.freebsd.org/en/books/handbook/introduction/",
  ],
  [
    [295],
    "RFC 9112 · HTTP/1.1 ileti biçimi",
    "https://www.rfc-editor.org/rfc/rfc9112.html",
  ],
  [
    [106, 302, 303],
    "SQLite · Sorgu planlayıcı",
    "https://www.sqlite.org/queryplanner.html",
  ],
  [
    [107, 300, 301],
    "SQLite · Dosya biçimi ve ağaç sayfaları",
    "https://www.sqlite.org/fileformat.html",
  ],
  [
    [304],
    "PostgreSQL · Veritabanı işlemleri",
    "https://www.postgresql.org/docs/current/tutorial-transactions.html",
  ],
  [
    [305],
    "PostgreSQL · Yalıtım düzeyleri",
    "https://www.postgresql.org/docs/current/transaction-iso.html",
  ],
  [
    [306],
    "PostgreSQL · Önceden günlükleme",
    "https://www.postgresql.org/docs/current/wal-intro.html",
  ],
  [
    [307],
    "PostgreSQL · Yedek sunucular ve çoğaltma",
    "https://www.postgresql.org/docs/current/warm-standby.html",
  ],
  [
    [218],
    "LLVM · Ara dilde toplama",
    "https://llvm.org/docs/LangRef.html#add-instruction",
  ],
  [
    [280],
    "QEMU · Sistem emülasyonu",
    "https://www.qemu.org/docs/master/system/introduction.html",
  ],
  [
    [281],
    "GDB · Kesme noktaları",
    "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Set-Breaks.html",
  ],
  [
    [282],
    "GDB · Değer izleme",
    "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Set-Watchpoints.html",
  ],
  [
    [283],
    "LLVM · Kaynak düzeyinde hata ayıklama",
    "https://llvm.org/docs/SourceLevelDebugging.html",
  ],
  [
    [108],
    "Pro Git · Git tarihi",
    "https://github.com/progit/progit2/blob/main/book/01-introduction/sections/history.asc",
  ],
  [
    [109, 313],
    "Pro Git · Dal kavramı",
    "https://github.com/progit/progit2/blob/main/book/03-git-branching/sections/nutshell.asc",
  ],
  [
    [110, 314, 315],
    "Pro Git · Dallanma ve birleştirme",
    "https://github.com/progit/progit2/blob/main/book/03-git-branching/sections/basic-branching-and-merging.asc",
  ],
  [
    [111],
    "Pro Git · Referanslar",
    "https://github.com/progit/progit2/blob/main/book/10-git-internals/sections/refs.asc",
  ],
  [
    [308, 309, 310, 311],
    "Pro Git · Nesne biçimleri",
    "https://github.com/progit/progit2/blob/main/book/10-git-internals/sections/objects.asc",
  ],
  [
    [312],
    "Git · Ortak atayı bulma",
    "https://github.com/git/git/blob/master/Documentation/git-merge-base.adoc",
  ],
  [
    [316, 317],
    "Pro Git · Uzaktaki dallar",
    "https://github.com/progit/progit2/blob/main/book/03-git-branching/sections/remote-branches.asc",
  ],
  [
    [318],
    "Pro Git · Paket dosyaları",
    "https://github.com/progit/progit2/blob/main/book/10-git-internals/sections/packfiles.asc",
  ],
  [
    [319],
    "Godot · Sürüm denetimi",
    "https://github.com/godotengine/godot-docs/blob/master/tutorials/best_practices/version_control_systems.rst",
  ],
  [
    [103],
    "MIT xv6 · Dosya sistemi kodu",
    "https://github.com/mit-pdos/xv6-riscv/blob/riscv/kernel/fs.c",
  ],
  [[328], "Linux · KVM arayüzü", "https://docs.kernel.org/virt/kvm/api.html"],
  [[272], "RISC-V · Komut seti belgeleri", "https://docs.riscv.org/"],
  [
    [273],
    "MIT xv6 · Sistem çağrıları",
    "https://github.com/mit-pdos/xv6-riscv/blob/riscv/kernel/syscall.c",
  ],
  [
    [274],
    "MIT xv6 · Kesme ve çağrı yönetimi",
    "https://github.com/mit-pdos/xv6-riscv/blob/riscv/kernel/trap.c",
  ],
  [
    [275],
    "MIT xv6 · Adres çevirisi",
    "https://github.com/mit-pdos/xv6-riscv/blob/riscv/kernel/vm.c",
  ],
  [
    [329],
    "Docker · Konteynerler",
    "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/",
  ],
  [
    [330],
    "Linux · Kaynak denetim grupları",
    "https://docs.kernel.org/admin-guide/cgroup-v2.html",
  ],
  [
    [332, 342, 356, 357],
    "Atlas-8 · Komutların uygulanışı",
    "https://github.com/kaansavukduran/Atlasia-OS/blob/main/src/machine.ts",
  ],
  [
    [333],
    "OSTEP · Önbellek ve değiştirme ilkeleri (PDF)",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf",
  ],
  [
    [334, 335],
    "NVIDIA · Paralel çalıştırma ve Amdahl yasası",
    "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html",
  ],
  [
    [112, 320],
    "Rust kitabı · Sahiplik",
    "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html",
  ],
  [
    [113, 321, 322, 323],
    "Rust kitabı · Referanslar ve ödünç alma",
    "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html",
  ],
  [
    [114],
    "Rust kitabı · Referans ömrü",
    "https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html",
  ],
  [
    [324],
    "Rust · Option",
    "https://doc.rust-lang.org/std/option/enum.Option.html",
  ],
  [
    [325],
    "Rust · Result",
    "https://doc.rust-lang.org/std/result/enum.Result.html",
  ],
  [
    [326],
    "Rustonomicon · Diller arası çağrılar",
    "https://doc.rust-lang.org/nomicon/ffi.html",
  ],
  [
    [327],
    "Rust · Aygıta yönelik yazma",
    "https://doc.rust-lang.org/std/ptr/fn.write_volatile.html",
  ],
  [
    [115],
    "Linux · Rust ile çekirdek geliştirme",
    "https://docs.kernel.org/rust/",
  ],
  [
    [116, 117, 118, 119, 343, 352, 354],
    "Atlas Shell · Deneyin kaynak kodu",
    "https://github.com/kaansavukduran/Atlasia-OS/blob/main/src/experiments.ts",
  ],
  [
    [
      336, 337, 338, 339, 341, 344, 345, 346, 347, 348, 349, 350, 351, 353, 355,
      358, 359,
    ],
    "Atlas-32 · Çeviri, süreçler ve AtlasFS",
    "https://github.com/kaansavukduran/Atlasia-OS/blob/main/src/kernel.ts",
  ],
  [
    [340],
    "MIT xv6 · Hizmet numaraları",
    "https://github.com/mit-pdos/xv6-riscv/blob/riscv/kernel/syscall.c",
  ],
];
export const lateSources: Record<number, [string, string]> = {};
for (const [ids, label, url] of reading) {
  for (const id of ids) lateSources[id] = [label, url];
}
