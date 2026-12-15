import { curriculum as weeks } from "./curriculum.js";
import { pythonExamples as py } from "./examples.js";

const s = (title, type, content, notes) => ({ title, type, ...content, notes });
const cards = (title, items, lead, notes) => s(title, "cards", { items, lead }, notes);
const code = (title, language, source, prompt, notes) => s(title, "code", { language, code: source, prompt }, notes);
const run = (title, key, lead, prompt, notes) => s(title, "python", { example: py[key], lead, prompt }, notes);
const exercise = (title, question, solution, notes) => s(title, "exercise", { question, solution }, notes);
const think = (title, question, solution, notes) => s(title, "think", { question, solution }, notes);
const ai = (title, prompt, task, notes) => s(title, "ai", { aiPrompt: prompt, task }, notes);
const table = (title, headers, rows, prompt, notes) => s(title, "table", { headers, rows, prompt }, notes);

const COLAB = "https://colab.research.google.com/github/cyasar/prg/blob/main/";

const makeOutcomes = (id, title, lead) =>
  s(
    title,
    "outcomes",
    { lead, items: weeks[id - 1].outcomes },
    "Bu haftanın kazanımlarını birlikte okuyun ve her kazanım için uygulama kanıtı isteyin.",
  );

export const week09Deck = [
  makeOutcomes(
    9,
    "Modüler Programlama, Python Kütüphaneleri ve GitHub",
    "Kodumuzu modüllere nasıl böleriz, Python'un en güçlü kütüphanelerini (NumPy, Pandas, Matplotlib) nasıl kullanırız ve değişiklikleri GitHub'da nasıl yönetiriz?",
  ),
  cards(
    "Modül ve Paket (Package) Kavramı",
    [
      [
        "Modül (.py dosyası)",
        "İçinde fonksiyonlar, sınıflar ve değişkenler barındıran tek bir Python dosyasıdır. Başka bir dosyadan import ile çağrılır.",
      ],
      [
        "Paket (Package / Klasör)",
        "Birden fazla modülü bir arada tutan klasör yapısıdır. pip install paket_adi ile kurulur.",
      ],
      [
        "Standart Kütüphane",
        "Python ile hazır gelir (math, pathlib, csv, json, hashlib, secrets). Ek kurulum gerektirmez.",
      ],
      [
        "if __name__ == '__main__':",
        "Dosya doğrudan çalıştırılırsa test kodunu çalıştırır; başka yerden import edilirse sessiz kalır.",
      ],
    ],
    "Büyük projeleri düzenli parçalara ayırmanın yolu.",
    "Modül ile paket farkını tek dosya vs. klasör benzetmesiyle anlatın.",
  ),
  run(
    "Uygulama 1: Standart Kütüphaneler ve Modüler Fonksiyonlar",
    "module_basics",
    "math ve statistics modülleriyle gecikme analizi demosu.",
    "# olcumler listesine yeni yüksek bir değer ekleyerek risk etiketini test et.",
    "Modüllerin kod tekrarını nasıl önlediğini gösterin.",
  ),
  table(
    "Python'un En Önemli ve En Çok Kullanılan Kütüphaneleri",
    ["Kategori", "Kütüphane", "Ne İşe Yarar?", "Nerede Hazır?"],
    [
      ["Veri & Matematik", "numpy", "Hızlı sayısal diziler (array), matris ve istatistik işlemleri", "Google Colab (hazır) / pip"],
      ["Veri Tablosu", "pandas", "Excel/CSV tablolarını DataFrame olarak okuma, filtreleme", "Google Colab (hazır) / pip"],
      ["Grafik & Çizim", "matplotlib", "Çizgi, sütun, pasta ve dağılım grafikleri çizme", "Google Colab (hazır) / pip"],
      ["Yapay Zeka / ML", "scikit-learn", "Sınıflandırma, kümeleme ve anomali tespiti modelleri", "Google Colab (hazır) / pip"],
      ["Web & API", "requests", "Web sitelerine HTTP GET/POST isteği gönderme", "Google Colab (hazır) / pip"],
      ["Siber Güvenlik", "hashlib / secrets", "SHA-256 özetleme, güvenli token/parola üretimi", "Python Standart Kütüphane"],
      ["Kriptografi", "cryptography", "Fernet / AES simetrik ve asimetrik şifreleme", "Google Colab (hazır) / pip"],
      ["Düzenli İfade & JSON", "re / json / pathlib", "Metin deseni arama, JSON raporlama, taşınabilir dosya yolu", "Python Standart Kütüphane"],
    ],
    "Bu listeden bu dönem en az 5 kütüphaneyi doğrudan kodlayarak kullanacağız.",
    "Öğrencilere her kütüphane için pip install gerekip gerekmediğini ve Colab'da hangilerinin hazır geldiğini belirtin.",
  ),
  run(
    "Uygulama 2: En Çok Kullanılan Standart Kütüphaneler Bir Arada",
    "popular_libraries_demo",
    "re (Regex), collections.Counter, datetime ve json modülleriyle mini log analiz aracı.",
    "# ham_olaylar listesine yeni bir FAIL satırı ekleyip JSON özetini incele.",
    "Tek bir küçük betikte 4 standart kütüphanenin birlikte nasıl çalıştığını gösterin.",
  ),
  code(
    "NumPy'a İlk Adım: En Basit Dizi ve İstatistik",
    "Python",
    String.raw`# Google Colab'da doğrudan çalışır (NumPy hazır kuruludur)
import numpy as np

# Normal Python listesinden NumPy dizisi (array) oluşturma
paketler = np.array([120, 450, 300, 130, 800])

print("Dizi      :", paketler)
print("Toplam    :", np.sum(paketler))
print("Ortalama  :", np.mean(paketler))
print("En büyük  :", np.max(paketler))
print("2 katı    :", paketler * 2)          # Döngü yazmadan tüm elemanları 2 ile çarpar!`,
    "Colab defterinde bu hücreyi çalıştır ve paketler * 2 çıktısını normal Python listesiyle karşılaştır.",
    "NumPy'ın vektörleştirilmiş (döngüsüz) işlem hızını ve basitliğini vurgulayın.",
  ),
  code(
    "Matplotlib 1: En Basit Çizgi Grafik (3 Satırda Grafik!)",
    "Python",
    String.raw`# En basit grafik: x ve y listelerini ver, plt.plot() ile çiz!
import matplotlib.pyplot as plt

saatler = [1, 2, 3, 4, 5]
uyarilar = [3, 7, 4, 12, 6]

plt.plot(saatler, uyarilar, marker="o")
plt.title("Saatlik Güvenlik Uyarıları")
plt.xlabel("Saat")
plt.ylabel("Uyarı Sayısı")
plt.grid(True)
plt.show()`,
    "uyarilar listesindeki sayıları değiştirerek grafiğin nasıl güncellendiğini Colab'da gör.",
    "Öğrencilerin grafik çizmekten çekinmemesi için mümkün olan en sade 5 satırlık örnekle başlayın.",
  ),
  code(
    "Matplotlib 2: En Basit Sütun (Bar) ve Pasta (Pie) Grafiği",
    "Python",
    String.raw`import matplotlib.pyplot as plt

gunler = ["Pzt", "Sal", "Çar", "Per", "Cum"]
saldirilar = [12, 19, 7, 25, 14]

# 1) Sütun grafiği
plt.figure(figsize=(6, 3))
plt.bar(gunler, saldirilar, color="steelblue")
plt.title("Günlere Göre Engellenen İstekler")
plt.ylabel("Adet")
plt.show()

# 2) Pasta grafiği (Olay türleri)
turler = ["SSH", "HTTP", "DNS"]
oranlar = [50, 35, 15]
plt.figure(figsize=(4, 4))
plt.pie(oranlar, labels=turler, autopct="%1.0f%%")
plt.title("Saldırı Türü Dağılımı")
plt.show()`,
    "Pasta grafiğine 'FTP' kategorisini (%10) ekleyip oranları 100'e tamamlayarak Colab'da dene.",
    "Farklı veri tipleri için doğru grafik seçimi: zaman serisi -> çizgi, kategori karşılaştırma -> sütun, pay dağılımı -> pasta.",
  ),
  table(
    "Matplotlib Temel Grafik Fonksiyonları ve Eksen Ayarları",
    ["Fonksiyon", "Görevi", "Örnek Kullanım"],
    [
      ["plt.plot(x, y)", "Çizgi grafiği çizer (renk, kalınlık, etiket)", "plt.plot(x, y, color='blue', label='f(x)')"],
      ["plt.title() / xlabel() / ylabel()", "Grafik başlığı ve X / Y ekseni isimlendirme", "plt.xlabel('x ekseni'); plt.ylabel('y = f(x)')"],
      ["plt.xlim() / plt.ylim()", "X ve Y eksenlerinin görünüm sınırlarını ayarlar", "plt.xlim(-6, 4); plt.ylim(-10, 20)"],
      ["plt.axhline() / plt.axvline()", "Yatay ve düşey referans (0) eksen çizgisi ekler", "plt.axhline(0, color='black', linewidth=0.8)"],
      ["plt.scatter(x, y)", "Belirli bir noktayı nokta işaretiyle vurgular", "plt.scatter([-1.5], [-7.25], color='red')"],
      ["plt.text() / plt.annotate()", "Grafikte istenen koordinata metin veya oklu etiket koyar", "plt.annotate('Tepe', xy=(-1.5, -7.25), ...)"],
      ["plt.grid(True) / plt.legend()", "Izgara çizgilerini ve çizgi açıklama kutusunu açar", "plt.grid(True); plt.legend()"],
      ["plt.show()", "Hazırlanan grafiği ekranda gösterir", "plt.show()"],
    ],
    "Her grafikte en azından title, xlabel, ylabel ve grid kullanmaya özen göster.",
    "Öğrencilere bu fonksiyonların sırayla katman gibi eklendiğini ve en sonda plt.show() ile ekrana basıldığını gösterin.",
  ),
  code(
    "Matplotlib 3: Fonksiyon Grafiği (y = x² + 3x - 5) ve Noktaya Etiket Koyma",
    "Python",
    String.raw`# NumPy ile x aralığı üretip ikinci dereceden fonksiyon çizme
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-6, 4, 200)          # -6 ile 4 arasında 200 eşit nokta
y = x**2 + 3*x - 5

plt.figure(figsize=(7, 4))
plt.plot(x, y, label="y = x² + 3x - 5", color="royalblue", linewidth=2)

# Eksen çizgileri (x=0 ve y=0) ve sınır ayarları
plt.axhline(0, color="black", linewidth=0.8)
plt.axvline(0, color="black", linewidth=0.8)
plt.xlim(-6, 4)
plt.ylim(-10, 20)

# Belirli bir noktayı işaretleme ve oklu etiket koyma (Tepe noktası: -1.5, -7.25)
tepe_x, tepe_y = -1.5, -7.25
plt.scatter([tepe_x], [tepe_y], color="crimson", zorder=5)
plt.annotate(
    "Tepe Noktası (-1.5, -7.25)",
    xy=(tepe_x, tepe_y),
    xytext=(-0.2, -2.5),
    arrowprops=dict(arrowstyle="->", color="crimson"),
)
plt.text(-5.5, 16, "Parabol Grafiği", fontsize=10, color="navy")

plt.title("İkinci Dereceden Fonksiyon Grafiği")
plt.xlabel("x değerleri")
plt.ylabel("y = f(x)")
plt.grid(True)
plt.legend()
plt.show()`,
    "np.linspace aralığını (-10, 7, 300) yap ve y = 0 olduğu kök noktalarından birine plt.annotate ile etiket ekle.",
    "np.linspace ile çok sayıda nokta üretmenin eğriyi pürüzsüzleştirdiğini vurgulayın.",
  ),
  code(
    "Matplotlib 4: Trigonometrik Fonksiyonlar (sin(x), cos(x) ve sin(x)/x)",
    "Python",
    String.raw`import numpy as np
import matplotlib.pyplot as plt

# 1) sin(x) ve cos(x) grafikleri
x = np.linspace(-2 * np.pi, 2 * np.pi, 400)
plt.figure(figsize=(8, 4))
plt.plot(x, np.sin(x), label="sin(x)", color="darkorange")
plt.plot(x, np.cos(x), label="cos(x)", color="teal", linestyle="--")
plt.axhline(0, color="black", linewidth=0.7)
plt.axvline(0, color="black", linewidth=0.7)
plt.scatter([np.pi / 2], [1], color="red", zorder=5)
plt.annotate("sin(π/2) = 1", xy=(np.pi / 2, 1), xytext=(2.2, 1.15),
             arrowprops=dict(arrowstyle="->"))
plt.title("Trigonometrik Fonksiyonlar: sin(x) ve cos(x)")
plt.xlabel("Açı (radyan)")
plt.ylabel("Değer")
plt.ylim(-1.4, 1.5)
plt.grid(True)
plt.legend()
plt.show()

# 2) sin(x) / x grafiği (0 noktasındaki tanımsızlığı kaçınmak için küçük adım)
x2 = np.linspace(-15, 15, 500)
x2 = x2[x2 != 0]                     # x = 0 noktasını hariç tut
plt.figure(figsize=(8, 3.5))
plt.plot(x2, np.sin(x2) / x2, color="purple", label="sin(x) / x")
plt.axhline(0, color="black", linewidth=0.7)
plt.title("Sönümlü Dalga: y = sin(x) / x")
plt.xlabel("x")
plt.ylabel("sin(x) / x")
plt.grid(True)
plt.legend()
plt.show()`,
    "x2 aralığını (-30, 30, 800) yaparak sin(x)/x grafiğindeki sönümlenmeyi Colab'da incele.",
    "x2 = x2[x2 != 0] filtresiyle NumPy'da sıfıra bölme (ZeroDivision) durumundan nasıl kaçınıldığını gösterin.",
  ),
  exercise(
    "Soru & Çözüm 1: Parabol Çizimi ve Tepe Noktası Etiketleme",
    "Soru: f(x) = x² - 4x + 3 fonksiyonunu [-1, 5] aralığında NumPy ve Matplotlib ile çizdiriniz. Eksenleri isimlendirip (2, -1) tepe noktasını kırmızı nokta ile işaretleyip etiketleyiniz.",
    String.raw`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-1, 5, 200)
y = x**2 - 4*x + 3

plt.plot(x, y, label="f(x) = x² - 4x + 3")
plt.axhline(0, color="black", linewidth=0.7)
plt.scatter([2], [-1], color="red", zorder=5)
plt.annotate("Tepe (2, -1)", xy=(2, -1), xytext=(2.5, 1),
             arrowprops=dict(arrowstyle="->"))
plt.title("Parabol Örneği")
plt.xlabel("x")
plt.ylabel("f(x)")
plt.grid(True)
plt.legend()
plt.show()`,
    "Öğrencilerin tepe noktası ve eksen etiketlerini kendilerinin ayarlamasını sağlayın.",
  ),
  run(
    "Uygulama 3: Terminalde Basit Sütun Grafiği (Saf Python)",
    "ascii_chart_stats",
    "Grafik kütüphanesi olmayan ortamlarda bile '#' karakteriyle görselleştirme.",
    "# gunluk_uyarilar değerlerini değiştirip terminal grafiğinin nasıl uzadığını gör.",
    "Görselleştirme mantığının kütüphaneden bağımsız olduğunu gösterin.",
  ),
  code(
    "Pandas'a İlk Adım: Tablo (DataFrame) Okuma ve Filtreleme",
    "Python",
    String.raw`# Pandas ile Excel/CSV benzeri tablo işlemleri (Google Colab'da hazır)
import pandas as pd

veri = {
    "kullanici": ["ayse", "mehmet", "mehmet", "zeynep"],
    "durum": ["OK", "FAIL", "FAIL", "OK"],
    "boyut_kb": [12, 4, 4, 850],
}
tablo = pd.DataFrame(veri)

print(tablo)
print("\nYalnızca FAIL satırları:")
print(tablo[tablo["durum"] == "FAIL"])
print("\nOrtalama boyut (KB):", tablo["boyut_kb"].mean())`,
    "tablo[tablo['boyut_kb'] > 100] filtresini ekleyerek büyük dosya yüklemelerini Colab'da süz.",
    "Pandas DataFrame'in sözlük + liste + CSV okuma konularının birleşimi olduğunu hatırlatın.",
  ),
  cards(
    "Git ve GitHub Temel İş Akışı",
    [
      [
        "git status & git add",
        "Hangi dosyaların değiştiğini görür (status) ve bir sonraki kayda hazırlar (add).",
      ],
      [
        "git commit -m 'mesaj'",
        "Anlamlı bir açıklama ile projenin anlık görüntüsünü (snapshot) kaydeder.",
      ],
      [
        "git branch & git checkout -b",
        "Ana kodu (main) bozmadan yeni özellik geliştirmek için ayrı dal (branch) açar.",
      ],
      [
        "git push origin main",
        "Yerel commit'leri GitHub üzerindeki uzak depoya gönderir.",
      ],
    ],
    "Yazılım geliştirmede sürüm kontrolü.",
    "Anlamlı commit mesajı yazmanın ekip çalışmasındaki önemini vurgulayın.",
  ),
  s(
    "Google Colab ile Çalış: Hafta 9 Defteri",
    "links",
    {
      lead: "NumPy, Pandas ve Matplotlib örneklerini kurulumsuz çalıştırmak için Colab defterini aç.",
      items: [
        ["▶ Google Colab'da Aç: Hafta 9 (Modüller, NumPy, Pandas, Matplotlib)", `${COLAB}notebooks/week09/hafta09_moduler_kutuphaneler_grafikler.ipynb`],
      ],
    },
    "Öğrenciler Colab'da 'Çalışma Zamanı -> Tümünü Çalıştır' ile tüm grafikleri tek seferde görebilir.",
  ),
  s(
    "Mini Quiz 1: Python'da Paket Kurulumu",
    "quiz",
    {
      question: "Standart kütüphanede olmayan harici bir paketi (ör. matplotlib) yerel bilgisayara kurmak için hangi araç kullanılır?",
      options: ["pip", "dir", "cd", "git init"],
      answer: 0,
      explanation: "pip (Package Installer for Python) Python paketlerini PyPI üzerinden indirip kurar.",
    },
    "Paket yönetimi sorusu.",
  ),
  s(
    "Mini Quiz 2: Matplotlib Grafik Türleri",
    "quiz",
    {
      question: "Matplotlib ile en basit sütun grafiğini çizmek için hangi fonksiyon kullanılır?",
      options: ["plt.bar()", "plt.table()", "plt.list()", "plt.print()"],
      answer: 0,
      explanation: "plt.plot() çizgi grafik, plt.bar() sütun grafik, plt.pie() ise pasta grafik çizer.",
    },
    "Matplotlib temel fonksiyon sorusu.",
  ),
  s(
    "Mini Quiz 3: Pandas DataFrame Filtreleme",
    "quiz",
    {
      question: "Pandas'ta 'tablo' adlı DataFrame içinden yalnızca 'durum' sütunu 'FAIL' olan satırları seçmek için hangisi kullanılır?",
      options: [
        "tablo[tablo['durum'] == 'FAIL']",
        "tablo.remove('FAIL')",
        "tablo.split('FAIL')",
        "tablo['durum' + 'FAIL']",
      ],
      answer: 0,
      explanation: "Pandas'ta koşullu filtreleme köşeli parantez içinde boolean koşulu yazılarak yapılır.",
    },
    "Pandas filtreleme sorusu.",
  ),
  s(
    "Mini Quiz 4: Git Dal (Branch) Mantığı",
    "quiz",
    {
      question: "Ana (main) daldaki çalışan kodu bozmadan yeni bir özellik denemek için Git'te ne yapılır?",
      options: [
        "Yeni bir dal (branch) oluşturulur",
        "Tüm dosyalar silinir",
        ".gitignore dosyası kaldırılır",
        "Kod PDF olarak kaydedilir",
      ],
      answer: 0,
      explanation: "Branch (dal) yapısı ana kodu koruyarak paralel geliştirme yapmayı sağlar.",
    },
    "GitHub iş akışı sorusu.",
  ),
  s(
    "Hafta 9: Kazanım kontrolü",
    "outcomes",
    {
      lead: "Modüler programlama, kütüphaneler ve GitHub konusunun ardından şu kanıtları göster:",
      items: weeks[8].outcomes,
    },
    "Öğrencilerin grafik çizimlerini ve GitHub commit geçmişlerini kontrol edin.",
  ),
];

