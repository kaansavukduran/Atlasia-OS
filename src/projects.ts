export const projects =
  `Sekiz bitlik toplayıcı|Devre editöründe ilk NAND kapısını A ve B’ye bağla. K2 için A ile K1’i, K3 için B ile K1’i seç. K2 ve K3’ü K4’te birleştirince XOR elde edersin.|Tam toplayıcı örneğiyle karşılaştır. K8 ve K9’u toplam ve elde olarak not et. Atlas ALU’da 255 + 1 çalıştır. Her sütunda aynı küçük devrenin rolünü izle.|#/ders/01/05/04
Atlas-8 veri yolu|Bir programda 13’ü R0’a yükle, R1’e kopyala ve iki sayıyı topla. STORE ile 0x2000 adresine sakla.|PC ve SP’yi adım adım izle. Yazmaçta 26 göründüğü anla bellekte göründüğü anı iki ayrı satıra kaydet.|#/ders/02/04/01
Kendi assembler örneğin|Bir döngüde R0’ı üç kez artır. Döngünün başına isim ver. Adres hesabı için tek baytlık işlem koduna yazmaç başına bir, adres başına iki bayt ekle.|Makine kodundaki hedef adresini hesabınla karşılaştır. Döngü öncesine NOP eklediğinde etiketin neden bir bayt ilerlediğini gözle.|#/ders/03/06/01
C ile küçük hesap makinesi|Bilgisayarında bir C derleyicisi varsa hesap.c dosyasına aşağıdaki örneği yaz. Sayıların adreslerini fonksiyona ver ve önce ikisini de oku.|cc -std=c17 -Wall -Wextra hesap.c -o hesap komutuyla derle. ./hesap çalıştırıldığında 8 görürsün. Dizi modelinde aynı hücreleri yan yana incele.|#/ders/04/01/01
Hazır kuyruk|A, B ve C için FIFO sırası kur. Bir görev bitmemişse çıkarıldıktan sonra kuyruğun sonuna yeniden eklensin. B yalnız bir tur istesin.|Olay dizisini FIFO A B C - A - - C - - olarak yaz. Çıkış sırası A B C A C olur. Aynı işi LIFO ile kıyasla.|#/ders/05/01/02
UNIX veri hattı|Üç komutu ayrı çalıştırıp ara metni sakla. Önce cat ile kayıtları oku. Ardından Linux satırlarını ayır. Sonunda satırları say.|Yerel bir UNIX kabuğunda printf 'Linux\\nUNIX\\nLinux\\n' ¦ grep Linux ¦ wc -l komutunu dene. Aynı üç satırla modelin sonucunu karşılaştır.|#/ders/06/01/03
Kuruş defteri ve yörünge|COBOL alanında üç bakiyeyi yedişer rakamla kaydet. Kesir sayısını sabit tut. Her tutarı iki şekilde yaz. Örneğin 0000300 kaydını 300 kuruş ve 3,00 lira olarak göster.|Yörünge modelinde ise aynı süreyi iki zaman adımıyla hesapla. Para hesabında sabit ölçek, yörüngede yaklaşık sayısal çözüm kullanılmasının gerekçesini not et.|#/ders/07/01/03
Atlas dilinde bir betik|Bir sayacı azaltırken her turda t = t + n ile toplam biriktir. let t = 0 bildirimini döngünün önüne koy. Sonda print(t) çağır.|Önce n = 10 için 55 elde et. Sonra n = 23 dene. Atlas-8’de 20, Atlas-32’de 276 elde edersin. İki makinenin sayı genişliklerini karşılaştır.|#/ders/08/05/03
İşletim sistemi taslağı|Zamanlayıcıya 2 5 3 4 ver. Her dilimin sonunda hangi işin kaldığını yaz. Ardından dört sayfalık erişimi yalnız iki çerçevede yürüt.|Hazır kuyruğun hangi işi, sayfa tablosunun hangi veriyi seçtiğini ayrı diyagramlarda göster. Aynı sırada gelmeleri aynı kaynak oldukları anlamına gelmez.|#/ders/09/01/01
Derleme ve mesajlaşma|main.c dosyasından math.h üzerinden bir yordam çağıran iki dosyalı proje düşün. Make modelinde değişen dosyaları işaretle. Her hedefin hangi adımda yenilendiğini yaz.|Dosya okumasını sunucuya taşı. Mesaj kipinde bir isteğin gidip gelmesini çiz. İki şemadan biri derleme sırasını, diğeri çalışma sırasını gösterir.|#/ders/10/01/01
xv6 kaynak gezisi|MIT’nin resmî xv6-riscv deposunda kernel/main.c, kernel/proc.c ve kernel/trap.c dosyalarını sırayla incele. main, scheduler ve usertrap yordamları arasında başlatma, seçim ve dönüş rollerini ayır.|RISC-V araç zinciri ve QEMU kurulu bir geliştirme ortamında resmî depo kökünden make qemu çalıştır. Kabuk açılınca ls kullan. QEMU seri konsolundan çıkış için Ctrl+A ardından X kullan.|#/ders/11/04/04
İndeksli kayıt defteri|Sıralı anahtarlar arasından bir kayıt ara. Sonra aynı kaydın disk bloklarına nasıl yerleşeceğini hesapla. Kayıt boyunu blok sınırının bir bayt üstüne taşı.|SQLite kuruluysa geçici bir bellek içi oturumda aşağıdaki SQL örneğini çalıştır. EXPLAIN QUERY PLAN çıktısında birincil anahtar aramasını bul.|#/ders/12/01/03
Yerel sürüm geçmişi|Git modelinde bir temel commit ve iki dal oluştur. Bir dalda oyun sahnesi, diğerinde fizik ayarı değiştir. Sonra birleştir.|Kendi deneme deponda git log --graph --oneline --all çıktısını karşılaştır. Modelin kısa C adları yerine gerçek Git nesne özetlerini gösterir.|#/ders/13/01/03
Rust sahiplik günlüğü|Aşağıdaki kodu sahip.rs adıyla kaydet. Rust kurulu bir ortamda rustc sahip.rs ile derle ve ./sahip ile çalıştır. Değerin sahibi yerinde kalırken okuma için ödünç verildiğini incele.|println satırından önce metni değiştirmeyi dene. Derleyicinin son okumanın konumunu nasıl bildirdiğini gözlemle. Değişikliği son okumanın arkasına taşı.|#/ders/14/01/02
Atlasia sistem görüntüsü|Önce Atlas-8’de kendi mesajını üret. Ardından Atlas-32’ye aktar. Terminaldeki örnek komutları kullanarak kaynağı oku, derle ve çalıştır. Aynı programı iki kez başlatıp ps ve bellek ile ayrı görevleri gör.|Kaynağı, ders notlarını, devreni ve deney ayarlarını Projelerim menüsünden dışa aktar. Yedek bir JSON çalışma alanıdır. Yürütmeyi sürdürmek için dosyaları açıp yeniden derle.|#/ders/15/07/04`
    .split("\n")
    .map((line) => line.split("|").map((part) => part.replaceAll("¦", "|")));
export const snippets: Record<number, string> = {
  3: String.raw`#include <stdio.h>
int topla(const int *a, const int *b) {
    return *a + *b;
}
int main(void) {
    int x[] = {5, 3};
    printf("%d\n", topla(&x[0], &x[1]));
    return 0;
}`,
  11: `CREATE TABLE kayit(id INTEGER PRIMARY KEY, ad TEXT);
INSERT INTO kayit VALUES (7, 'Ada');
EXPLAIN QUERY PLAN SELECT ad FROM kayit WHERE id=7;
SELECT ad FROM kayit WHERE id=7;`,
  13: `fn main() {
    let mut metin = String::from("Atlas");
    let okuma = &metin;
    println!("{}", okuma);
    metin.push_str(" OS");
    println!("{}", metin);
}`,
};
