# Hafta 8-13 örneklerini Google Colab'da tek tıkla çalıştırılabilir .ipynb defterlerine dönüştürür.
import json
from pathlib import Path

COLAB_EXTRAS = {
    9: [
        (
            "NumPy'a İlk Adım (Dizi ve İstatistik)",
            "import numpy as np\n\npaketler = np.array([120, 450, 300, 130, 800])\nprint('Dizi    :', paketler)\nprint('Toplam  :', np.sum(paketler))\nprint('Ortalama:', np.mean(paketler))\nprint('2 katı  :', paketler * 2)\n",
        ),
        (
            "Matplotlib 1: En Basit Çizgi Grafik",
            "import matplotlib.pyplot as plt\n\nsaatler = [1, 2, 3, 4, 5]\nuyarilar = [3, 7, 4, 12, 6]\n\nplt.plot(saatler, uyarilar, marker='o')\nplt.title('Saatlik Güvenlik Uyarıları')\nplt.xlabel('Saat')\nplt.ylabel('Uyarı Sayısı')\nplt.grid(True)\nplt.show()\n",
        ),
        (
            "Matplotlib 2: En Basit Sütun (Bar) ve Pasta (Pie) Grafiği",
            "import matplotlib.pyplot as plt\n\ngunler = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum']\nsaldirilar = [12, 19, 7, 25, 14]\n\nplt.figure(figsize=(6, 3))\nplt.bar(gunler, saldirilar, color='steelblue')\nplt.title('Günlere Göre Engellenen İstekler')\nplt.ylabel('Adet')\nplt.show()\n\nturler = ['SSH', 'HTTP', 'DNS']\noranlar = [50, 35, 15]\nplt.figure(figsize=(4, 4))\nplt.pie(oranlar, labels=turler, autopct='%1.0f%%')\nplt.title('Saldırı Türü Dağılımı')\nplt.show()\n",
        ),
        (
            "Matplotlib 3: Fonksiyon Grafiği (y = x² + 3x - 5), Eksen Ayarları ve Etiketleme",
            "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(-6, 4, 200)\ny = x**2 + 3*x - 5\n\nplt.figure(figsize=(7, 4))\nplt.plot(x, y, label='y = x² + 3x - 5', color='royalblue', linewidth=2)\nplt.axhline(0, color='black', linewidth=0.8)\nplt.axvline(0, color='black', linewidth=0.8)\nplt.xlim(-6, 4)\nplt.ylim(-10, 20)\n\ntepe_x, tepe_y = -1.5, -7.25\nplt.scatter([tepe_x], [tepe_y], color='crimson', zorder=5)\nplt.annotate('Tepe Noktası (-1.5, -7.25)', xy=(tepe_x, tepe_y), xytext=(-0.2, -2.5),\n             arrowprops=dict(arrowstyle='->', color='crimson'))\nplt.text(-5.5, 16, 'Parabol Grafiği', fontsize=10, color='navy')\n\nplt.title('İkinci Dereceden Fonksiyon Grafiği')\nplt.xlabel('x değerleri')\nplt.ylabel('y = f(x)')\nplt.grid(True)\nplt.legend()\nplt.show()\n",
        ),
        (
            "Matplotlib 4: Trigonometrik Fonksiyonlar (sin(x), cos(x) ve sin(x)/x)",
            "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(-2 * np.pi, 2 * np.pi, 400)\nplt.figure(figsize=(8, 4))\nplt.plot(x, np.sin(x), label='sin(x)', color='darkorange')\nplt.plot(x, np.cos(x), label='cos(x)', color='teal', linestyle='--')\nplt.axhline(0, color='black', linewidth=0.7)\nplt.axvline(0, color='black', linewidth=0.7)\nplt.scatter([np.pi / 2], [1], color='red', zorder=5)\nplt.annotate('sin(π/2) = 1', xy=(np.pi / 2, 1), xytext=(2.2, 1.15), arrowprops=dict(arrowstyle='->'))\nplt.title('Trigonometrik Fonksiyonlar: sin(x) ve cos(x)')\nplt.xlabel('Açı (radyan)')\nplt.ylabel('Değer')\nplt.ylim(-1.4, 1.5)\nplt.grid(True)\nplt.legend()\nplt.show()\n\nx2 = np.linspace(-15, 15, 500)\nx2 = x2[x2 != 0]\nplt.figure(figsize=(8, 3.5))\nplt.plot(x2, np.sin(x2) / x2, color='purple', label='sin(x) / x')\nplt.axhline(0, color='black', linewidth=0.7)\nplt.title('Sönümlü Dalga: y = sin(x) / x')\nplt.xlabel('x')\nplt.ylabel('sin(x) / x')\nplt.grid(True)\nplt.legend()\nplt.show()\n",
        ),
        (
            "Pandas: Tablo (DataFrame) Oluşturma ve Filtreleme",
            "import pandas as pd\n\nveri = {\n    'kullanici': ['ayse', 'mehmet', 'mehmet', 'zeynep'],\n    'durum': ['OK', 'FAIL', 'FAIL', 'OK'],\n    'boyut_kb': [12, 4, 4, 850],\n}\ntablo = pd.DataFrame(veri)\ndisplay(tablo)\nprint('\\nYalnızca FAIL satırları:')\ndisplay(tablo[tablo['durum'] == 'FAIL'])\nprint('Ortalama boyut (KB):', tablo['boyut_kb'].mean())\n",
        ),
    ],
    10: [
        (
            "Google Colab'da Web Kamerasını Açma ve Fotoğraf Çekme",
            "from IPython.display import display, Javascript, Image\nfrom google.colab.output import eval_js\nfrom base64 import b64decode\n\ndef kamera_fotograf_cek(dosya_adi='kamera_foto.jpg'):\n    js = Javascript('''\n      async function takePhoto() {\n        const div = document.createElement('div');\n        const btn = document.createElement('button');\n        btn.textContent = 'Fotoğraf Çek';\n        div.appendChild(btn);\n        const video = document.createElement('video');\n        video.style.display = 'block';\n        const stream = await navigator.mediaDevices.getUserMedia({video: true});\n        document.body.appendChild(div);\n        div.appendChild(video);\n        video.srcObject = stream;\n        await video.play();\n        await new Promise((resolve) => btn.onclick = resolve);\n        const canvas = document.createElement('canvas');\n        canvas.width = video.videoWidth; canvas.height = video.videoHeight;\n        canvas.getContext('2d').drawImage(video, 0, 0);\n        stream.getVideoTracks()[0].stop();\n        div.remove();\n        return canvas.toDataURL('image/jpeg', 0.8);\n      }\n    ''')\n    display(js)\n    veri = eval_js('takePhoto()')\n    ikili = b64decode(veri.split(',')[1])\n    with open(dosya_adi, 'wb') as f:\n        f.write(ikili)\n    return dosya_adi\n\n# Aşağıdaki yorumu kaldırıp çalıştırabilirsiniz (Colab'da kamera izni ister):\n# dosya = kamera_fotograf_cek()\n# display(Image(dosya))\n",
        ),
        (
            "Google Colab'dan Google Drive'a Klasör Açıp Dosya Yazma + İndirme",
            "from pathlib import Path\n\n# Google Colab'da çalıştırırken aşağıdaki satırların yorumunu açın:\n# from google.colab import drive, files\n# drive.mount('/content/drive')\n# klasor = Path('/content/drive/MyDrive/BGT_Ders_Klasorum')\n# klasor.mkdir(parents=True, exist_ok=True)\n# dosya = klasor / 'colab_rapor.txt'\n# dosya.write_text('Colab üzerinden Drive klasörüne yazıldı.\\n', encoding='utf-8')\n# files.download(str(dosya))\nprint('Colab Drive ve İndirme şablonu hazır.')\n",
        ),
        (
            "Yerel Bilgisayarda Donanım Erişimi: Kamera (cv2), ESP32/USB (pyserial) ve Bluetooth (bleak)",
            "# NOT: Fiziksel USB, ESP32, Bluetooth ve yerel webcam erişimi kendi bilgisayarınızda\n# (VS Code / terminal) çalıştırılır. Colab bulutta olduğu için fiziksel USB portunuzu görmez.\n\n# 1) USB / ESP32 Port Tarama (pip install pyserial):\n# import serial.tools.list_ports\n# for p in serial.tools.list_ports.comports():\n#     print(p.device, p.description, p.hwid)\n\n# 2) Bluetooth BLE Tarama (pip install bleak):\n# import asyncio; from bleak import BleakScanner\n# cihazlar = asyncio.run(BleakScanner.discover(timeout=5.0))\n\n# 3) Yerel Webcam (pip install opencv-python):\n# import cv2; cap = cv2.VideoCapture(0)\nprint('Yerel donanım erişim şablonları (pyserial, bleak, cv2) hazır.')\n",
        ),
        (
            "Görüntü İşleme: Pillow (PIL) ve OpenCV (cv2) ile Gri Tonlama & Bulanıklaştırma",
            "import cv2\nfrom PIL import Image, ImageDraw\nimport matplotlib.pyplot as plt\n\nimg = Image.new('RGB', (300, 150), color=(30, 41, 59))\ncizim = ImageDraw.Draw(img)\ncizim.rectangle([20, 20, 280, 130], outline=(56, 189, 248), width=3)\ncizim.text((65, 65), 'BGT-1009 Goruntu', fill=(248, 250, 252))\nimg.save('ornek_kart.png')\n\nkare = cv2.imread('ornek_kart.png')\ngri = cv2.cvtColor(kare, cv2.COLOR_BGR2GRAY)\nbulanik = cv2.GaussianBlur(kare, (15, 15), 0)\n\nfig, ax = plt.subplots(1, 3, figsize=(10, 3))\nax[0].imshow(cv2.cvtColor(kare, cv2.COLOR_BGR2RGB)); ax[0].set_title('Orijinal')\nax[1].imshow(gri, cmap='gray'); ax[1].set_title('Gri Tonlama')\nax[2].imshow(cv2.cvtColor(bulanik, cv2.COLOR_BGR2RGB)); ax[2].set_title('Bulanık (Maskeli)')\nfor a in ax: a.axis('off')\nplt.show()\n",
        ),
        (
            "OpenCV (cv2) Temel İşlemler: Boyutlandırma, Kırpma, Kenar Bulma ve Kutu/Yazı Çizme",
            "import cv2\nimport matplotlib.pyplot as plt\n\nresim = cv2.imread('ornek_kart.png')\nprint('Boyut (Y, G, Kanal):', resim.shape)\n\nkucuk = cv2.resize(resim, (200, 100))\ngri = cv2.cvtColor(resim, cv2.COLOR_BGR2GRAY)\nkenarlar = cv2.Canny(gri, 50, 150)\n\nisaretli = resim.copy()\ncv2.rectangle(isaretli, (15, 15), (285, 135), (0, 255, 0), 2)\ncv2.putText(isaretli, 'ONAYLI', (25, 45), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)\ncv2.imwrite('isaretli_kart.png', isaretli)\n\nfig, ax = plt.subplots(1, 2, figsize=(8, 3))\nax[0].imshow(kenarlar, cmap='gray'); ax[0].set_title('Canny Kenar Bulma')\nax[1].imshow(cv2.cvtColor(isaretli, cv2.COLOR_BGR2RGB)); ax[1].set_title('Kutu & Metin')\nfor a in ax: a.axis('off')\nplt.show()\n",
        ),
        (
            "Görüntü İşleme: Pillow (PIL) ve OpenCV (cv2) ile Gri Tonlama & Bulanıklaştırma",
            "import cv2\nfrom PIL import Image, ImageDraw\nimport matplotlib.pyplot as plt\n\nimg = Image.new('RGB', (300, 150), color=(30, 41, 59))\ncizim = ImageDraw.Draw(img)\ncizim.rectangle([20, 20, 280, 130], outline=(56, 189, 248), width=3)\ncizim.text((65, 65), 'BGT-1009 Goruntu', fill=(248, 250, 252))\nimg.save('ornek_kart.png')\n\nkare = cv2.imread('ornek_kart.png')\ngri = cv2.cvtColor(kare, cv2.COLOR_BGR2GRAY)\nbulanik = cv2.GaussianBlur(kare, (15, 15), 0)\n\nfig, ax = plt.subplots(1, 3, figsize=(10, 3))\nax[0].imshow(cv2.cvtColor(kare, cv2.COLOR_BGR2RGB)); ax[0].set_title('Orijinal')\nax[1].imshow(gri, cmap='gray'); ax[1].set_title('Gri Tonlama')\nax[2].imshow(cv2.cvtColor(bulanik, cv2.COLOR_BGR2RGB)); ax[2].set_title('Bulanık (Maskeli)')\nfor a in ax: a.axis('off')\nplt.show()\n",
        ),
        (
            "OpenCV (cv2) Temel İşlemler: Boyutlandırma, Kırpma, Kenar Bulma ve Kutu/Yazı Çizme",
            "import cv2\nimport matplotlib.pyplot as plt\n\nresim = cv2.imread('ornek_kart.png')\nprint('Boyut (Y, G, Kanal):', resim.shape)\n\nkucuk = cv2.resize(resim, (200, 100))\ngri = cv2.cvtColor(resim, cv2.COLOR_BGR2GRAY)\nkenarlar = cv2.Canny(gri, 50, 150)\n\nisaretli = resim.copy()\ncv2.rectangle(isaretli, (15, 15), (285, 135), (0, 255, 0), 2)\ncv2.putText(isaretli, 'ONAYLI', (25, 45), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)\ncv2.imwrite('isaretli_kart.png', isaretli)\n\nfig, ax = plt.subplots(1, 2, figsize=(8, 3))\nax[0].imshow(kenarlar, cmap='gray'); ax[0].set_title('Canny Kenar Bulma')\nax[1].imshow(cv2.cvtColor(isaretli, cv2.COLOR_BGR2RGB)); ax[1].set_title('Kutu & Metin')\nfor a in ax: a.axis('off')\nplt.show()\n",
        ),
    ],
    11: [
        (
            "Matplotlib ile Big-O Karşılaştırma Grafiği: O(n) vs O(log n)",
            "import numpy as np\nimport matplotlib.pyplot as plt\n\nn = np.arange(1, 101)\nplt.plot(n, n, label='Doğrusal Arama O(n)')\nplt.plot(n, np.log2(n), label='İkili Arama O(log n)')\nplt.title('Veri Boyutu Büyüdükçe Adım Sayısı')\nplt.xlabel('Eleman Sayısı (n)')\nplt.ylabel('Adım Sayısı')\nplt.legend()\nplt.grid(True)\nplt.show()\n",
        ),
    ],
    12: [
        (
            "cryptography (Fernet) ile Basit Simetrik Şifreleme",
            "from cryptography.fernet import Fernet\n\nanahtar = Fernet.generate_key()\nkasa = Fernet(anahtar)\n\ngizli_mesaj = 'BGT-1009 Gizli Sınav Notu'.encode('utf-8')\nsifreli = kasa.encrypt(gizli_mesaj)\ncozulen = kasa.decrypt(sifreli).decode('utf-8')\n\nprint('Şifreli:', sifreli[:35], '...')\nprint('Çözülen:', cozulen)\n",
        ),
        (
            "Scikit-learn ile Çok Basit Anomali (Şüpheli Giriş) Tahmini",
            "from sklearn.tree import DecisionTreeClassifier\n\n# Özellikler: [hatali_deneme_sayisi, gece_saati_mi (0/1)]\nX = [[0, 0], [1, 0], [0, 1], [5, 1], [6, 0], [8, 1]]\ny = [0, 0, 0, 1, 1, 1]  # 0 = Normal, 1 = Şüpheli\n\nmodel = DecisionTreeClassifier()\nmodel.fit(X, y)\n\nyeni_olay = [[4, 1]]\ntahmin = model.predict(yeni_olay)[0]\nprint('Tahmin:', 'ŞÜPHELİ GİRİŞ!' if tahmin == 1 else 'Normal')\n",
        ),
        (
            "scapy ile Ağ Paketleri Oluşturma ve İnceleme",
            "# Colab'da ilk çalıştırmada scapy'yi kurmak için alttaki satırı çalıştırın:\n!pip install -q scapy\n\nfrom scapy.all import IP, TCP, ICMP, DNS, DNSQR\n\npaket = IP(dst='192.168.1.1') / TCP(dport=443, flags='S')\nprint('Özet:', paket.summary())\npaket.show()\n\nping = IP(dst='8.8.8.8') / ICMP()\nprint('Hedef IP:', ping[IP].dst, '| ICMP Tip:', ping[ICMP].type)\n\nornek_trafik = [\n    IP(src='10.0.0.5', dst='10.0.0.1') / TCP(dport=22),\n    IP(src='10.0.0.8', dst='8.8.8.8') / DNS(rd=1, qd=DNSQR(qname='ornek.edu.tr')),\n]\nfor p in ornek_trafik:\n    print('Trafik:', p.summary())\n",
        ),
        (
            "scapy Uygulaması: Modemime Hangi Cihazlar Bağlı? (ARP Tarama)",
            "# Not: Bu kod kendi ev/lab modeminizdeki cihazları görmek için YEREL bilgisayarda\n# çalıştırılır (Colab bulut ağında olduğu için kendi ev modeminize erişemez).\nfrom scapy.all import ARP, Ether, srp\n\ndef modem_cihazlarini_tara(ag_araligi='192.168.1.0/24'):\n    istek = Ether(dst='ff:ff:ff:ff:ff:ff') / ARP(pdst=ag_araligi)\n    yanitlar, _ = srp(istek, timeout=2, verbose=False)\n    print(f\"{'IP Adresi':<16} {'MAC Adresi'}\")\n    print('-' * 36)\n    for _, gelen in yanitlar:\n        print(f'{gelen.psrc:<16} {gelen.hwsrc}')\n\n# Yalnızca kendi ağınızda çalıştırmak için yorumu kaldırın:\n# modem_cihazlarini_tara('192.168.1.0/24')\nprint('ARP modem tarama fonksiyonu tanımlandı.')\n",
        ),
        (
            "Bilgisayarımda Zararlı Olabilecek Dosya ve Süreçleri Tarama (hashlib + psutil)",
            "import hashlib\nimport psutil\nfrom pathlib import Path\n\nRISKLI_UZANTILAR = {'.exe', '.bat', '.vbs', '.ps1'}\n\n# Örnek klasör tarama\nklasor = Path('tarama_test')\nklasor.mkdir(exist_ok=True)\n(klasor / 'normal.txt').write_text('merhaba', encoding='utf-8')\n(klasor / 'supheli.bat').write_text('echo test', encoding='utf-8')\n\nfor dosya in klasor.iterdir():\n    ozet = hashlib.sha256(dosya.read_bytes()).hexdigest()[:16]\n    uyari = 'RİSKLİ UZANTI!' if dosya.suffix.lower() in RISKLI_UZANTILAR else 'temiz'\n    print(f'{dosya.name:<14} | sha256={ozet}... | {uyari}')\n\nprint('\\nÇalışan ilk 5 süreç (psutil):')\nfor surec in list(psutil.process_iter(['pid', 'name']))[:5]:\n    print(' ', surec.info)\n",
        ),
        (
            "scapy Uygulaması: Modemime Hangi Cihazlar Bağlı? (ARP Tarama)",
            "# Not: Bu kod kendi ev/lab modeminizdeki cihazları görmek için YEREL bilgisayarda\n# çalıştırılır (Colab bulut ağında olduğu için kendi ev modeminize erişemez).\nfrom scapy.all import ARP, Ether, srp\n\ndef modem_cihazlarini_tara(ag_araligi='192.168.1.0/24'):\n    istek = Ether(dst='ff:ff:ff:ff:ff:ff') / ARP(pdst=ag_araligi)\n    yanitlar, _ = srp(istek, timeout=2, verbose=False)\n    print(f\"{'IP Adresi':<16} {'MAC Adresi'}\")\n    print('-' * 36)\n    for _, gelen in yanitlar:\n        print(f'{gelen.psrc:<16} {gelen.hwsrc}')\n\n# Yalnızca kendi ağınızda çalıştırmak için yorumu kaldırın:\n# modem_cihazlarini_tara('192.168.1.0/24')\nprint('ARP modem tarama fonksiyonu tanımlandı.')\n",
        ),
        (
            "Bilgisayarımda Zararlı Olabilecek Dosya ve Süreçleri Tarama (hashlib + psutil)",
            "import hashlib\nimport psutil\nfrom pathlib import Path\n\nRISKLI_UZANTILAR = {'.exe', '.bat', '.vbs', '.ps1'}\n\n# Örnek klasör tarama\nklasor = Path('tarama_test')\nklasor.mkdir(exist_ok=True)\n(klasor / 'normal.txt').write_text('merhaba', encoding='utf-8')\n(klasor / 'supheli.bat').write_text('echo test', encoding='utf-8')\n\nfor dosya in klasor.iterdir():\n    ozet = hashlib.sha256(dosya.read_bytes()).hexdigest()[:16]\n    uyari = 'RİSKLİ UZANTI!' if dosya.suffix.lower() in RISKLI_UZANTILAR else 'temiz'\n    print(f'{dosya.name:<14} | sha256={ozet}... | {uyari}')\n\nprint('\\nÇalışan ilk 5 süreç (psutil):')\nfor surec in list(psutil.process_iter(['pid', 'name']))[:5]:\n    print(' ', surec.info)\n",
        ),
    ],
}