export const week10Deck = [
  makeOutcomes(
    10,
    "Web Programlamaya Giriş ve Google Colab Erişim Köprüsü",
    "Web sayfaları (HTML/CSS/JS) nasıl çalışır, tarayıcı ile Python çalışma ortamı nasıl ayrılır ve Google Colab üzerinden kamera / bilgisayar dosya erişimi nasıl yönetilir?",
  ),
  cards(
    "Web'in 3 Yapı Taşı",
    [
      [
        "HTML (İskelet)",
        "Başlık, paragraf, form ve düğmeleri tanımlar (<form>, <input>, <button>).",
      ],
      [
        "CSS (Görünüm)",
        "Renk, boşluk, yazı tipi ve duyarlı (responsive) yerleşimi düzenler.",
      ],
      [
        "JavaScript (Davranış & DOM)",
        "Düğmeye tıklama (event) ve form gönderimi gibi olayları yakalayıp sayfayı günceller.",
      ],
      [
        "İstemci vs Sunucu",
        "Tarayıcıdaki JavaScript kullanıcının makinesinde çalışır; Python kodu ise sunucuda (veya Colab konteynerinde) çalışır.",
      ],
    ],
    "Frontend temelleri ve çalışma ortamı farkı.",
    "Öğrencilerin Hafta 1-2 web örneklerini hatırlatarak konuyu form doğrulamasına bağlayın.",
  ),
  code(
    "Erişilebilir HTML Formu + JavaScript Olayı",
    "HTML",
    String.raw`<form id="giris-formu">
  <label for="kullanici">Kullanıcı Adı:</label>
  <input id="kullanici" type="text" required minlength="3" />
  <button type="submit">Kontrol Et</button>
</form>
<p id="sonuc"></p>

<script>
  document.getElementById("giris-formu").addEventListener("submit", (e) => {
    e.preventDefault();
    const ad = document.getElementById("kullanici").value.trim();
    document.getElementById("sonuc").textContent =
      ad.length >= 3 ? "İstemci kontrolü geçti: " + ad : "En az 3 karakter girin!";
  });
</script>`,
    "Bu kodu bir .html dosyasına kaydedip tarayıcıda aç; F12 geliştirici araçlarından script'i incele.",
    "e.preventDefault() satırının sayfanın yenilenmesini engellediğini açıklayın.",
  ),
  run(
    "Uygulama 1: Sunucu Tarafı (Python) Form Doğrulama",
    "web_form_validation",
    "İstemci (JS) kontrolünü aşan isteklere karşı Python ile sunucu doğrulaması.",
    "# ornekler listesine yeni bir test girdisi ekleyip sonucu gör.",
    "Tarayıcıdaki JS kontrolünün her zaman atlatılabileceğini, asıl güvenlik duvarının sunucu tarafı olduğunu vurgulayın.",
  ),
  think(
    "Google Colab Kendi Bilgisayarıma Doğrudan Erişebilir mi?",
    "Google Colab tarayıcıda açtığımız bir web uygulamasıdır. Colab içinde yazdığımız Python kodu aslında Google'ın bulut sunucusundaki bir Linux konteynerinde çalışır. Bu durumda Colab, kullanıcının izni olmadan C:\\ diskine doğrudan klasör açabilir mi?",
    "Hayır! Modern tarayıcılar 'Sandbox' (güvenlik sanal alanı) içinde çalışır; hiçbir web sitesi kullanıcının açık izni olmadan bilgisayardaki dosyalara veya kameraya erişemez. Erişim için kullanıcının tarayıcı izni (kamera), dosya indirme/yükleme (files.download/upload) veya Google Drive bağlantısı (drive.mount) vermesi gerekir. Yerel Python çalıştırıldığında ise doğrudan kendi bilgisayarımızda klasör ve dosya oluşturulur.",
    "Bilgi güvenliği açısından tarayıcı sandbox mimarisini bu örnekle somutlaştırın.",
  ),
  code(
    "Google Colab'da Web Kamerasını Açma ve Fotoğraf Çekme",
    "Python",
    String.raw`# Bu kod Google Colab hücresinde çalışır: tarayıcı izniyle kamerayı açar.
from IPython.display import display, Javascript, Image
from google.colab.output import eval_js
from base64 import b64decode

def kamera_fotograf_cek(dosya_adi="kamera_foto.jpg"):
    js = Javascript('''
      async function takePhoto() {
        const div = document.createElement('div');
        const btn = document.createElement('button');
        btn.textContent = 'Fotoğraf Çek';
        div.appendChild(btn);
        const video = document.createElement('video');
        video.style.display = 'block';
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        document.body.appendChild(div);
        div.appendChild(video);
        video.srcObject = stream;
        await video.play();
        await new Promise((resolve) => btn.onclick = resolve);
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth; canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        stream.getVideoTracks()[0].stop();
        div.remove();
        return canvas.toDataURL('image/jpeg', 0.8);
      }
    ''')
    display(js)
    veri = eval_js('takePhoto()')
    ikili = b64decode(veri.split(',')[1])
    with open(dosya_adi, 'wb') as f:
        f.write(ikili)
    return dosya_adi

# Kullanım: dosya = kamera_fotograf_cek(); display(Image(dosya))`,
    "Colab defterinde bu hücreyi çalıştır, tarayıcının 'Kamera İzni' uyarısını gözlemle ve çekilen fotoğrafı görüntüle.",
    "Colab'ın Python ile tarayıcı JavaScript'i arasında eval_js köprüsü kurduğunu açıklayın.",
  ),
  code(
    "Colab'dan Kendi Bilgisayarına / Google Drive'a Klasör ve Dosya Yazma",
    "Python",
    String.raw`# Yöntem A: Google Drive bağla (Drive for Desktop kuruluysa PC'ne eşitlenir!)
from google.colab import drive, files
from pathlib import Path

drive.mount("/content/drive")
klasor = Path("/content/drive/MyDrive/BGT_Ders_Klasorum")
klasor.mkdir(parents=True, exist_ok=True)

dosya = klasor / "colab_rapor.txt"
dosya.write_text("Colab üzerinden Drive klasörüne yazıldı.\n", encoding="utf-8")
print("Oluşturuldu:", dosya)

# Yöntem B: Dosyayı doğrudan bilgisayarının İndirilenler klasörüne indir
files.download(str(dosya))`,
    "Colab'da çalıştırarak Drive'ında 'BGT_Ders_Klasorum' klasörünün oluştuğunu ve dosyanın bilgisayarına indiğini doğrula.",
    "Drive + files.download kombinasyonunun Colab'da kalıcı ve yerel erişim için standart yol olduğunu belirtin.",
  ),
  run(
    "Uygulama 2: Yerel Bilgisayarda Klasör Oluşturma ve Dosya Yazma",
    "local_folder_create",
    "Path('bgt_ornek_klasor').mkdir() ile çalışma klasörü açıp içine dosya yazma.",
    "# Bu kodu bilgisayarına indirip 'py' ile çalıştırdığında gerçek klasörün oluştuğunu gör.",
    "Aynı kodun tarayıcıda sanal belleğe, yerelde ise gerçek diske yazdığını karşılaştırın.",
  ),
  table(
    "Python ile Bilgisayara Bağlı Cihaz ve Donanımlara Erişim",
    ["Cihaz / Donanım", "Kütüphane", "Kurulum", "Nerede Çalışır?"],
    [
      ["Web Kamerası (Webcam)", "opencv-python (cv2)", "pip install opencv-python", "Yerel PC (Colab'da JS köprüsü gerekir)"],
      ["ESP32 / Arduino / USB Seri Port", "pyserial", "pip install pyserial", "Yerel PC (COM / ttyUSB portu)"],
      ["Bluetooth / BLE Sensör & Saat", "bleak", "pip install bleak", "Yerel PC (Bluetooth adaptörü olan)"],
      ["Takılı USB Cihazları (VID/PID)", "pyserial (list_ports)", "pip install pyserial", "Yerel PC (BadUSB / envanter denetimi)"],
    ],
    "Donanım kütüphaneleri fiziksel bağlantı gerektirdiği için kendi bilgisayarınızda (VS Code / terminal) çalıştırılır.",
    "Colab'ın bulutta çalıştığını, bu yüzden fiziksel USB/Bluetooth cihazlarına doğrudan erişmek için yerel Python kullanıldığını netleştirin.",
  ),
  code(
    "Donanım 1: Yerel Bilgisayarda Kamerayı Açma (OpenCV / cv2)",
    "Python",
    String.raw`# Kurulum: pip install opencv-python  (Yerel bilgisayarda çalıştırılır)
import cv2

kamera = cv2.VideoCapture(0)         # 0 = varsayılan dahili web kamerası
if not kamera.isOpened():
    print("Kamera açılamadı!")
else:
    print("Kamera açıldı. Çıkmak için pencere üzerinde 'q' tuşuna basın.")
    while True:
        basarili, kare = kamera.read()
        if not basarili:
            break
        cv2.imshow("BGT Kamera Onizleme", kare)
        if cv2.waitKey(1) & 0xFF == ord("q"):
            break
    kamera.release()
    cv2.destroyAllWindows()`,
    "Yerel bilgisayarında 'pip install opencv-python' sonrası çalıştırıp kamera görüntüsünü 'q' ile kapat.",
    "kamera.release() ve cv2.destroyAllWindows() çağrılarının kamera kilidini serbest bıraktığını vurgulayın.",
  ),
  table(
    "Python'da En Çok Kullanılan Görüntü İşleme Kütüphaneleri",
    ["Kütüphane", "Kurulum", "Güçlü Yönü", "Güvenlik / Uygulama Örneği"],
    [
      ["Pillow (PIL)", "pip install pillow", "En basit açma, boyutlandırma, kırpma, döndürme, metin yazma", "Fotoğraftan EXIF (konum/cihaz) meta verisini silme"],
      ["OpenCV (cv2)", "pip install opencv-python", "Gerçek zamanlı kamera, gri tonlama, kenar bulma, yüz/nesne tespiti", "Kamera görüntüsünde plaka veya yüz bulanıklaştırma (KVKK)"],
      ["scikit-image", "pip install scikit-image", "Bilimsel filtreler, bölütlenme (segmentation), morfoloji", "Adli bilişim / tıbbi görüntü analizi"],
      ["Matplotlib / NumPy", "pip install matplotlib numpy", "Görüntü = piksel matrisi (R, G, B); matris olarak okuma ve çizdirme", "Piksel değerlerini inceleme ve steganografi temelleri"],
    ],
    "Görüntünün aslında sayılardan (piksel matrisi: yükseklik x genişlik x 3 renk) oluştuğunu unutma!",
    "Bir görüntünün NumPy dizisi olarak (H, W, 3) boyutunda olduğunu söyleyerek Hafta 5 matris ve Hafta 9 NumPy konularına bağlayın.",
  ),
  code(
    "Görüntü İşleme: Pillow (PIL) ve OpenCV (cv2) ile Temel İşlemler (Colab Hazır)",
    "Python",
    String.raw`# Google Colab'da Pillow ve OpenCV hazır kuruludur
import numpy as np
import cv2
from PIL import Image, ImageDraw
import matplotlib.pyplot as plt

# 1) Pillow ile sıfırdan basit bir görüntü oluştur ve üzerine şekil/yazı çiz
img = Image.new("RGB", (300, 150), color=(30, 41, 59))
cizim = ImageDraw.Draw(img)
cizim.rectangle([20, 20, 280, 130], outline=(56, 189, 248), width=3)
cizim.text((65, 65), "BGT-1009 Goruntu", fill=(248, 250, 252))
img.save("ornek_kart.png")

# 2) OpenCV (cv2) ile görüntüyü oku, gri tonlamaya çevir ve bulanıklaştır (sansür/KVKK)
kare = cv2.imread("ornek_kart.png")
gri = cv2.cvtColor(kare, cv2.COLOR_BGR2GRAY)
bulanik = cv2.GaussianBlur(kare, (15, 15), 0)

# 3) Matplotlib ile yan yana göster
fig, ax = plt.subplots(1, 3, figsize=(10, 3))
ax[0].imshow(cv2.cvtColor(kare, cv2.COLOR_BGR2RGB)); ax[0].set_title("Orijinal")
ax[1].imshow(gri, cmap="gray"); ax[1].set_title("Gri Tonlama")
ax[2].imshow(cv2.cvtColor(bulanik, cv2.COLOR_BGR2RGB)); ax[2].set_title("Bulanık (Maskeli)")
for a in ax: a.axis("off")
plt.show()`,
    "Colab defterinde bu hücreyi çalıştır; ardından GaussianBlur çekirdek boyutunu (15, 15) yerine (35, 35) yapıp farkı gör.",
    "OpenCV'nin renkleri BGR, Pillow ve Matplotlib'in ise RGB sıralamasıyla okuduğuna dikkat çekin.",
  ),
  code(
    "OpenCV (cv2) ile Basit İşlemler: Boyutlandırma, Kenar Bulma, Kutu ve Yazı Çizme",
    "Python",
    String.raw`# OpenCV temel adımları: Oku -> İşle -> Kaydet / Göster
import cv2
import matplotlib.pyplot as plt

# 1) Görüntüyü oku (Not: OpenCV renkleri BGR sırasıyla okur!)
resim = cv2.imread("ornek_kart.png")
print("Boyut (Yükseklik, Genişlik, Kanal):", resim.shape)

# 2) Yeniden boyutlandırma ve kırpma
kucuk = cv2.resize(resim, (200, 100))
kirpilmis = resim[20:130, 20:280]     # NumPy dilimleme: [y1:y2, x1:x2]

# 3) Gri tonlama ve Kenar Algılama (Canny)
gri = cv2.cvtColor(resim, cv2.COLOR_BGR2GRAY)
kenarlar = cv2.Canny(gri, 50, 150)

# 4) Görüntü üzerine dikdörtgen ve metin ekleme
isaretli = resim.copy()
cv2.rectangle(isaretli, (15, 15), (285, 135), (0, 255, 0), 2)
cv2.putText(isaretli, "ONAYLI", (25, 45), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)

# 5) Kaydetme (Yerelde ayrıca cv2.imshow("Baslik", isaretli) kullanılır)
cv2.imwrite("isaretli_kart.png", isaretli)

fig, ax = plt.subplots(1, 2, figsize=(8, 3))
ax[0].imshow(kenarlar, cmap="gray"); ax[0].set_title("Canny Kenar Bulma")
ax[1].imshow(cv2.cvtColor(isaretli, cv2.COLOR_BGR2RGB)); ax[1].set_title("Kutu & Metin")
for a in ax: a.axis("off")
plt.show()`,
    "Canny(gri, 50, 150) eşik değerlerini (100, 200) olarak değiştirip kenar detayının nasıl değiştiğini Colab'da gözlemle.",
    "OpenCV'de cv2.imshow() yerel bilgisayarda pencere açar; Google Colab'da ise plt.imshow(cv2.cvtColor(..., cv2.COLOR_BGR2RGB)) kullanılır.",
  ),
  code(
    "Donanım 2: USB / Seri Port ile ESP32 ve Sensörlere Bağlanma (pyserial)",
    "Python",
    String.raw`# Kurulum: pip install pyserial  (Yerel bilgisayarda çalıştırılır)
import serial
import serial.tools.list_ports

# 1) Bilgisayara USB ile bağlı tüm seri portları (ESP32, Arduino vb.) listele
print("Bağlı USB / Seri Portlar:")
for port in serial.tools.list_ports.comports():
    print(f"  {port.device} -> {port.description} (HWID: {port.hwid})")

# 2) ESP32'ye bağlan, veri oku ve komut gönder
# Windows'ta örn. "COM3", Linux/macOS'ta "/dev/ttyUSB0" kullanılır.
PORT_ADI = "COM3"
BAUD = 115200                        # ESP32 için standart hız

# with serial.Serial(PORT_ADI, BAUD, timeout=2) as esp:
#     esp.write(b"DURUM\n")          # ESP32'ye komut gönder
#     satir = esp.readline().decode("utf-8", errors="ignore").strip()
#     print("ESP32 yanıtı:", satir)`,
    "Bilgisayarına bir ESP32, Arduino veya USB cihazı takıp önce list_ports döngüsünü çalıştırarak COM numarasını ve HWID kimliğini gör.",
    "ESP32 ile haberleşmede hem PC tarafındaki Python kodunda hem ESP32 kodunda baud hızının (115200) aynı olması gerektiğini belirtin.",
  ),
  code(
    "Donanım 3: Yakındaki Bluetooth (BLE) Cihazlarını Tarama (bleak)",
    "Python",
    String.raw`# Kurulum: pip install bleak  (Bluetooth Low Energy cihazları için)
import asyncio
from bleak import BleakScanner

async def bluetooth_tara():
    print("Yakındaki Bluetooth (BLE) cihazları taranıyor (5 sn)...")
    cihazlar = await BleakScanner.discover(timeout=5.0)
    for cihaz in cihazlar:
        ad = cihaz.name or "İsimsiz Cihaz"
        print(f"  {ad:<25} | Adres: {cihaz.address}")

# Yerel bilgisayarda çalıştırmak için:
# asyncio.run(bluetooth_tara())`,
    "Bluetooth'u açık bir telefon veya BLE sensör yanındayken yerel bilgisayarda çalıştırıp cihaz adını ve adresini gözlemle.",
    "Modern işletim sistemlerinde gizlilik nedeniyle telefonların Bluetooth MAC adresini rastgeleleştirebildiğini (MAC randomization) anlatın.",
  ),
  exercise(
    "Soru & Çözüm 1: Yetkisiz USB Cihazı (BadUSB) Denetimi",
    "Soru: Bilgi güvenliğinde bilgisayara takılan bilinmeyen bir USB cihazı (BadUSB) tehlike oluşturabilir. pyserial kullanarak bilgisayara bağlı USB/COM cihazlarını tarayan ve 'VID:PID' kimliği izinli listede yoksa '[UYARI] Yetkisiz USB!' yazan bir Python kodu yazınız.",
    String.raw`import serial.tools.list_ports

IZINLI_HWID = ["VID:PID=10C4:EA60", "VID:PID=1A86:7523"]  # Örn. onaylı ESP32 çipleri

for port in serial.tools.list_ports.comports():
    onayli = any(kimlik in port.hwid for kimlik in IZINLI_HWID)
    if onayli:
        print(f"[ONAYLI] {port.device} -> {port.description}")
    else:
        print(f"[UYARI] Yetkisiz USB cihazı! {port.device} -> {port.hwid}")`,
    "USB cihazlarının üretici (VID) ve ürün (PID) kimlikleriyle nasıl beyaz listeye (allowlist) alındığını gösterin.",
  ),
  s(
    "Google Colab ile Çalış: Hafta 10 Defteri",
    "links",
    {
      lead: "Kamera açma, Google Drive klasör oluşturma ve dosya indirme kodlarını Colab'da dene.",
      items: [
        ["▶ Google Colab'da Aç: Hafta 10 (Colab Kamera & Drive/Bilgisayar Erişimi)", `${COLAB}notebooks/week10/hafta10_web_ve_colab_erisim.ipynb`],
      ],
    },
    "Öğrenciler kamera ve Drive izin diyaloglarını canlı olarak deneyimleyebilir.",
  ),
  s(
    "Mini Quiz 1: Tarayıcı ve Python Güvenlik Sınırı",
    "quiz",
    {
      question: "Web formunda JavaScript ile yapılan doğrulama neden tek başına yeterli değildir?",
      options: [
        "Kullanıcı tarayıcıda JavaScript'i devre dışı bırakabilir veya isteği değiştirebilir",
        "JavaScript metin uzunluğunu ölçemez",
        "HTML formları Python ile çalışamaz",
        "CSS doğrulamayı siler",
      ],
      answer: 0,
      explanation: "İstemci tarafı kontrolleri kullanıcı deneyimi içindir; gerçek güvenlik sunucu tarafında (ör. Python) yapılır.",
    },
    "Web güvenliği temel sorusu.",
  ),
  s(
    "Mini Quiz 2: Colab'da Kalıcı Klasör Oluşturma",
    "quiz",
    {
      question: "Google Colab oturumu kapandığında dosyaların silinmemesi ve kendi hesabımızdaki klasörde kalması için hangi yöntem kullanılır?",
      options: [
        "drive.mount('/content/drive') ile Google Drive bağlamak",
        "print() ile ekrana yazmak",
        "Bilgisayarın adını değişkene atamak",
        "HTML etiketi eklemek",
      ],
      answer: 0,
      explanation: "Colab konteyneri geçicidir; kalıcı klasör ve dosyalar için Google Drive bağlanır veya files.download() ile indirilir.",
    },
    "Colab dosya kalıcılığı sorusu.",
  ),
  s(
    "Mini Quiz 3: Tarayıcı Kamera Erişimi",
    "quiz",
    {
      question: "Google Colab'da kamera açılırken tarayıcının kullanıcıya izin penceresi göstermesinin temel nedeni nedir?",
      options: [
        "Tarayıcı güvenlik sanal alanı (sandbox) donanım erişimi için açık kullanıcı onayı ister",
        "Kamera yalnızca geceleri çalışır",
        "Python kamerayı tanımaz",
        "Base64 kodu şifreli olduğu için",
      ],
      answer: 0,
      explanation: "Kullanıcının gizliliğini korumak için tarayıcı, getUserMedia çağrısında mutlaka açık izin ister.",
    },
    "Tarayıcı güvenliği sorusu.",
  ),
  s(
    "Mini Quiz 4: ESP32 ve USB Seri Port Bağlantısı",
    "quiz",
    {
      question: "Python ile USB'ye bağlı bir ESP32 veya Arduino cihazına seri porttan bağlanmak için hangi kütüphane kullanılır?",
      options: ["pyserial (serial)", "matplotlib", "hashlib", "random"],
      answer: 0,
      explanation: "pyserial kütüphanesi COM / ttyUSB seri portlarını listelemeyi, veri okumayı ve yazmayı sağlar.",
    },
    "Donanım kütüphanesi sorusu.",
  ),
  s(
    "Mini Quiz 5: Görüntü İşleme ve Piksel Matrisi",
    "quiz",
    {
      question: "Python'da OpenCV veya Pillow ile açılan renkli bir dijital görüntü bellekte temel olarak nasıl temsil edilir?",
      options: [
        "Yükseklik x Genişlik x 3 renk kanalı (RGB/BGR) boyutunda sayısal bir matris olarak",
        "Yalnızca tek boyutlu bir metin olarak",
        "Ses dalgası frekansı olarak",
        "SQL veritabanı tablosu olarak",
      ],
      answer: 0,
      explanation: "Her piksel 0-255 arası değerlerden oluşan 3 renk kanalına (Kırmızı, Yeşil, Mavi) sahip bir 3B NumPy matrisidir.",
    },
    "Görüntü işleme temel sorusu.",
  ),
  s(
    "Hafta 10: Kazanım kontrolü",
    "outcomes",
    {
      lead: "Web programlama ve Colab erişim köprüsü konusunun ardından şu kanıtları göster:",
      items: weeks[9].outcomes,
    },
    "Form doğrulama ve Colab Drive/kamera uygulamasını kontrol edin.",
  ),
];

