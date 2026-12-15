// 1-14. haftaların tüm konularını kapsayan 20 soru (10 Çoktan Seçmeli + 10 Sürükle-Bırak)
const quiz = (title, question, options, answer, explanation, notes) => ({
  title,
  type: "quiz",
  question,
  options,
  answer,
  explanation,
  notes,
});

const drag = (title, prompt, template, answers, distractors, explanation, notes) => ({
  title,
  type: "drag_code",
  prompt,
  template,
  answers,
  distractors,
  explanation,
  notes,
});

export const finalExam20Slides = [
  quiz(
    "Genel Test F01: Veri Türü, input() ve Tür Dönüşümü",
    "Kullanıcı klavyeden 25 girdiğinde aşağıdaki kodun ekran çıktısı ne olur?\nx = input('Sayı: ')\nprint(x + '0', int(x) // 4)",
    ["250 6", "25 6.25", "250 6.25", "TypeError"],
    0,
    "input() string döndürdüğü için '25' + '0' = '250' olur. int('25') // 4 ise tam bölme yaparak 6 üretir.",
    "F01 — Değişkenler ve tür dönüşümü.",
  ),
  quiz(
    "Genel Test F02: Koşullu Yapılar ve Sınır Değeri",
    "deneme = 3\nkilitli = False\nif deneme >= 5 or kilitli:\n    print('ENGEL')\nelif deneme == 3 and not kilitli:\n    print('2FA_ISTE')\nelse:\n    print('IZIN')\nEkran çıktısı nedir?",
    ["2FA_ISTE", "ENGEL", "IZIN", "2FA_ISTE ve IZIN"],
    0,
    "İlk if koşulu False'tur. elif bloğunda deneme == 3 ve not False (True) olduğu için '2FA_ISTE' yazdırılır.",
    "F02 — Koşullu yapılar.",
  ),
  quiz(
    "Genel Test F03: Döngü, Koşul ve Dizi Filtreleme",
    "sayilar = [3, 8, 5, 12, 7]\nsonuc = []\nfor x in sayilar:\n    if x % 2 == 0:\n        sonuc.append(x * 2)\nprint(sonuc) çıktısı nedir?",
    ["[16, 24]", "[6, 10, 14]", "[8, 12]", "[6, 16, 10, 24, 14]"],
    0,
    "Yalnızca çift sayılar (8 ve 12) koşulu sağlar ve 2 ile çarpılarak [16, 24] listesi oluşur.",
    "F03 — Döngü, koşul ve dizi.",
  ),
  quiz(
    "Genel Test F04: Sınıf, Nesne ve Metot (OOP)",
    "class Sayac:\n    def __init__(self, baslangic=0):\n        self.deger = baslangic\n    def artir(self):\n        self.deger += 1\na = Sayac(5)\nb = Sayac()\na.artir()\nb.artir()\nprint(a.deger, b.deger) çıktısı nedir?",
    ["6 1", "7 7", "5 0", "TypeError"],
    0,
    "a nesnesi 5 ile başlar (6 olur), b nesnesi varsayılan 0 ile başlar (1 olur). Her nesnenin durumu bağımsızdır.",
    "F04 — OOP sınıf ve nesneler.",
  ),
  quiz(
    "Genel Test F05: String Metotları ile Log Ayrıştırma",
    "kayit = '  FAIL | 192.168.1.40 | admin  '\nparcalar = kayit.strip().split('|')\nprint(parcalar[1].strip()) çıktısı nedir?",
    ["192.168.1.40", "FAIL", "admin", "| 192.168.1.40 |"],
    0,
    "split('|') sonrası 1. indeksteki IP adresi kenar boşluklarından temizlenerek '192.168.1.40' yazdırılır.",
    "F05 — String ve log analizi.",
  ),
  quiz(
    "Genel Test F06: Dosya Açma Modu ve Hata Yönetimi",
    "Var olan bir günlük dosyasının eski kayıtlarını silmeden sonuna yeni satır eklemek ve olmayan dosya hatasını yakalamak için hangi ikili kullanılır?",
    [
      "'a' modu ve FileNotFoundError",
      "'w' modu ve ZeroDivisionError",
      "'r' modu ve KeyError",
      "'w' modu ve IndexError",
    ],
    0,
    "'a' (append) modu dosya sonuna ekleme yapar; dosya bulunamazsa FileNotFoundError fırlatılır.",
    "F06 — Dosya ve hata yönetimi.",
  ),
  quiz(
    "Genel Test F07: Matplotlib Eksen İsimlendirme ve Etiketleme",
    "Matplotlib ile çizilen bir fonksiyon grafiğinde X eksenine isim vermek, Y ekseni sınırını ayarlamak ve belirli bir noktaya oklu etiket koymak için sırasıyla hangi fonksiyonlar kullanılır?",
    [
      "plt.xlabel(), plt.ylim(), plt.annotate()",
      "plt.plot(), np.mean(), pd.DataFrame()",
      "plt.bar(), plt.show(), plt.pie()",
      "plt.grid(), plt.legend(), np.linspace()",
    ],
    0,
    "plt.xlabel() eksen adı verir, plt.ylim() Y eksen sınırını belirler, plt.annotate() oklu etiket koyar.",
    "F07 — Matplotlib eksen ve etiketleme.",
  ),
  quiz(
    "Genel Test F08: OpenCV, pyserial ve Bluetooth Kütüphaneleri",
    "USB'ye bağlı bir ESP32 kartından seri port üzerinden sensör verisi okumak ve kameradan alınan görüntüyü OpenCV ile gri tonlamaya çevirmek için hangi ikili kullanılır?",
    [
      "pyserial ve cv2.cvtColor(..., cv2.COLOR_BGR2GRAY)",
      "hashlib ve plt.pie()",
      "bleak ve json.dumps()",
      "scapy ve html.escape()",
    ],
    0,
    "Seri port için pyserial, gri tonlama için cv2.cvtColor(..., cv2.COLOR_BGR2GRAY) kullanılır.",
    "F08 — Donanım ve görüntü işleme.",
  ),
  quiz(
    "Genel Test F09: İkili Arama ve Big-O Karmaşıklığı",
    "4096 (2¹²) elemanlı sıralı bir listede İkili Arama (Binary Search) en kötü durumda en fazla kaç adımda sonuca ulaşır?",
    ["12 (O(log n))", "4096 (O(n))", "2048 (O(n/2))", "1 (O(1))"],
    0,
    "İkili arama her adımda arama alanını yarıya böler: log2(4096) = 12 adım.",
    "F09 — Algoritma analizi.",
  ),
  quiz(
    "Genel Test F10: Güvenlik Kütüphaneleri ve Birim Test",
    "Aşağıdaki eşleştirmelerden hangisi YANLIŞTIR?",
    [
      "hashlib.sha256() — Veriyi anahtarla şifreler ve aynı anahtarla geri çözer",
      "secrets.token_hex() — Kriptografik olarak güvenli rastgele token üretir",
      "scapy — Ağ paketleri (IP/TCP/ARP) oluşturur ve analiz eder",
      "unittest / assert — Fonksiyonların normal ve sınır durumlarını otomatik test eder",
    ],
    0,
    "hashlib.sha256() tek yönlüdür; özetten orijinal veri geri çözülemez. Çift yönlü şifreleme için cryptography (Fernet) kullanılır.",
    "F10 — Güvenlik kütüphaneleri.",
  ),
  drag(
    "Sürükle-Bırak F11: Klasör Açma, Dosya Yazma ve Kapama",
    "'raporlar' klasörünü oluşturan, içine 'ozet.txt' dosyasını açıp bilgi yazan ve dosyayı kapatan kodu tamamlayınız:",
    `from pathlib import Path
klasor = Path("raporlar")
klasor.[[1]](exist_ok=True)
f = [[2]](klasor / "ozet.txt", "w", encoding="utf-8")
f.[[3]]("Tarama tamamlandi\\n")
f.[[4]]()`,
    ["mkdir", "open", "write", "close"],
    ["rmdir", "read"],
    "mkdir() klasör açar, open() dosyayı açar, write() bilgi yazar ve close() dosyayı kapatır.",
    "F11 — Dosya ve klasör işlemleri.",
  ),
  drag(
    "Sürükle-Bırak F12: Döngü, Koşul ve Dizi Filtreleme",
    "'portlar' dizisindeki 1024'ten küçük sistem portlarını 'sistem' listesine ekleyen kodu tamamlayınız:",
    `portlar = [22, 80, 3306, 443, 8080]
sistem = []
[[1]] p [[2]] portlar:
    [[3]] p < 1024:
        sistem.[[4]](p)`,
    ["for", "in", "if", "append"],
    ["while", "remove"],
    "for p in portlar: ile dizi gezilir, if p < 1024: ile süzülür ve append(p) ile eklenir.",
    "F12 — Döngü, koşul ve dizi.",
  ),
  drag(
    "Sürükle-Bırak F13: while Döngüsü ve Koşullu Çıkış",
    "En fazla 3 giriş hakkı veren ve doğru parolada döngüden çıkan kodu tamamlayınız:",
    `hak = 3
[[1]] hak > 0:
    sifre = input("Parola: ")
    if sifre == "Bgt2026":
        print("Giriş başarılı")
        [[2]]
    hak [[3]] 1`,
    ["while", "break", "-="],
    ["continue", "+="],
    "while koşul sağlandıkça döner, break döngüyü sonlandırır, -= kalan hakkı 1 azaltır.",
    "F13 — while ve break.",
  ),
  drag(
    "Sürükle-Bırak F14: Basit Sınıf (OOP) Tanımlama",
    "IP ve port bilgisini tutan ve metotla özet döndüren Sunucu sınıfındaki boşlukları tamamlayınız:",
    `[[1]] Sunucu:
    def [[2]](self, ip, port):
        [[3]].ip = ip
        self.port = port
    def bilgi(self):
        [[4]] f"{self.ip}:{self.port}"`,
    ["class", "__init__", "self", "return"],
    ["def", "print"],
    "class sınıf tanımlar, __init__ kurucu metottur, self nesneyi gösterir ve return sonucu döndürür.",
    "F14 — OOP sınıf yapısı.",
  ),
  drag(
    "Sürükle-Bırak F15: String Parçalama ve Hata Yakalama",
    "Log satırını parçalayıp port numarasını tam sayıya çeviren ve bozuk veri geldiğinde çökmeyi önleyen kodu tamamlayınız:",
    `satir = "10.0.0.1:8080"
[[1]]:
    ip, port_str = satir.[[2]](":")
    port = int(port_str)
[[3]] ValueError:
    print("Bozuk log satırı!")`,
    ["try", "split", "except"],
    ["strip", "finally"],
    "try bloğunda split(':') ile ayrılır; dönüşüm başarısız olursa except ValueError: yakalar.",
    "F15 — String ve try/except.",
  ),
  drag(
    "Sürükle-Bırak F16: NumPy ve Matplotlib Fonksiyon Grafiği",
    "y = x² + 3x - 5 fonksiyonunun grafiğini [-5, 5] aralığında çizdirip eksenini isimlendiren ve ekranda gösteren kodu tamamlayınız:",
    `import numpy as np
import matplotlib.pyplot as plt
x = np.[[1]](-5, 5, 200)
y = x**2 + 3*x - 5
plt.[[2]](x, y)
plt.[[3]]("x değerleri")
plt.[[4]]()`,
    ["linspace", "plot", "xlabel", "show"],
    ["mean", "pie"],
    "np.linspace noktalar üretir, plt.plot çizer, plt.xlabel X eksenini adlandırır ve plt.show() ekranda gösterir.",
    "F16 — NumPy ve Matplotlib.",
  ),
  drag(
    "Sürükle-Bırak F17: Scikit-learn Model Eğitimi ve Tahmin",
    "Scikit-learn ile basit bir karar ağacı modelini verilerle eğitip yeni bir olay için tahmin üreten kodu tamamlayınız:",
    `from sklearn.tree import [[1]]
X = [[0, 0], [1, 0], [6, 1], [8, 1]]
y = [0, 0, 1, 1]
model = DecisionTreeClassifier()
model.[[2]](X, y)
tahmin = model.[[3]]([[5, 1]])`,
    ["DecisionTreeClassifier", "fit", "predict"],
    ["show", "encrypt"],
    "DecisionTreeClassifier sınıfı içe aktarılır, fit(X, y) ile öğrenir ve predict(...) ile tahmin yapar.",
    "F17 — Scikit-learn.",
  ),
  drag(
    "Sürükle-Bırak F18: İkili Arama (Binary Search) Algoritması",
    "Sıralı bir listede ikili arama yapan algoritmadaki eksik kısımları tamamlayınız:",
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
    ["%", "hedef"],
    "Orta indeks tam bölme (//) ile bulunur, hedef bulunursa orta indeksi, bulunamazsa -1 döndürülür.",
    "F18 — İkili Arama.",
  ),
  drag(
    "Sürükle-Bırak F19: cryptography (Fernet) Şifreleme ve Çözme",
    "cryptography kütüphanesi ile anahtar üreten, mesajı şifreleyen ve ardından çözen kodu tamamlayınız:",
    `from cryptography.fernet import Fernet
anahtar = Fernet.[[1]]()
kasa = Fernet(anahtar)
sifreli = kasa.[[2]](b"Gizli Mesaj")
cozulen = kasa.[[3]](sifreli)`,
    ["generate_key", "encrypt", "decrypt"],
    ["sha256", "encode"],
    "generate_key() yeni anahtar üretir, encrypt() şifreler ve decrypt() çözer.",
    "F19 — cryptography (Fernet).",
  ),
  drag(
    "Sürükle-Bırak F20: OpenCV (cv2) Görüntü Okuma, Gri Tonlama ve Kaydetme",
    "OpenCV kullanarak bir görüntüyü okuyan, gri tonlamaya dönüştüren ve diske kaydeden kodu tamamlayınız:",
    `import cv2
resim = cv2.[[1]]("kart.png")
gri = cv2.[[2]](resim, cv2.COLOR_BGR2GRAY)
cv2.[[3]]("kart_gri.png", gri)`,
    ["imread", "cvtColor", "imwrite"],
    ["imshow", "resize"],
    "cv2.imread() görüntüyü okur, cv2.cvtColor() renk uzayını dönüştürür ve cv2.imwrite() diske kaydeder.",
    "F20 — OpenCV temel işlemler.",
  ),
];
