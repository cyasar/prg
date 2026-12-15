const row = (id, title, theory, lab, outcomes) => ({
  id,
  title,
  short: title,
  theme: id <= 14 ? "Etkileşimli ders" : "Dönem planı",
  ready: id <= 14,
  theory,
  lab,
  outcomes,
  deliverable: "Algoritma, çalışan örnek ve test sonucu.",
  assessment:
    "Çözümünü açıklar, yeni bir girdiyle sınar ve küçük bir değişikliği uygular.",
  alignment: id <= 14 ? ["A", "B", "D", "E"] : ["A", "B", "C", "D", "E"],
});
export const curriculum = [
  row(
    1,
    "Programlama, Algoritmik Düşünme ve YZ Çağında Programcı Olmak",
    "Problem çözme, algoritma, pseudocode, akış şeması, diller, araçlar, Python, HTML/CSS/JS ve YZ ile çalışma.",
    "Günlük algoritma, iki sayı toplamı, ilk Python programları ve canlı web sayfası.",
    [
      "Problemi girdi, işlem ve çıktı olarak çözümler ve açık bir algoritma kurar.",
      "Sözde kodu ve akış şemasını izleyerek sonucu tahmin eder.",
      "Python ortamını hazırlayıp ilk programını çalıştırır; HTML, CSS ve JavaScript rollerini ayırt eder.",
      "YZ yardımını kendi taslağı ve testleriyle denetler.",
      "Programlama ve Python becerilerini kayıt analizi, dosya bütünlüğü ve otomasyon örnekleriyle bilgi güvenliğine bağlar.",
    ],
  ),
  row(
    2,
    "Veri, Değişkenler ve Karar Veren Programlar",
    "Bellek, değişken, veri türleri, input/print, dönüşüm, operatörler, Boolean mantığı, if/elif/else ve JavaScript karşılığı.",
    "Not kararı, tek/çift, büyük sayı, yaş kategorisi, boş kullanıcı adı ve eğitimsel uzunluk kontrolü.",
    [
      "Değişkenin adı, değeri ve türü arasındaki ilişkiyi açıklar.",
      "Girdi alır, uygun tür dönüşümünü yapar ve sonucu yazdırır.",
      "Aritmetik ve mantıksal ifadelerle if/elif/else kullanan program yazar.",
      "Normal, sınır ve beklenmeyen girdileri düşünerek Python ve JavaScript çözümlerini karşılaştırır.",
    ],
  ),
  row(
    3,
    "Karar yapıları ve veri doğrulama",
    "Boolean mantığı, iç içe koşullar, girdi doğrulama ve karar tabloları.",
    "Sentetik dosya boyutu denetimi için normal, sınır ve geçersiz durumları modelle.",
    [
      "Birden fazla koşulu karar tablosuyla ifade eder.",
      "İç içe koşulları gerektiğinde sadeleştirir.",
      "Girdi aralığını doğrular ve sınır testleri tasarlar.",
    ],
  ),
  row(
    4,
    "Döngüler ve tekrarlayan problemler",
    "for, while, range, sayaç ve toplayıcı.",
    "Verilen kurgusal olayları say ve toplam kayıt boyutunu hesapla.",
    [
      "Tekrarlanan bir işi döngüye dönüştürür.",
      "Sayaç ve toplayıcıyı elle izler.",
      "Bitiş koşulu ile boş girdi durumunu sınar.",
    ],
  ),
  row(
    5,
    "Diziler (Listeler) ve Veri İşleme",
    "Python listeleri, indeksleme, dilimleme, liste metotları, döngüyle arama ve filtreleme.",
    "Kurgusal IP kara listesi, şüpheli port denetimi ve güvenlik logları analizi.",
    [
      "Birden fazla veriyi tek bir liste (dizi) yapısında saklar ve indeksle erişir.",
      "for döngüsü ve if koşulları ile liste elemanlarını filtreler ve arama yapar.",
      "Dinamik liste metotlarını (append, remove, len) güvenlik senaryolarında uygular.",
    ],
  ),
  row(
    6,
    "Fonksiyonlarla problem parçalama",
    "Parametre, return, scope ve kod tekrarını azaltma; ek modül: sınıf, nesne, nitelik, metot ve nesneye dayalı programlamaya giriş.",
    "Veri doğrulama ve hesaplama adımlarını ayrı fonksiyonlara taşı; ardından aynı kuralı bir sınıf ve nesnelerle modelle.",
    [
      "Problemi tek sorumlu fonksiyonlara ayırır.",
      "Parametre ile dönüş değerini ayırt eder.",
      "Yerel kapsamı ve bağımsız fonksiyon testini açıklar.",
      "Basit bir sınıf tanımlar, nesne oluşturur ve nitelik ile metot ilişkisini açıklar.",
    ],
  ),
  row(
    7,
    "String işlemleri ve basit log analizi",
    "Metin parçalama, arama, filtreleme ve metin analizi.",
    "Sentetik log satırlarını parçalayıp başarısız olayları filtrele.",
    [
      "Metni alanlarına ayırır.",
      "Belirli koşulu sağlayan satırları filtreler.",
      "Boş ve beklenmeyen metin girdilerini test eder.",
    ],
  ),
  row(
    8,
    "Dosyalar ve hata yönetimi",
    "Dosya okuma/yazma, pathlib, CSV, log dosyaları, exception ve try/except/else/finally; Google Colab, Jupyter, yerel bilgisayar ve tarayıcıda çalışan taşınabilir kod.",
    "Sentetik CSV günlük dosyasından ayrı bir özet dosyası üret.",
    [
      "UTF-8 dosya verisini okur ve yazar.",
      "CSV alanlarını uygun türlere dönüştürür.",
      "Beklenen dosya ve veri hatalarını kontrollü ele alır.",
      "Göreli yol ve pathlib ile Colab, Jupyter ve yerel bilgisayarda aynı çalışan kod yazar.",
    ],
  ),
  row(
    9,
    "Modüler programlama, Kütüphaneler (NumPy, Pandas, Matplotlib) ve GitHub",
    "Python modülleri, en çok kullanılan kütüphaneler (NumPy, Pandas, Matplotlib, Scikit-learn), basit grafik çizimleri, Git, repository, commit ve branch.",
    "Küçük aracı modüllere ayır; Colab'da NumPy/Pandas ile veri özetle ve Matplotlib ile en basit çizgi/sütun grafiklerini çiz.",
    [
      "Modül ile package kavramını ayırt eder ve yaygın Python kütüphanelerini tanır.",
      "NumPy ve Matplotlib kullanarak en basit çizgi ve sütun grafiklerini çizer.",
      "Anlamlı bir commit oluşturur, dal üzerinde değişiklik geliştirip geçmişini açıklar.",
    ],
  ),
  row(
    10,
    "Web programlamaya giriş ve Colab Erişim Köprüsü",
    "HTML, CSS, JavaScript, DOM, event, form; Python/Colab üzerinden kamera açma, Google Drive ve bilgisayarda klasör/dosya oluşturma.",
    "Python form doğrulama mantığını web arayüzüyle modelle; Colab'da kamera ve yerel/Drive klasör erişimini dene.",
    [
      "Erişilebilir bir HTML formu kurar ve kullanıcı girdisini doğrular.",
      "Tarayıcı ile Python/Colab çalışma ortamlarının güvenlik sınırlarını (sandbox) açıklar.",
      "Colab üzerinden kamera erişimi, Drive bağlantısı ve bilgisayarda klasör/dosya yazma yöntemlerini uygular.",
    ],
  ),
  row(
    11,
    "Algoritma analizi",
    "Doğrusal arama, binary search, sıralama ve Big-O kavramına sezgisel giriş.",
    "Aynı sentetik veri üzerinde arama adımlarını sayıp karşılaştır.",
    [
      "Doğrusal ve ikili aramayı elle izler.",
      "İkili aramanın sıralı veri önkoşulunu açıklar.",
      "Girdi büyüdükçe işlem sayısının nasıl değiştiğini yorumlar.",
    ],
  ),
  row(
    12,
    "Güvenli programlama ve Python güvenlik kütüphaneleri",
    "Güvenilmeyen veri, input validation, secrets, hashlib/hmac, ipaddress, base64, html.escape, cryptography ve Scikit-learn ile basit anomali sınıflandırma.",
    "Python güvenlik kütüphanelerini (secrets, hashlib, ipaddress) uygula ve Colab'da Fernet + Scikit-learn örneğini çalıştır.",
    [
      "Dış girdiyi neden doğrulamak gerektiğini açıklar ve temel güvenlik kütüphanelerini kullanır.",
      "Sırları kaynak koddan ayrı tutmanın ve secrets ile token üretmenin gerekçesini söyler.",
      "Eğitimsel parola kontrolü ile tuzlanmış PBKDF2/HMAC kimlik doğrulamayı ayırt eder.",
    ],
  ),
  row(
    13,
    "Debugging, test ve kod inceleme",
    "Assertion, unit test, kod inceleme, YZ ile inceleme ve GitHub Issues.",
    "Hatalı bir özetleyiciyi testle düzelt ve sorunu yeniden üretme adımlarını yaz.",
    [
      "Hata için küçük bir yeniden üretim örneği hazırlar.",
      "Normal ve sınır durumlara birim test yazar.",
      "YZ önerisini bağımsız testle değerlendirir.",
    ],
  ),
  row(
    14,
    "Final Tekrar: Sorular, Çözümler ve Final Sınavı Hazırlık",
    "Tüm dönem genel tekrarı: döngüler, koşullu yapılar, diziler, fonksiyonlar, dosya/klasör açma-kapama-yazma, kütüphaneler, sürükle-bırak ve kod tamamlama testleri.",
    "Algoritma, dosya/klasör ve kütüphane sorularını çöz; final deneme testini tamamla.",
    [
      "Döngü, koşul, dizi, fonksiyon ve sınıf yapılarını tek bir problemde birleştirir.",
      "Dosya ve klasör açma, yazma, okuma, kapama işlemlerini hatasız uygular.",
      "Algoritma ve kütüphane sorularında eksik kodu tamamlar ve çıktıyı tahmin eder.",
    ],
  ),
];
curriculum[0].short = "Programlama ve algoritma";
curriculum[1].short = "Veri ve karar yapıları";
curriculum[2].short = "Karar ve doğrulama";
curriculum[3].short = "Döngüler ve tekrarlar";
curriculum[4].short = "Diziler ve listeler";
curriculum[5].short = "Fonksiyonlar ve parçalama";
curriculum[6].short = "String ve log analizi";
curriculum[7].short = "Dosyalar ve hata yönetimi";
curriculum[8].short = "Modüler kod, kütüphaneler, Git";
curriculum[9].short = "Web ve Colab erişimi";
curriculum[10].short = "Algoritma analizi";
curriculum[11].short = "Güvenli programlama";
curriculum[12].short = "Test, debugging ve tekrar";
curriculum[13].short = "Final tekrar ve sınav hazırlık";