export const week11Deck = [
  makeOutcomes(
    11,
    "Algoritma Analizi ve Performans Karşılaştırması",
    "Aynı problemi çözen iki algoritmadan hangisi büyük veride daha hızlı çalışır? Doğrusal arama, ikili arama ve Big-O kavramını adım sayarak ve grafik çizerek inceleyelim.",
  ),
  cards(
    "Big-O Gösterimine Sezgisel Giriş",
    [
      [
        "O(1) — Sabit Zaman",
        "Veri 10 da olsa 1 milyon da olsa işlem sayısı değişmez (ör. sözlükten anahtar arama, liste indeksi okuma).",
      ],
      [
        "O(log n) — Logaritmik Zaman",
        "Her adımda problemi yarıya böler (ör. sıralı listede İkili Arama). 1 milyon elemanda ~20 adım!",
      ],
      [
        "O(n) — Doğrusal Zaman",
        "Eleman sayısı kadar adım atar (ör. Doğrusal Arama). Veri 10 kat artarsa süre de ~10 kat artar.",
      ],
      [
        "O(n²) — Karesel Zaman",
        "İç içe iki döngü (ör. Kabarcık Sıralama). 1000 elemanda ~1.000.000 işlem yapar.",
      ],
    ],
    "Algoritmaların büyüme hızı.",
    "Big-O'nun saniye değil, girdi boyutu (n) büyüdükçe işlem sayısının artış hızı olduğunu vurgulayın.",
  ),
  run(
    "Uygulama 1: Doğrusal Arama vs İkili Arama Adım Sayımı",
    "search_comparison",
    "1024 elemanlık listede 999 sayısını bulmak için gereken adım sayılarının karşılaştırılması.",
    "# aranan değerini 1 ve 512 yaparak adım sayılarını karşılaştır.",
    "İkili aramanın yalnızca SIRALI listelerde çalıştığını mutlaka hatırlatın.",
  ),
  run(
    "Uygulama 2: Kabarcık Sıralama (Bubble Sort) ve sorted()",
    "sorting_basics",
    "İç içe döngüyle sıralama ve karşılaştırma sayısının gözlemlenmesi.",
    "# gecikmeler listesine daha fazla sayı ekleyerek karşılaştırma sayısının n² ile nasıl büyüdüğünü gör.",
    "Python'un yerleşik sorted() fonksiyonunun Timsort (O(n log n)) kullandığını belirtin.",
  ),
  code(
    "Matplotlib ile Big-O Karşılaştırma Grafiği",
    "Python",
    String.raw`# O(n) ve O(log2 n) büyüme eğrilerini aynı grafikte görelim (Colab)
import numpy as np
import matplotlib.pyplot as plt

n = np.arange(1, 101)
dogrusal = n                 # O(n)
ikili = np.log2(n)           # O(log n)

plt.plot(n, dogrusal, label="Doğrusal Arama O(n)")
plt.plot(n, ikili, label="İkili Arama O(log n)")
plt.title("Veri Boyutu Büyüdükçe Adım Sayısı")
plt.xlabel("Eleman Sayısı (n)")
plt.ylabel("Adım Sayısı")
plt.legend()
plt.grid(True)
plt.show()`,
    "n üst sınırını 100 yerine 1000 yaparak aradaki farkın nasıl açıldığını Colab'da gözlemle.",
    "Grafik, logaritmik büyümenin doğrusal büyümeye göre ne kadar verimli olduğunu tek bakışta gösterir.",
  ),
  s(
    "Google Colab ile Çalış: Hafta 11 Defteri",
    "links",
    {
      lead: "Arama, sıralama ve Big-O grafik karşılaştırmasını Colab'da çalıştır.",
      items: [
        ["▶ Google Colab'da Aç: Hafta 11 (Algoritma Analizi & Big-O Grafiği)", `${COLAB}notebooks/week11/hafta11_algoritma_analizi.ipynb`],
      ],
    },
    "Öğrenciler n değerini değiştirip eğrileri karşılaştırabilir.",
  ),
  s(
    "Mini Quiz 1: İkili Arama Önkoşulu",
    "quiz",
    {
      question: "İkili aramanın (Binary Search) doğru çalışabilmesi için verinin sahip olması gereken zorunlu özellik nedir?",
      options: ["Veri sıralı olmalıdır", "Veri yalnızca negatif olmalıdır", "Liste uzunluğu çift olmalıdır", "Elemanlar metin olmalıdır"],
      answer: 0,
      explanation: "İkili arama ortadaki elemana bakarak sol veya sağ yarıyı eler; bu yalnızca sıralı veride geçerlidir.",
    },
    "Binary search sorusu.",
  ),
  s(
    "Mini Quiz 2: 1 Milyon Elemanda İkili Arama",
    "quiz",
    {
      question: "Yaklaşık 1.000.000 (≈ 2²⁰) elemanlı sıralı bir listede ikili arama en fazla kaç adımda sonuca ulaşır?",
      options: ["Yaklaşık 20 adım", "500.000 adım", "1.000.000 adım", "100.000 adım"],
      answer: 0,
      explanation: "log2(1.048.576) = 20 olduğu için her adımda yarıya bölerek en fazla 20 adımda sonuca ulaşılır.",
    },
    "O(log n) hesaplama sorusu.",
  ),
  s(
    "Mini Quiz 3: İç İçe Döngü Karmaşıklığı",
    "quiz",
    {
      question: "Her elemanı diğer tüm elemanlarla karşılaştıran iç içe iki döngünün zaman karmaşıklığı genellikle nedir?",
      options: ["O(n²)", "O(1)", "O(log n)", "O(n)"],
      answer: 0,
      explanation: "n elemanlı bir döngü içinde yine n adımlık bir döngü çalışması n * n = O(n²) karmaşıklık üretir.",
    },
    "Big-O sorusu.",
  ),
  s(
    "Hafta 11: Kazanım kontrolü",
    "outcomes",
    {
      lead: "Algoritma analizi konusunun ardından şu kanıtları göster:",
      items: weeks[10].outcomes,
    },
    "Öğrencilerin adım sayımı ve Big-O yorumlarını değerlendirin.",
  ),
];

