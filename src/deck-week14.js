import { curriculum as weeks } from "./curriculum.js";
import { pythonExamples as py } from "./examples.js";
import { finalExam20Slides } from "./deck-week14-exam.js";

const s = (title, type, content, notes) => ({ title, type, ...content, notes });
const cards = (title, items, lead, notes) => s(title, "cards", { items, lead }, notes);
const run = (title, key, lead, prompt, notes) => s(title, "python", { example: py[key], lead, prompt }, notes);
const exercise = (title, question, solution, notes) => s(title, "exercise", { question, solution }, notes);
const drag = (title, prompt, template, answers, distractors, explanation, notes) =>
  s(title, "drag_code", { prompt, template, answers, distractors, explanation }, notes);
const fill = (title, prompt, template, answers, explanation, notes) =>
  s(title, "fill_code", { prompt, template, answers, explanation }, notes);
const quiz = (title, question, options, answer, explanation, notes) =>
  s(title, "quiz", { question, options, answer, explanation }, notes);

const COLAB = "https://colab.research.google.com/github/cyasar/prg/blob/main/";

export const week14Deck = [
  s(
    "Final Tekrar: Sorular, Çözümler ve Final Sınavı Hazırlık",
    "outcomes",
    {
      lead: "Dönem boyunca öğrendiğimiz tüm algoritma, dosya/klasör, sınıf ve kütüphane konularını sorularla pekiştirip final sınavına hazırlanıyoruz.",
      items: weeks[13].outcomes,
    },
    "14. hafta tamamen soru-çözüm, geçmiş tekrar programları ve final deneme testlerine ayrılmıştır.",
  ),
  cards(
    "Final Sınavı Tekrar Haritası",
    [
      [
        "1. Algoritma & Temel Yapılar",
        "Değişkenler, if/elif/else, for/while, listeler, fonksiyonlar (return vs print), string metotları ve OOP sınıfları.",
      ],
      [
        "2. Dosya & Klasör İşlemleri",
        "Klasör açma (mkdir), dosya açma ('r', 'w', 'a'), bilgi yazma (write), dosya kapama (close / with open) ve hata yakalama (try/except).",
      ],
      [
        "3. Python Kütüphaneleri",
        "NumPy, Matplotlib, Pandas, Scikit-learn, hashlib, cryptography, scapy, OpenCV (cv2) ve pyserial.",
      ],
      [
        "4. Sınav Soru Tipleri",
        "Çoktan seçmeli, sürükle-bırak kod tamamlama, boşluk doldurma, eksik satırı bulma ve çıktı tahmin etme.",
      ],
    ],
    "Final sınavında karşılaşacağınız tüm başlıklar.",
    "Öğrencilere her konu başlığından en az 2 uygulama ve 2 test sorusu çözüleceğini belirtin.",
  ),
  run(
    "Tekrar Programı 1: Klasör Açma, Dosya Açma, Yazma, Kapama ve Temizleme",
    "file_folder_review",
    "Path.mkdir(), open()/write()/close(), with open('a'), okuma ve unlink()/rmdir() akışı.",
    "# Kendi bilgisayarında klasörün adını değiştirerek deneme yap.",
    "f.closed özelliğinin close() ve with bloğu çıkışında True olduğunu gösterin.",
  ),
  run(
    "Tekrar Programı 2: Tüm Dönemi Birleştiren Algoritma & Kütüphane Programı",
    "algorithm_master_review",
    "Sınıf + Fonksiyon + Döngü + Sözlük + String + hashlib tek bir güvenlik log özetleyicide.",
    "# ornek_loglar listesine yeni bir FAIL kaydı ekleyip risk etiketinin değişimini gör.",
    "Öğrencilere dönemin ilk haftasından son haftasına kadar tüm yapıların nasıl birleştiğini gösterin.",
  ),
  drag(
    "Sürükle-Bırak 1: Klasör Açma ve Dosyaya Bilgi Yazıp Kapatma",
    "Aşağıdaki kodda 'guvenlik' adlı bir klasör açıp, içindeki 'log.txt' dosyasına satır ekleyip güvenle kapatan boşlukları tamamlayınız:",
    `from pathlib import Path

klasor = Path("guvenlik")
klasor.[[1]](exist_ok=True)

[[2]] open(klasor / "log.txt", [[3]], encoding="utf-8") as f:
    f.[[4]]("Sistem başlatıldı\\n")`,
    ["mkdir", "with", '"a"', "write"],
    ["rmdir", '"r"', "read"],
    "mkdir() klasör açar; with open(..., 'a') dosyayı ekleme modunda açıp blok bitince otomatik kapatır; write() dosyaya yazar.",
    "Dosya/klasör açma ve otomatik kapama sürükle-bırak sorusu.",
  ),
  drag(
    "Sürükle-Bırak 2: Eksik Dosya Hatasını Yakalama ve Kapatma",
    "Aşağıdaki kodda olmayan bir dosyayı okurken programın çökmesini engelleyen try/except bloğunu tamamlayınız:",
    `[[1]]:
    f = open("ayarlar.conf", "r", encoding="utf-8")
    veri = f.[[2]]()
    f.[[3]]()
[[4]] FileNotFoundError:
    print("Ayar dosyası bulunamadı, varsayılan kullanılıyor.")`,
    ["try", "read", "close", "except"],
    ["write", "finally", "mkdir"],
    "try bloğunda dosya açılır, read() ile okunur, close() ile kapatılır; dosya yoksa except FileNotFoundError yakalar.",
    "Hata yakalama ve dosya kapatma sorusu.",
  ),
  fill(
    "Kod Doldurma 1: Bir Listedeki En Büyük Sayıyı Bulan Algoritma (Eksik Satır)",
    "Aşağıdaki fonksiyonda listedeki en büyük sayıyı bulan eksik satırı / ifadeleri yazınız:",
    `def en_buyuk_bul(sayilar):
    en_buyuk = sayilar[0]
    for s in sayilar:
        if s [[1]] en_buyuk:
            en_buyuk = [[2]]
    [[3]] en_buyuk`,
    [">", "s", "return"],
    "Her eleman mevcut en_buyuk değerden büyükse (>) en_buyuk = s olarak güncellenir ve sonuç return ile döndürülür.",
    "Klasik algoritma tamamlama sorusu.",
  ),
  fill(
    "Kod Doldurma 2: Eksik Tarafı Bul — İkili Arama (Binary Search)",
    "Sıralı listede ikili arama yapan aşağıdaki koddaki eksik orta indeks ve dönüş ifadesini tamamlayınız:",
    `def ikili_ara(liste, hedef):
    sol, sag = 0, len(liste) - 1
    while sol <= sag:
        orta = (sol + sag) [[1]] 2
        if liste[orta] == hedef:
            return [[2]]
        elif liste[orta] < hedef:
            sol = orta + 1
        else:
            sag = orta - 1
    return [[3]]`,
    ["//", "orta", "-1"],
    "Tam sayı bölmesi (//) ile orta indeks hesaplanır, bulunursa orta indeksi, bulunamazsa -1 döndürülür.",
    "Algoritma boşluk doldurma sorusu.",
  ),
  exercise(
    "Algoritma Soru & Çözüm 1: Asal Sayı Kontrolü",
    "Soru: Kendisine verilen pozitif tam sayının asal olup olmadığını (True/False) döndüren asal_mi(n) fonksiyonunu yazınız. (1 ve negatifler asal değildir.)",
    `def asal_mi(n):
    if n < 2:
        return False
    for bolen in range(2, int(n ** 0.5) + 1):
        if n % bolen == 0:
            return False
    return True

for sayi in [1, 2, 7, 15, 29]:
    print(sayi, "->", asal_mi(sayi))`,
    "Karekök sınırına kadar bölme kontrolünün O(√n) verimliliğini vurgulayın.",
  ),
  exercise(
    "Algoritma Soru & Çözüm 2: Klasör Aç, 5 Sayının Karesini Yaz, Kapat ve Oku",
    "Soru: 'sonuclar' adlı bir klasör oluşturunuz. İçine 'kareler.txt' dosyasını açıp 1'den 5'e kadar sayıların karelerini yazınız, dosyayı kapatıp tekrar okuyarak ekrana basınız.",
    `from pathlib import Path

klasor = Path("sonuclar")
klasor.mkdir(exist_ok=True)
dosya = klasor / "kareler.txt"

with open(dosya, "w", encoding="utf-8") as f:
    for i in range(1, 6):
        f.write(f"{i} -> {i**2}\\n")

with open(dosya, "r", encoding="utf-8") as f:
    print(f.read())`,
    "Dosya yazma ve okuma döngüsünün birlikte kullanımını pekiştirin.",
  ),
  exercise(
    "Kütüphane Soru & Çözüm 3: NumPy + Matplotlib + Pandas Tekrarı",
    "Soru: 5 günlük başarısız giriş sayılarını ([4, 12, 7, 20, 9]) Pandas DataFrame'e aktarıp ortalamasını hesaplayan ve Matplotlib ile sütun grafiğini çizen kodu yazınız.",
    `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

gunler = ["Pzt", "Sal", "Çar", "Per", "Cum"]
sayilar = np.array([4, 12, 7, 20, 9])

df = pd.DataFrame({"Gun": gunler, "Hata": sayilar})
print("Ortalama:", df["Hata"].mean())

plt.bar(df["Gun"], df["Hata"], color="crimson")
plt.title("Günlük Başarısız Girişler")
plt.xlabel("Gün")
plt.ylabel("Adet")
plt.show()`,
    "Veri bilimi üçlüsünün (NumPy + Pandas + Matplotlib) birlikte kullanımını gösterin.",
  ),
  exercise(
    "Kütüphane Soru & Çözüm 4: hashlib + cryptography + OpenCV Tekrarı",
    "Soru: (a) Bir metnin SHA-256 özetini hangi kütüphane alır? (b) Bir metni anahtarla şifreleyip geri açmak için hangi kütüphane kullanılır? (c) Bir resmi gri tonlamaya çevirmek için OpenCV'de hangi fonksiyon çağrılır?",
    `# (a) Tek yönlü özet: hashlib.sha256(metin.encode()).hexdigest()
# (b) Çift yönlü şifreleme: cryptography.fernet.Fernet(anahtar).encrypt(...)
# (c) Gri tonlama: cv2.cvtColor(resim, cv2.COLOR_BGR2GRAY)`,
    "Final sınavında sık sorulan kütüphane eşleştirme sorusu.",
  ),
  quiz(
    "Final Deneme 1: Hangi Satır Gelmeli? (Dosya Kapama)",
    "f = open('rapor.txt', 'w', encoding='utf-8')\nf.write('Tamamlandı\\n')\n# ???\nDosya kilidini serbest bırakıp tamponu diske yazmak için yorum satırı yerine hangisi gelmelidir?",
    ["f.close()", "f.read()", "f.mkdir()", "f.unlink()"],
    0,
    "open() ile açılan dosya işlem bitince mutlaka f.close() ile kapatılmalıdır (veya with open kullanılmalıdır).",
    "Dosya kapama sorusu.",
  ),
  quiz(
    "Final Deneme 2: Klasör Açma ve Hata Almama",
    "Path('yedekler').mkdir(exist_ok=True) komutundaki 'exist_ok=True' parametresi ne işe yarar?",
    [
      "Klasör zaten varsa FileExistsError hatası vermesini önler",
      "Klasörün içindeki tüm dosyaları siler",
      "Klasörü şifreler",
      "Yalnızca boş dosyaları okur",
    ],
    0,
    "exist_ok=True sayesinde klasör zaten mevcutsa program çökmeden devam eder.",
    "Klasör oluşturma sorusu.",
  ),
  quiz(
    "Final Deneme 3: Kodun Eksik Tarafını Bulma (Sonsuz Döngü)",
    "sayac = 1\nwhile sayac <= 5:\n    print(sayac)\nBu kodda eksik olan satır hangisidir?",
    [
      "sayac += 1 (artırılmazsa sonsuz döngüye girer)",
      "break (ilk adımda çıkılmalıdır)",
      "import math",
      "sayac = 0",
    ],
    0,
    "while döngüsünde koşulu değiştiren sayaç güncellenmezse döngü sonsuza kadar devam eder.",
    "Eksik satır bulma sorusu.",
  ),
  quiz(
    "Final Deneme 4: Fonksiyon Çıktısı (return vs print)",
    "def hesap(x):\n    y = x * 3\nsonuc = hesap(4)\nprint(sonuc)\nEkrana ne yazdırılır?",
    ["None", "12", "4", "Hata"],
    0,
    "Fonksiyon içinde return ifadesi olmadığı için Python otomatik olarak None döndürür.",
    "Fonksiyon dönüş değeri sorusu.",
  ),
  quiz(
    "Final Deneme 5: Hangi Kütüphane? (Grafik ve Eksen İsimlendirme)",
    "Matplotlib ile çizilen bir grafikte X eksenini isimlendirmek ve belirli bir noktaya oklu açıklama koymak için sırasıyla hangi ikili kullanılır?",
    [
      "plt.xlabel() ve plt.annotate()",
      "plt.xlim() ve plt.show()",
      "np.linspace() ve np.mean()",
      "pd.DataFrame() ve plt.bar()",
    ],
    0,
    "plt.xlabel() X eksenini isimlendirir, plt.annotate() ise seçilen koordinata oklu etiket koyar.",
    "Matplotlib eksen ve etiket sorusu.",
  ),
  quiz(
    "Final Deneme 6: Algoritma Karmaşıklığı",
    "2048 elemanlı sıralı bir listede İkili Arama (Binary Search) en fazla kaç adımda hedef elemanı bulur?",
    ["11", "1024", "2048", "200"],
    0,
    "2¹¹ = 2048 olduğu için ikili arama her adımda yarıya bölerek en fazla 11 adımda sonuca ulaşır.",
    "İkili arama adım sayısı sorusu.",
  ),
  quiz(
    "Final Deneme 7: Güvenlik Kütüphanesi Seçimi",
    "Kullanıcı parolasının düz metin yerine güvenli bir özetini saklamak ve API token'ı üretmek için sırasıyla hangi standart kütüphaneler kullanılmalıdır?",
    [
      "hashlib ve secrets",
      "random ve base64",
      "cv2 ve matplotlib",
      "pyserial ve math",
    ],
    0,
    "Parola özeti için hashlib (pbkdf2_hmac), tahmin edilemeyen token üretimi için secrets kullanılır.",
    "Güvenlik kütüphaneleri sorusu.",
  ),
  quiz(
    "Final Deneme 8: Sınıf ve Nesne (OOP)",
    "class Kural:\n    def __init__(self, port):\n        self.port = port\nk1 = Kural(80)\nk2 = Kural(443)\nprint(k1.port + k2.port) çıktısı nedir?",
    ["523", "80", "443", "Hata"],
    0,
    "k1.port = 80 ve k2.port = 443 birbirinden bağımsız niteliklerdir; toplamları 523 eder.",
    "OOP nesne durumu sorusu.",
  ),
  quiz(
    "Final Deneme 9: Döngü, Koşul ve Dizi Çıktısı",
    "sayilar = [3, 8, 5, 12, 7]\nsonuc = []\nfor x in sayilar:\n    if x % 2 == 0:\n        sonuc.append(x * 2)\nprint(sonuc) çıktısı nedir?",
    ["[16, 24]", "[6, 10, 14]", "[8, 12]", "[3, 8, 5, 12, 7]"],
    0,
    "Döngüdeki yalnızca çift sayılar (8 ve 12) koşulu (x % 2 == 0) sağlar ve 2 ile çarpılarak [16, 24] listesini oluşturur.",
    "Döngü, koşul ve dizi sorusu.",
  ),
  quiz(
    "Final Deneme 10: İç İçe Koşul ve Dizi İndeksleme",
    "yetkiler = ['misafir', 'analist', 'admin']\nrol = yetkiler[-1]\nif rol == 'admin':\n    print('Tam Erişim')\nelif rol == 'analist':\n    print('Okuma')\nelse:\n    print('Kısıtlı')\nEkrana ne yazdırılır?",
    ["Tam Erişim", "Okuma", "Kısıtlı", "Hata"],
    0,
    "yetkiler[-1] dizinin son elemanı olan 'admin' değerini verir; bu nedenle ilk if bloğu çalışır.",
    "Dizi negatif indeks ve if/elif/else sorusu.",
  ),
  ...finalExam20Slides,
  s(
    "Google Colab ile Çalış: Final Tekrar Defteri",
    "links",
    {
      lead: "Tüm final tekrar programlarını, dosya/klasör alıştırmalarını ve kütüphane çözümlerini Colab'da çalıştır.",
      items: [
        ["▶ Google Colab'da Aç: Hafta 14 (Final Tekrar & Sorular)", `${COLAB}notebooks/week14/hafta14_final_tekrar_sorular.ipynb`],
      ],
    },
    "Öğrenciler final öncesi tüm tekrar kodlarını tek defterde çalıştırabilir.",
  ),
  s(
    "Hafta 14: Dönem Sonu Kazanım Kontrolü",
    "outcomes",
    {
      lead: "Dönemi tamamlarken şu son kontrolleri kendi kodunla kanıtla:",
      items: weeks[13].outcomes,
    },
    "Final sınavı ve mini proje değerlendirmesi için başarılar dileriz.",
  ),
];