SPECS = [
    (8, "hafta08_dosyalar_ve_hata_yonetimi.ipynb", "08. Hafta: Dosyalar ve Hata Yönetimi"),
    (9, "hafta09_moduler_kutuphaneler_grafikler.ipynb", "09. Hafta: Modüler Programlama, NumPy, Pandas, Matplotlib ve GitHub"),
    (10, "hafta10_web_ve_colab_erisim.ipynb", "10. Hafta: Web Programlama ve Colab Kamera / Klasör Erişimi"),
    (11, "hafta11_algoritma_analizi.ipynb", "11. Hafta: Algoritma Analizi ve Big-O Grafiği"),
    (12, "hafta12_guvenlik_kutuphaneleri.ipynb", "12. Hafta: Güvenli Programlama, Güvenlik Kütüphaneleri ve Scikit-learn"),
    (13, "hafta13_test_ve_debugging.ipynb", "13. Hafta: Debugging, Birim Test (unittest) ve Genel Tekrar"),
    (14, "hafta14_final_tekrar_sorular.ipynb", "14. Hafta: Final Tekrar, Dosya/Klasör ve Algoritma Soruları"),
]

for week_num, filename, title in SPECS:
    nb = {
        "cells": [
            {
                "cell_type": "markdown",
                "metadata": {},
                "source": [
                    "# 🛡️ BGT-1009 Programlamaya Giriş\n",
                    f"## {title} (Google Colab Uyumlu)\n\n",
                    "Bu defter ÇOMÜ Bilgi Güvenliği Teknolojisi Programlamaya Giriş dersi uygulamalarını içerir.\n\n",
                    f"[Ders web sitesine git](https://cyasar.github.io/prg/#/hafta/{week_num}/sunum/1)",
                ],
            }
        ],
        "metadata": {
            "colab": {"name": filename, "provenance": []},
            "kernelspec": {"display_name": "Python 3", "name": "python3"},
            "language_info": {"name": "python"},
        },
        "nbformat": 4,
        "nbformat_minor": 0,
    }

    py_files = sorted(Path(f"examples/week{week_num:02d}").glob("*.py"))
    for py_file in py_files:
        code_text = py_file.read_text(encoding="utf-8")
        nb["cells"].append({"cell_type": "markdown", "metadata": {}, "source": [f"### 📌 Örnek: {py_file.name}"]})
        nb["cells"].append({
            "cell_type": "code",
            "execution_count": None,
            "metadata": {},
            "outputs": [],
            "source": [line + "\n" for line in code_text.splitlines()],
        })

    for extra_title, extra_code in COLAB_EXTRAS.get(week_num, []):
        nb["cells"].append({"cell_type": "markdown", "metadata": {}, "source": [f"### 📊 Colab Uygulaması: {extra_title}"]})
        nb["cells"].append({
            "cell_type": "code",
            "execution_count": None,
            "metadata": {},
            "outputs": [],
            "source": [line + "\n" for line in extra_code.splitlines()],
        })

    out_dir = Path(f"notebooks/week{week_num:02d}")
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / filename
    out_path.write_text(json.dumps(nb, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Oluşturuldu: {out_path} ({len(py_files)} py + {len(COLAB_EXTRAS.get(week_num, []))} Colab hücresi)")