export const week12Deck = [
  makeOutcomes(
    12,
    "Güvenli Programlama ve Python Güvenlik Kütüphaneleri",
    "Dış girdilere neden güvenmemeliyiz? Python'un temel güvenlik kütüphanelerini (secrets, hashlib, hmac, ipaddress, html, cryptography) ve Scikit-learn ile basit anomali tespitini uygulayalım.",
  ),
  cards(
    "Güvenli Programlamanın 4 Temel İlkesi",
    [
      [
        "1. Dış Girdiye Asla Güvenme",
        "Kullanıcıdan, formdan, dosyadan veya ağdan gelen her veri önce doğrulanmalı ve temizlenmelidir.",
      ],
      [
        "2. Sırları Koddan Ayrı Tut",
        "API anahtarları ve parolalar kaynak koda (GitHub'a!) yazılmaz; ortam değişkeninden (.env) okunur.",
      ],
      [
        "3. Doğru Kütüphaneyi Seç",
        "Token için random değil secrets; parola için düz SHA-256 değil tuzlu pbkdf2_hmac / bcrypt kullanılır.",
      ],
      [
        "4. Kodlama ≠ Şifreleme",
        "Base64 veriyi gizlemez, yalnızca taşır. Gizlilik için cryptography (Fernet/AES) gerekir.",
      ],
    ],
    "Güvenli yazılım geliştirme refleksi.",
    "Kaynak koda yazılan şifrelerin Git geçmişinde sonsuza dek kaldığını hatırlatın.",
  ),
  run(
    "Uygulama 1: secrets ile Güvenli Parola ve API Token Üretimi",
    "secrets_token_gen",
    "Kriptografik rastgelelik sağlayan secrets modülü ile parola ve token üretimi.",
    "# Parola uzunluğunu 16 yaparak çıktıyı incele.",
    "random modülünün tahmin edilebilir olduğunu, güvenlikte asla kullanılmaması gerektiğini vurgulayın.",
  ),
  run(
    "Uygulama 2: hashlib ve hmac ile Bütünlük ve Tuzlu Parola",
    "hashlib_hmac_demo",
    "SHA-256 ile bütünlük kontrolü, pbkdf2_hmac ile tuzlanmış parola özeti ve compare_digest.",
    "# orijinal metinde tek bir harf değiştirerek özetin nasıl tamamen değiştiğini gör.",
    "Çığ etkisini (avalanche effect) ve zamanlama saldırısını (timing attack) özetleyin.",
  ),
  run(
    "Uygulama 3: ipaddress, base64 ve html.escape",
    "security_libs_trio",
    "IP/alt ağ doğrulama, Base64 kodlama ve XSS saldırılarına karşı html.escape koruması.",
    "# adaylar listesine kendi IP adresini veya yeni bir HTML etiketi ekle.",
    "Üç kütüphanenin de standart Python ile hazır geldiğini belirtin.",
  ),
  code(
    "cryptography (Fernet) ile Basit Simetrik Şifreleme (Colab)",
    "Python",
    String.raw`# Google Colab'da hazır (yerelde: pip install cryptography)
from cryptography.fernet import Fernet

anahtar = Fernet.generate_key()       # Gizli anahtar (kod içine gömülmez!)
kasa = Fernet(anahtar)

gizli_mesaj = "BGT-1009 Gizli Sınav Notu".encode("utf-8")
sifreli = kasa.encrypt(gizli_mesaj)
cozulen = kasa.decrypt(sifreli).decode("utf-8")

print("Şifreli:", sifreli[:35], "...")
print("Çözülen:", cozulen)`,
    "Colab'da çalıştır; ardından yanlış bir anahtar ile decrypt() deneyerek InvalidToken hatasını gör.",
    "Simetrik şifrelemede şifreleyen ve çözen tarafların aynı gizli anahtarı kullandığını gösterin.",
  ),
  code(
    "Scikit-learn ile Çok Basit Anomali (Şüpheli Giriş) Tahmini (Colab)",
    "Python",
    String.raw`# En basit makine öğrenmesi örneği: Karar Ağacı ile şüpheli giriş tespiti
from sklearn.tree import DecisionTreeClassifier

# Özellikler: [hatali_deneme_sayisi, gece_saati_mi (0/1)]
X = [[0, 0], [1, 0], [0, 1], [5, 1], [6, 0], [8, 1]]
# Etiketler: 0 = Normal, 1 = Şüpheli
y = [0, 0, 0, 1, 1, 1]

model = DecisionTreeClassifier()
model.fit(X, y)

yeni_olay = [[4, 1]]   # 4 hatalı deneme, gece saati
tahmin = model.predict(yeni_olay)[0]
print("Tahmin:", "ŞÜPHELİ GİRİŞ!" if tahmin == 1 else "Normal")`,
    "yeni_olay değerini [1, 0] ve [7, 0] olarak değiştirip modelin kararını Colab'da gözlemle.",
    "Scikit-learn'ün fit() (öğren) ve predict() (tahmin et) kalıbını en yalın haliyle tanıtın.",
  ),
  table(
    "Bilgi Güvenliğinde 3 Temel Kütüphane: hashlib vs cryptography vs scapy",
    ["Kütüphane", "Kurulum", "Temel Görev", "Yön / Katman"],
    [
      ["hashlib", "Hazır (Standart)", "Dosya bütünlüğü (SHA-256) ve parola özeti (PBKDF2)", "Tek yönlü (özetten metne dönülmez)"],
      ["cryptography", "pip install cryptography", "Veriyi anahtarla şifreleme (Fernet/AES) ve geri açma", "Çift yönlü (anahtarla açılır)"],
      ["scapy", "pip install scapy", "IP, TCP, UDP, ICMP, DNS ağ paketleri oluşturma ve inceleme", "Ağ katmanı (Wireshark benzeri)"],
    ],
    "Derste şu soruyu yanıtla: Şifrelediğimiz bir dosyayı geri açmak istiyorsak hashlib mi cryptography mi seçeriz?",
    "Öğrencilerin en sık karıştırdığı 'hash vs şifreleme' farkını bu tabloyla netleştirin.",
  ),
  code(
    "scapy ile Ağ Paketleri Oluşturma ve İnceleme (Colab / Yerel)",
    "Python",
    String.raw`# Kurulum: pip install scapy  (Colab'da: !pip install -q scapy)
from scapy.all import IP, TCP, ICMP, DNS, DNSQR

# 1) '/' operatörü ile katmanlı paket oluşturma (IP + TCP)
paket = IP(dst="192.168.1.1") / TCP(dport=443, flags="S")
print("Özet:", paket.summary())
paket.show()

# 2) Basit bir ICMP (Ping) paketi modeli
ping = IP(dst="8.8.8.8") / ICMP()
print("Hedef IP:", ping[IP].dst, "| ICMP Tip:", ping[ICMP].type)

# 3) Örnek trafik listesini inceleme (canlı ağ dinleme yalnızca izinli labda yapılır!)
ornek_trafik = [
    IP(src="10.0.0.5", dst="10.0.0.1") / TCP(dport=22),
    IP(src="10.0.0.8", dst="8.8.8.8") / DNS(rd=1, qd=DNSQR(qname="ornek.edu.tr")),
]
for p in ornek_trafik:
    print("Trafik:", p.summary())`,
    "Colab'da '!pip install -q scapy' çalıştırdıktan sonra paket.show() çıktısındaki TCP bayraklarını (flags) incele.",
    "Etik uyarı: scapy ile canlı ağ dinleme (sniff) veya paket gönderme yalnızca kendi test ağınızda/izinli laboratuvarda yapılır.",
  ),
  code(
    "scapy Uygulaması: Kendi Modemime Hangi Cihazlar Bağlı? (ARP Tarama)",
    "Python",
    String.raw`# Kendi yerel ağınızdaki (modeminizdeki) cihazları IP + MAC olarak listeler.
# Kurulum: pip install scapy  (Windows'ta Npcap + Yönetici terminali gerekir;
# Colab bulut sunucusunda olduğu için ev modemini değil kendi bulut ağını görür.)
from scapy.all import ARP, Ether, srp

def modem_cihazlarini_tara(ag_araligi="192.168.1.0/24"):
    # 1) Tüm ağa yayın (broadcast ff:ff:ff:ff:ff:ff) yapan ARP isteği hazırla
    istek = Ether(dst="ff:ff:ff:ff:ff:ff") / ARP(pdst=ag_araligi)

    # 2) Paketleri gönder ve 2 saniye içinde yanıt veren cihazları topla
    yanitlar, _ = srp(istek, timeout=2, verbose=False)

    print(f"{'IP Adresi':<16} {'MAC Adresi'}")
    print("-" * 36)
    for _, gelen in yanitlar:
        print(f"{gelen.psrc:<16} {gelen.hwsrc}")

# Kullanım (yalnızca kendi ev/laboratuvar modeminizde!):
# modem_cihazlarini_tara("192.168.1.0/24")`,
    "Kendi modeminin IP aralığına göre (192.168.1.0/24 veya 192.168.0.0/24) yerel bilgisayarında çalıştırıp bağlı cihaz sayısını gör.",
    "ARP protokolünün Layer 2'de 'Bu IP kimde?' diye sorduğunu ve yalnızca yerel ağda (kendi modeminizde) çalıştığını anlatın.",
  ),
  exercise(
    "Soru & Çözüm 1: Bilgisayarımda Zararlı Olabilecek Dosyaları Tarama (hashlib + pathlib)",
    "Soru: İndirilenler klasöründeki dosyaların hem riskli uzantılarını (.exe, .bat, .vbs, .ps1) hem de bilinen zararlı SHA-256 hash imzalarını kontrol eden basit bir Python tarayıcısı yazınız.",
    String.raw`import hashlib
from pathlib import Path

RISKLI_UZANTILAR = {".exe", ".bat", ".vbs", ".ps1"}
ZARARLI_IMZALAR = {
    # Örnek sentetik zararlı hash imzası (gerçek antivirüslerde milyonlarca bulunur)
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855": "BosDosya.Test",
}

def dosya_sha256(yol):
    return hashlib.sha256(yol.read_bytes()).hexdigest()

def klasor_tara(klasor_yolu):
    for dosya in Path(klasor_yolu).iterdir():
        if not dosya.is_file():
            continue
        if dosya.suffix.lower() in RISKLI_UZANTILAR:
            print(f"[RİSKLİ UZANTI] {dosya.name}")
        ozet = dosya_sha256(dosya)
        if ozet in ZARARLI_IMZALAR:
            print(f"[ZARARLI İMZA!] {dosya.name} -> {ZARARLI_IMZALAR[ozet]}")

# Örnek kullanım: klasor_tara(Path.home() / "Downloads")`,
    "Antivirüslerin iki temel tekniğini (uzantı/sezgisel kural + SHA-256 imza eşleştirme) tek bir örnekte gösterin.",
  ),
  exercise(
    "Soru & Çözüm 2: Çalışan Şüpheli Süreçleri Kontrol Etme (psutil)",
    "Soru: Bilgisayarda o anda arka planda çalışan tüm programları (süreçleri) listeleyip, adı şüpheli listede geçenleri uyaran Python kodunu yazınız. (pip install psutil)",
    String.raw`# Kurulum: pip install psutil  (Google Colab'da hazır kuruludur)
import psutil

SUPHELI_ADLAR = {"nc.exe", "netcat", "keylogger", "mimikatz"}

for surec in psutil.process_iter(["pid", "name"]):
    ad = (surec.info["name"] or "").lower()
    if ad in SUPHELI_ADLAR:
        print(f"[UYARI] Şüpheli süreç çalışıyor! PID={surec.info['pid']} Ad={ad}")
    # İlk 5 süreci örnek olarak görmek için:
    # print(surec.info["pid"], ad)`,
    "psutil kütüphanesinin hem yerel Windows/Linux makinelerde hem Colab'da çalışan süreçleri, CPU ve ağ bağlantılarını görebildiğini anlatın.",
  ),
  exercise(
    "Soru & Çözüm 3: Şifreli Not Defteri (cryptography.fernet)",
    "Soru: Kullanıcıdan aldığı gizli bir metni Fernet ile şifreleyip dosyaya kaydeden, ardından anahtarla tekrar okuyup çözen kodu yazınız.",
    String.raw`from cryptography.fernet import Fernet
from pathlib import Path

anahtar = Fernet.generate_key()
kasa = Fernet(anahtar)

sifreli = kasa.encrypt("Gizli API Anahtarım: 12345".encode("utf-8"))
Path("gizli_not.bin").write_bytes(sifreli)

okunan = Path("gizli_not.bin").read_bytes()
print("Çözülen not:", kasa.decrypt(okunan).decode("utf-8"))`,
    "Dosyanın düz metin değil şifreli baytlar olarak kaydedildiğine dikkat çekin.",
  ),
  ai(
    "🤖 YZ ile Çalış: Güvensiz Kodu Denetle",
    "Aşağıdaki kodda 3 güvenlik hatası bırakıyorum: 1) parola == '1234', 2) random.randint ile oturum token'ı üretme, 3) API anahtarını koda yazma. Bunların her birinin neden riskli olduğunu ve hangi Python kütüphanesiyle düzeltileceğini açıkla.",
    "Önce güvenlik açıklarını kendin bul, sonra YZ ile karşılaştır.",
    "Güvenlik kod incelemesi alışkanlığı kazandırın.",
  ),
  s(
    "Google Colab ile Çalış: Hafta 12 Defteri",
    "links",
    {
      lead: "secrets, hashlib, Fernet şifreleme ve Scikit-learn anomali tahminini Colab'da dene.",
      items: [
        ["▶ Google Colab'da Aç: Hafta 12 (Güvenlik Kütüphaneleri & Scikit-learn)", `${COLAB}notebooks/week12/hafta12_guvenlik_kutuphaneleri.ipynb`],
      ],
    },
    "Fernet ve Scikit-learn örnekleri Colab'da kurulumsuz çalışır.",
  ),
  s(
    "Mini Quiz 1: Rastgele Token Üretimi",
    "quiz",
    {
      question: "Parola sıfırlama bağlantısı veya API anahtarı üretirken Python'da hangi modül kullanılmalıdır?",
      options: ["secrets", "random", "math", "time"],
      answer: 0,
      explanation: "secrets modülü kriptografik olarak güvenli rastgele değerler üretir; random tahmin edilebilir.",
    },
    "secrets vs random sorusu.",
  ),
  s(
    "Mini Quiz 2: Base64 ve Şifreleme Farkı",
    "quiz",
    {
      question: "Base64 ile kodlanmış bir metin için aşağıdakilerden hangisi doğrudur?",
      options: [
        "Şifreleme değildir; anahtar olmadan herkes tarafından çözülebilir",
        "AES kadar güvenli bir şifrelemedir",
        "Yalnızca tek yönlüdür, geri çevrilemez",
        "Parola saklamak için en güvenli yöntemdir",
      ],
      answer: 0,
      explanation: "Base64 yalnızca ikili veriyi metin olarak taşımaya yarar, gizlilik sağlamaz.",
    },
    "Base64 sorusu.",
  ),
  s(
    "Mini Quiz 3: XSS Koruması",
    "quiz",
    {
      question: "Kullanıcıdan alınan '<script>alert(1)</script>' metnini web sayfasında zararsız düz metin olarak göstermek için Python'da ne kullanılır?",
      options: ["html.escape()", "base64.b64encode()", "int()", "os.mkdir()"],
      answer: 0,
      explanation: "html.escape() < ve > işaretlerini &lt; ve &gt; varlıklarına çevirerek tarayıcının script çalıştırmasını engeller.",
    },
    "html.escape sorusu.",
  ),
  s(
    "Mini Quiz 4: hashlib ve cryptography Farkı",
    "quiz",
    {
      question: "Bir veriyi gizleyip daha sonra aynı anahtarla tekrar orijinal haline çözmek (decrypt) istiyorsak hangi kütüphaneyi kullanmalıyız?",
      options: [
        "cryptography (Fernet)",
        "hashlib (sha256)",
        "base64",
        "math",
      ],
      answer: 0,
      explanation: "hashlib tek yönlüdür (özetten geri dönülmez). Çift yönlü şifreleme ve çözme için cryptography (Fernet) kullanılır.",
    },
    "Hash vs şifreleme ayrımı sorusu.",
  ),
  s(
    "Mini Quiz 5: scapy ile Ağ Paketi Oluşturma",
    "quiz",
    {
      question: "scapy kütüphanesinde IP katmanının üzerine TCP katmanını eklemek için hangi operatör kullanılır?",
      options: ["/ (bölü operatörü)", "+ (artı)", "* (çarpı)", "== (eşitlik)"],
      answer: 0,
      explanation: "scapy'de katmanlar IP(...) / TCP(...) şeklinde '/' operatörü ile üst üste birleştirilir.",
    },
    "scapy sözdizimi sorusu.",
  ),
  s(
    "Hafta 12: Kazanım kontrolü",
    "outcomes",
    {
      lead: "Güvenli programlama konusunun ardından şu kanıtları göster:",
      items: weeks[11].outcomes,
    },
    "Öğrencilerin güvenlik kütüphanesi seçimlerini değerlendirin.",
  ),
];

export const week13Deck = [
  makeOutcomes(
    13,
    "Debugging, Test ve Kod İnceleme",
    "Bir hatayı şansa bırakmadan nasıl yeniden üretiriz? assert ve unittest ile nasıl otomatik testler yazar, kod incelemesi yapar ve YZ önerilerini bağımsız testle nasıl doğrularız?",
  ),
  cards(
    "Hata Ayıklama (Debugging) Döngüsü",
    [
      [
        "1. Yeniden Üret (Reproduce)",
        "Hatayı her seferinde tetikleyen en küçük girdi örneğini bul (ör. boş liste [], 0 veya negatif sayı).",
      ],
      [
        "2. İzole Et (Isolate)",
        "Hatanın tam olarak hangi satırda ve hangi değişken değerinde oluştuğunu print/f'{x=}' ile gör.",
      ],
      [
        "3. Düzelt (Fix)",
        "Belirtiyi değil kök nedeni düzelt (ör. erken çıkış / guard clause ekle).",
      ],
      [
        "4. Test Ekle (Regression Test)",
        "Aynı hatanın gelecekte tekrar oluşmaması için o girdiyi birim teste ekle.",
      ],
    ],
    "Sistematik hata bulma yöntemi.",
    "Rastgele kod değiştirerek deneme-yanılma yapmak yerine bilimsel yaklaşımı teşvik edin.",
  ),
  run(
    "Uygulama 1: Sınır Durum Hatasını Bulma ve Düzeltme",
    "debugging_edge_case",
    "Boş listede ZeroDivisionError üreten fonksiyonun guard clause ve assert ile düzeltilmesi.",
    "# Fonksiyona [100] tek elemanlı testini de assert ile ekle.",
    "Boş girdi, tek eleman ve negatif değerlerin klasik sınır testleri olduğunu vurgulayın.",
  ),
  run(
    "Uygulama 2: assert ve unittest ile Otomatik Birim Test",
    "unittest_basics",
    "Normal, sınır (1, 0, 65536) ve geçersiz tür (True, '443') testlerini çalıştırma.",
    "# TestPortDogrulama sınıfına negatif port (-5) testi ekle.",
    "isinstance(True, int) == True tuzağının test sayesinde nasıl yakalandığını gösterin.",
  ),
  cards(
    "Kod İnceleme (Code Review) ve GitHub Issues",
    [
      [
        "Okunabilirlik",
        "Değişken ve fonksiyon adları ne yaptığını açıkça anlatıyor mu?",
      ],
      [
        "Sınır ve Hata Kontrolleri",
        "Boş girdi, 0, None veya yanlış tür geldiğinde program çöküyor mu?",
      ],
      [
        "Güvenlik Kontrolü",
        "Kodda unutulmuş parola/token, doğrulanmamış girdi veya güvensiz dosya yolu var mı?",
      ],
      [
        "GitHub Issues",
        "Bulunan hatayı 'Yeniden üretme adımları + Beklenen sonuç + Gerçek sonuç' biçiminde kaydet.",
      ],
    ],
    "Ekip kalitesini ve güvenliğini artıran inceleme alışkanlığı.",
    "İyi bir hata kaydının (GitHub Issue) nasıl yazıldığını özetleyin.",
  ),
  ai(
    "🤖 YZ ile Çalış: YZ Kodunu Testle Denetle",
    "Bana verilen bir IP adresinin geçerli IPv4 olup olmadığını kontrol eden bir Python fonksiyonu yaz. Ardından bu fonksiyonu zorlayacak 5 sınır durum (edge case) öner.",
    "YZ'nin yazdığı kodu körü körüne kabul etme; kendi unittest testlerini yazıp '001.2.3.4', '', '256.1.1.1' ile sına.",
    "YZ'nin ürettiği kodda bile sınır hataları olabileceğini testle kanıtlayın.",
  ),
  s(
    "Google Colab ile Çalış: Hafta 13 Defteri",
    "links",
    {
      lead: "Birim test ve hata ayıklama örneklerini Colab'da çalıştır.",
      items: [
        ["▶ Google Colab'da Aç: Hafta 13 (Test ve Debugging)", `${COLAB}notebooks/week13/hafta13_test_ve_debugging.ipynb`],
      ],
    },
    "Öğrenciler Colab'da unittest çıktısını gözlemleyebilir.",
  ),
  s(
    "Mini Quiz 1: assert İfadesi",
    "quiz",
    {
      question: "Python'da 'assert toplam == 10' satırı çalıştırıldığında toplam 8 ise ne olur?",
      options: [
        "AssertionError hatası fırlatılır",
        "toplam otomatik olarak 10 yapılır",
        "Sessizce geçer",
        "SyntaxError verir",
      ],
      answer: 0,
      explanation: "assert koşulu False olduğunda AssertionError fırlatarak testin başarısız olduğunu bildirir.",
    },
    "assert davranışı sorusu.",
  ),
  s(
    "Mini Quiz 2: Sınır Değer (Edge Case) Seçimi",
    "quiz",
    {
      question: "1 ile 100 arasındaki sayıları kabul eden bir fonksiyonu test ederken hangi değer kümesi sınırları en iyi sınar?",
      options: ["0, 1, 100, 101", "20, 40, 60, 80", "50, 50, 50", "10, 20, 30"],
      answer: 0,
      explanation: "Sınır değer analizinde geçerli aralığın tam kenarları (1, 100) ve bir adım dışındakiler (0, 101) test edilir.",
    },
    "Boundary value analysis sorusu.",
  ),
  s(
    "Mini Quiz 3: Python'da bool ve int Tuzağı",
    "quiz",
    {
      question: "Python'da isinstance(True, int) ifadesinin sonucu nedir?",
      options: ["True (çünkü bool, int'in alt sınıfıdır)", "False", "None", "TypeError"],
      answer: 0,
      explanation: "Python'da bool türü int'ten türetilmiştir; bu yüzden tam sayı doğrulamasında isinstance(x, bool) ayrıca elenmelidir.",
    },
    "Tip kontrolü sınır sorusu.",
  ),
  s(
    "Sürükle-Bırak: Döngü + Koşul + Dizi Filtreleme Tekrarı",
    "drag_code",
    {
      prompt: "Verilen 'portlar' dizisindeki yalnızca 1024'ten küçük sistem portlarını 'sistem_portlari' listesine ekleyen kodu tamamlayınız:",
      template: `portlar = [22, 80, 3306, 443, 8080]
sistem_portlari = []
[[1]] p [[2]] portlar:
    [[3]] p < 1024:
        sistem_portlari.[[4]](p)`,
      answers: ["for", "in", "if", "append"],
      distractors: ["while", "elif", "remove"],
      explanation: "for ... in döngüsü dizi elemanlarını gezer, if koşulu 1024'ten küçükleri seçer ve append() yeni listeye ekler.",
    },
    "Döngü, koşul ve dizi tekrar sorusu.",
  ),
  s(
    "Kod Doldurma: 2D Dizi (Matris) Toplama ve Koşul",
    "fill_code",
    {
      prompt: "İki boyutlu bir güvenlik puan matrisindeki 50'den büyük değerleri toplayan koddaki boşlukları doldurunuz:",
      template: `matris = [[20, 65], [80, 30]]
toplam = 0
[[1]] satir in matris:
    for deger in satir:
        if deger > 50:
            toplam [[2]] deger
print([[3]])`,
      answers: ["for", "+=", "toplam"],
      explanation: "İç içe for döngüleri 2D matrisin satır ve sütunlarını gezer; koşulu sağlayanlar += ile toplam değişkenine eklenir.",
    },
    "2D dizi ve iç içe döngü tamamlama sorusu.",
  ),
  exercise(
    "Tekrar Soru & Çözüm: Döngü, Koşul ve Diziyle Başarısız Giriş Sayacı",
    "Soru: ['OK', 'FAIL', 'FAIL', 'OK', 'FAIL'] dizisinde arka arkaya 2 veya daha fazla 'FAIL' gelip gelmediğini döngü ve koşul kullanarak tespit eden Python kodunu yazınız.",
    String.raw`durumlar = ["OK", "FAIL", "FAIL", "OK", "FAIL"]
ardisik = 0
alarm = False

for d in durumlar:
    if d == "FAIL":
        ardisik += 1
        if ardisik >= 2:
            alarm = True
    else:
        ardisik = 0

print("Ardışık hata alarmı:", alarm)`,
    "Sayaç sıfırlama (else: ardisik = 0) mantığını özellikle vurgulayın.",
  ),
  s(
    "Hafta 13: Kazanım kontrolü",
    "outcomes",
    {
      lead: "Debugging, test ve kod inceleme konusunun ardından şu kanıtları göster:",
      items: weeks[12].outcomes,
    },
    "Öğrencilerin test senaryolarını ve hata düzeltme açıklamalarını değerlendirin.",
  ),
];
