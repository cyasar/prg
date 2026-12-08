// Hafta 9-13: Modüler programlama, web doğrulama, algoritma analizi, güvenlik kütüphaneleri ve test örnekleri.
import { example } from "./example-factory.js";

export const week09To13Examples = {
  module_basics: example(
    "examples/week09/module_basics.py",
    "# Kendi modülünü ve standart kütüphaneleri kullanma (Modüler programlama)\nimport math\nimport statistics\n\n\n# Gerçek projede bu fonksiyonlar ayri bir \"ag_araclari.py\" dosyasında durur\n# ve başka bir dosyadan \"from ag_araclari import ortalama_gecikme, risk_etiketi\" ile çağrılır.\ndef ortalama_gecikme(ms_listesi):\n    \"\"\"Ölçülen gecikme değerlerinin ortalamasını ve en yükseğini döndürür.\"\"\"\n    return round(statistics.mean(ms_listesi), 2), max(ms_listesi)\n\n\ndef risk_etiketi(gecikme_ms):\n    if gecikme_ms >= 200:\n        return \"YÜKSEK GECİKME\"\n    if gecikme_ms >= 80:\n        return \"ORTA\"\n    return \"NORMAL\"\n\n\nolcumler = [24, 31, 95, 210, 42, 28]\nort, en_yuksek = ortalama_gecikme(olcumler)\nprint(\"Ölçümler:\", olcumler)\nprint(\"Ortalama (ms):\", ort, \"| En yüksek (ms):\", en_yuksek)\nprint(\"Karekök örnek (math.sqrt(144)):\", math.sqrt(144))\nprint(\"Durum:\", risk_etiketi(en_yuksek))",
    "",
    "Ölçümler: [24, 31, 95, 210, 42, 28]\nOrtalama (ms): 71.67 | En yüksek (ms): 210\nKarekök örnek (math.sqrt(144)): 12.0\nDurum: YÜKSEK GECİKME\n",
    [
      "import math ve import statistics ile Python standart kütüphane modüllerini projeye dahil ederiz.",
      "Modüler yapıda yardımcı fonksiyonlar ayrı .py dosyalarında tutulur ve import ile çağrılır.",
      "risk_etiketi() ve ortalama_gecikme() tek bir sorumluluğa odaklanır.",
    ],
  ),
  ascii_chart_stats: example(
    "examples/week09/ascii_chart_stats.py",
    "# Kütüphane mantığı: Standart Python listesi vs. paket/modül yaklaşımı\n# Not: Google Colab'da aynı işlemi NumPy ile tek satırda (np.mean, np.array) yaparız.\nfrom collections import Counter\n\ngunluk_uyarilar = [12, 19, 7, 25, 14, 30, 18]\ngunler = [\"Pzt\", \"Sal\", \"Çar\", \"Per\", \"Cum\", \"Cmt\", \"Paz\"]\n\ntoplam = sum(gunluk_uyarilar)\nortalama = toplam / len(gunluk_uyarilar)\nen_yogun_gun = gunler[gunluk_uyarilar.index(max(gunluk_uyarilar))]\n\nprint(\"Haftalık toplam uyarı:\", toplam)\nprint(f\"Günlük ortalama: {ortalama:.2f}\")\nprint(\"En yoğun gün:\", en_yogun_gun, f\"({max(gunluk_uyarilar)} uyarı)\")\n\n# Basit metin tabanlı çubuk grafik (her ortamda çalışır)\nprint(\"\\nBasit Sütun Grafiği (Terminal):\")\nfor gun, sayi in zip(gunler, gunluk_uyarilar):\n    cubuk = \"#\" * sayi\n    print(f\"{gun}: {cubuk} ({sayi})\")\n\nolay_turleri = Counter([\"SSH\", \"HTTP\", \"SSH\", \"DNS\", \"SSH\", \"HTTP\"])\nprint(\"\\nOlay dağılımı:\", dict(olay_turleri))",
    "",
    "Haftalık toplam uyarı: 125\nGünlük ortalama: 17.86\nEn yoğun gün: Cmt (30 uyarı)\n\nBasit Sütun Grafiği (Terminal):\nPzt: ############ (12)\nSal: ################### (19)\nÇar: ####### (7)\nPer: ######################### (25)\nCum: ############## (14)\nCmt: ############################## (30)\nPaz: ################## (18)\n\nOlay dağılımı: {'SSH': 3, 'HTTP': 2, 'DNS': 1}\n",
    [
      "sum(), len(), max() ve Counter ile veri özeti çıkarılır.",
      "zip(gunler, gunluk_uyarilar) iki listeyi eleman eleman eşler.",
      "Terminalde '#' karakteri tekrar edilerek basit bir sütun grafiği çizilir; Google Colab'da aynı veri matplotlib ile grafiğe dökülür.",
    ],
  ),
  popular_libraries_demo: example(
    "examples/week09/popular_libraries_demo.py",
    "# Python'un en çok kullanılan standart kütüphaneleri tek uygulamada\nimport json\nimport re\nfrom collections import Counter\nfrom datetime import datetime\n\nham_olaylar = [\n    \"2026-12-08 09:00 | user=ayse | ip=192.168.1.10 | durum=OK\",\n    \"2026-12-08 09:02 | user=ali | ip=203.0.113.45 | durum=FAIL\",\n    \"2026-12-08 09:03 | user=ali | ip=203.0.113.45 | durum=FAIL\",\n    \"2026-12-08 09:05 | user=zeynep | ip=10.0.0.15 | durum=OK\",\n]\n\n# 1) re (Regex): metin içinden IP adreslerini otomatik ayıkla\nipler = []\ndurumlar = Counter()\n\nfor satir in ham_olaylar:\n    ip_eslesme = re.search(r\"\\b\\d+\\.\\d+\\.\\d+\\.\\d+\\b\", satir)\n    if ip_eslesme:\n        ipler.append(ip_eslesme.group())\n    durum = satir.split(\"durum=\")[-1]\n    durumlar[durum] += 1\n\n# 2) datetime + json: yapılandırılmış özet raporu üret\nrapor = {\n    \"tarih\": datetime(2026, 12, 8, 9, 10).strftime(\"%Y-%m-%d %H:%M\"),\n    \"toplam_kayit\": len(ham_olaylar),\n    \"durum_ozeti\": dict(durumlar),\n    \"benzersiz_ipler\": sorted(set(ipler)),\n}\n\nprint(\"JSON Çıktısı:\")\nprint(json.dumps(rapor, indent=2, ensure_ascii=False))",
    "",
    "JSON Çıktısı:\n{\n  \"tarih\": \"2026-12-08 09:10\",\n  \"toplam_kayit\": 4,\n  \"durum_ozeti\": {\n    \"OK\": 2,\n    \"FAIL\": 2\n  },\n  \"benzersiz_ipler\": [\n    \"10.0.0.15\",\n    \"192.168.1.10\",\n    \"203.0.113.45\"\n  ]\n}\n",
    [
      "re.search() ile metin içindeki IPv4 adresleri düzenli ifadeyle ayıklanır.",
      "collections.Counter olay durumlarını (OK / FAIL) otomatik sayar.",
      "datetime ve json modülleri ile standart tarihli ve okunabilir JSON raporu üretilir.",
    ],
  ),
  web_form_validation: example(
    "examples/week10/web_form_validation.py",
    "# Web formu doğrulama mantığı (Python tarafı simülasyonu)\n# Tarayıcıdaki JavaScript kontrolü kullanıcıya hız kazandırır;\n# sunucudaki Python kontrolü ise gerçek güvenliği sağlar.\ndef form_dogrula(kullanici_adi, eposta, mesaj):\n    hatalar = []\n    kullanici_adi = kullanici_adi.strip()\n    eposta = eposta.strip()\n    mesaj = mesaj.strip()\n\n    if len(kullanici_adi) < 3:\n        hatalar.append(\"Kullanıcı adı en az 3 karakter olmalıdır.\")\n    if \"@\" not in eposta or \".\" not in eposta.split(\"@\")[-1]:\n        hatalar.append(\"Geçerli bir e-posta adresi giriniz.\")\n    if \"<script>\" in mesaj.lower():\n        hatalar.append(\"Mesaj içinde izin verilmeyen HTML etiketi var.\")\n    return hatalar\n\n\nornekler = [\n    (\"ayse\", \"ayse@ornek.edu.tr\", \"Merhaba, raporu yükledim.\"),\n    (\"al\", \"yanlis-posta\", \"<script>alert(1)</script>\"),\n]\nfor ad, posta, msj in ornekler:\n    sonuc = form_dogrula(ad, posta, msj)\n    if not sonuc:\n        print(f\"KABUL ({ad}): Form doğrulandı.\")\n    else:\n        print(f\"RED   ({ad}):\", \" | \".join(sonuc))",
    "",
    "KABUL (ayse): Form doğrulandı.\nRED   (al): Kullanıcı adı en az 3 karakter olmalıdır. | Geçerli bir e-posta adresi giriniz. | Mesaj içinde izin verilmeyen HTML etiketi var.\n",
    [
      "strip() baştaki ve sondaki gereksiz boşlukları temizler.",
      "Kullanıcı adı uzunluğu, e-posta biçimi ve <script> etiketi kontrolü yapılır.",
      "Tarayıcıdaki JavaScript doğrulaması kullanıcıya hız verir; sunucudaki Python doğrulaması ise gerçek güvenliği sağlar.",
    ],
  ),
  local_folder_create: example(
    "examples/week10/local_folder_create.py",
    "# Kendi bilgisayarında çalışma dizininde klasör açıp dosya yazma\n# Not: Yerel Python'da doğrudan bilgisayarınıza, Colab'da ise konteynere/Drive'a yazar.\nfrom pathlib import Path\n\nhedef_klasor = Path(\"bgt_ornek_klasor\")\nhedef_klasor.mkdir(parents=True, exist_ok=True)\n\ndosya = hedef_klasor / \"guvenlik_notu.txt\"\ndosya.write_text(\n    \"Bu dosya Python ile otomatik oluşturuldu.\\nKlasör: bgt_ornek_klasor\\n\",\n    encoding=\"utf-8\",\n)\n\nprint(\"Klasör adı :\", hedef_klasor.name)\nprint(\"Dosya yolu :\", dosya.as_posix())\nprint(\"Dosya var mı?:\", dosya.exists())\nprint(\"İçerik:\\n\" + dosya.read_text(encoding=\"utf-8\").strip())",
    "",
    "Klasör adı : bgt_ornek_klasor\nDosya yolu : bgt_ornek_klasor/guvenlik_notu.txt\nDosya var mı?: True\nİçerik:\nBu dosya Python ile otomatik oluşturuldu.\nKlasör: bgt_ornek_klasor\n",
    [
      "Path.cwd() / 'bgt_ornek_klasor' ile çalışma dizininde taşınabilir bir klasör yolu oluşturulur.",
      "mkdir(parents=True, exist_ok=True) klasör yoksa oluşturur, varsa hata vermez.",
      "Yerel Python'da doğrudan bilgisayarınıza yazar; Google Colab'da ise uzak konteynerde oluşturur.",
    ],
  ),
  search_comparison: example(
    "examples/week11/search_comparison.py",
    "# Doğrusal Arama (Linear Search) vs İkili Arama (Binary Search) adım karşılaştırması\ndef dogrusal_arama(liste, hedef):\n    adim = 0\n    for i, deger in enumerate(liste):\n        adim += 1\n        if deger == hedef:\n            return i, adim\n    return -1, adim\n\n\ndef ikili_arama(sirali_liste, hedef):\n    sol = 0\n    sag = len(sirali_liste) - 1\n    adim = 0\n    while sol <= sag:\n        adim += 1\n        orta = (sol + sag) // 2\n        if sirali_liste[orta] == hedef:\n            return orta, adim\n        if sirali_liste[orta] < hedef:\n            sol = orta + 1\n        else:\n            sag = orta - 1\n    return -1, adim\n\n\nportlar = list(range(1, 1025))  # 1..1024 arası sıralı port listesi\naranan = 999\n\nind1, adim1 = dogrusal_arama(portlar, aranan)\nind2, adim2 = ikili_arama(portlar, aranan)\n\nprint(f\"Liste boyutu: {len(portlar)} eleman | Aranan: {aranan}\")\nprint(f\"Doğrusal arama -> indeks: {ind1}, adım sayısı: {adim1}\")\nprint(f\"İkili arama    -> indeks: {ind2}, adım sayısı: {adim2}\")\nprint(f\"Hız kazancı    : {adim1 / adim2:.1f}x daha az adım\")",
    "",
    "Liste boyutu: 1024 eleman | Aranan: 999\nDoğrusal arama -> indeks: 998, adım sayısı: 999\nİkili arama    -> indeks: 998, adım sayısı: 10\nHız kazancı    : 99.9x daha az adım\n",
    [
      "Doğrusal arama en kötü durumda listedeki tüm elemanlara (N adım) bakar.",
      "İkili arama (binary search) her adımda arama alanını yarıya böler (log2(N) adım).",
      "1024 elemanlık sıralı listede ikili arama en fazla ~10 adımda sonuca ulaşır.",
    ],
  ),
  sorting_basics: example(
    "examples/week11/sorting_basics.py",
    "# Basit Sıralama (Bubble Sort) ve Python'un yerleşik sorted() fonksiyonu\ndef kabarcik_sirala(sayilar):\n    liste = list(sayilar)  # Orijinal listeyi bozmamak için kopya al\n    karsilastirma = 0\n    n = len(liste)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            karsilastirma += 1\n            if liste[j] > liste[j + 1]:\n                liste[j], liste[j + 1] = liste[j + 1], liste[j]\n    return liste, karsilastirma\n\n\ngecikmeler = [120, 15, 88, 42, 230, 9, 64]\nsirali, adim = kabarcik_sirala(gecikmeler)\n\nprint(\"Orijinal:\", gecikmeler)\nprint(\"Sıralı  :\", sirali)\nprint(\"Karşılaştırma sayısı:\", adim)\nprint(\"Python sorted() ile :\", sorted(gecikmeler))",
    "",
    "Orijinal: [120, 15, 88, 42, 230, 9, 64]\nSıralı  : [9, 15, 42, 64, 88, 120, 230]\nKarşılaştırma sayısı: 21\nPython sorted() ile : [9, 15, 42, 64, 88, 120, 230]\n",
    [
      "Kabarcık sıralama (Bubble Sort) yan yana elemanları karşılaştırarak yer değiştirir; maliyeti O(n²)'dir.",
      "list(sayilar) ile kopya alınarak orijinal verinin bozulması önlenir.",
      "Gerçek projelerde Python'un C tabanlı hızlı Timsort algoritmasını kullanan sorted() fonksiyonu tercih edilir.",
    ],
  ),
  secrets_token_gen: example(
    "examples/week12/secrets_token_gen.py",
    "# secrets kütüphanesi: Kriptografik olarak güvenli parola ve token üretimi\n# Neden random değil? random modülü tahmin edilebilir (Pseudo-RNG);\n# secrets modülü işletim sisteminin kriptografik rastgele kaynağını kullanır.\nimport secrets\nimport string\n\n\ndef guvenli_parola_uret(uzunluk=12):\n    karakterler = string.ascii_letters + string.digits + \"!@#$%\"\n    # En az bir büyük, bir küçük, bir rakam ve bir sembol garantisi\n    zorunlu = [\n        secrets.choice(string.ascii_uppercase),\n        secrets.choice(string.ascii_lowercase),\n        secrets.choice(string.digits),\n        secrets.choice(\"!@#$%\"),\n    ]\n    kalan = [secrets.choice(karakterler) for _ in range(uzunluk - len(zorunlu))]\n    tum = zorunlu + kalan\n    # Sabit seed kullanmadan karıştır\n    sonuc = []\n    while tum:\n        secilen = secrets.choice(tum)\n        tum.remove(secilen)\n        sonuc.append(secilen)\n    return \"\".join(sonuc)\n\n\nparola = guvenli_parola_uret(12)\napi_token = secrets.token_hex(16)      # 32 karakterlik hex API anahtarı\noturum_kodu = secrets.token_urlsafe(12)\n\nprint(\"Üretilen Parola Uzunluğu:\", len(parola))\nprint(\"Rakam içeriyor mu?      :\", any(c.isdigit() for c in parola))\nprint(\"API Token Uzunluğu      :\", len(api_token), \"karakter\")\nprint(\"URL Güvenli Oturum Kodu :\", len(oturum_kodu), \"karakter\")",
    "",
    "Üretilen Parola Uzunluğu: 12\nRakam içeriyor mu?      : True\nAPI Token Uzunluğu      : 32 karakter\nURL Güvenli Oturum Kodu : 16 karakter\n",
    [
      "secrets modülü tahmin edilemeyen kriptografik rastgele değerler üretir (random yerine kullanılır).",
      "token_hex(16) ve token_urlsafe(12) API anahtarı ve oturum kimliği üretimi için standarttır.",
      "Parolalarda en az bir büyük harf, küçük harf, rakam ve sembol bulunması garanti edilir.",
    ],
  ),
  hashlib_hmac_demo: example(
    "examples/week12/hashlib_hmac_demo.py",
    "# hashlib ve hmac: Veri bütünlüğü (hash) ve tuzlanmış (salted) parola saklama\nimport hashlib\nimport hmac\n\n\ndef sha256_ozet(veri):\n    return hashlib.sha256(veri.encode(\"utf-8\")).hexdigest()\n\n\ndef parola_ozetle(parola, tuz):\n    # Gerçek sistemlerde her kullanıcı için rastgele tuz (salt) üretilir.\n    return hashlib.pbkdf2_hmac(\n        \"sha256\", parola.encode(\"utf-8\"), tuz.encode(\"utf-8\"), 100_000\n    ).hex()\n\n\n# 1) Dosya / mesaj bütünlüğü kontrolü\norijinal = \"GUVENLIK_RAPORU_V1\"\ndegismis = \"GUVENLIK_RAPORU_V2\"\nprint(\"Orijinal SHA-256:\", sha256_ozet(orijinal)[:24] + \"...\")\nprint(\"Değişmiş SHA-256:\", sha256_ozet(degismis)[:24] + \"...\")\nprint(\"Bütünlük aynı mı?:\", sha256_ozet(orijinal) == sha256_ozet(degismis))\n\n# 2) Sabit zamanlı karşılaştırma (timing attack koruması)\ntuz = \"bgt_rastgele_tuz_01\"\nkayitli_ozet = parola_ozetle(\"GucluParola!2026\", tuz)\ndogru_mu = hmac.compare_digest(kayitli_ozet, parola_ozetle(\"GucluParola!2026\", tuz))\nyanlis_mi = hmac.compare_digest(kayitli_ozet, parola_ozetle(\"YanlisParola\", tuz))\n\nprint(\"Doğru parola eşleşti mi? :\", dogru_mu)\nprint(\"Yanlış parola eşleşti mi?:\", yanlis_mi)",
    "",
    "Orijinal SHA-256: cf4cc866c7151264351bf80e...\nDeğişmiş SHA-256: ad0ea758174bbc9a115fb1c9...\nBütünlük aynı mı?: False\nDoğru parola eşleşti mi? : True\nYanlış parola eşleşti mi?: False\n",
    [
      "hashlib.sha256() tek yönlü özet üretir; verideki 1 karakterlik değişiklik özeti tamamen değiştirir.",
      "pbkdf2_hmac() parolaları tuz (salt) ve 100.000 tekrar ile yavaşlatarak kaba kuvvet saldırılarını zorlaştırır.",
      "hmac.compare_digest() zamanlama saldırılarına (timing attack) karşı sabit sürede karşılaştırma yapar.",
    ],
  ),
  security_libs_trio: example(
    "examples/week12/security_libs_trio.py",
    "# ipaddress, base64 ve html: Ağ doğrulama, kodlama ve XSS koruması\nimport base64\nimport html\nimport ipaddress\n\n# 1) ipaddress: IP doğrulama ve iç/dış ağ ayrımı\nic_ag = ipaddress.ip_network(\"192.168.1.0/24\")\nfor aday in [\"192.168.1.45\", \"8.8.8.8\", \"999.10.1.1\"]:\n    try:\n        ip = ipaddress.ip_address(aday)\n        icerde = ip in ic_ag\n        print(f\"IP {aday:<13} -> geçerli | özel ağ mı?: {ip.is_private} | iç ağda mı?: {icerde}\")\n    except ValueError:\n        print(f\"IP {aday:<13} -> GEÇERSİZ IP!\")\n\n# 2) base64: şifreleme DEĞİL, veri taşıma kodlamasıdır (herkes çözebilir!)\nmetin = \"kullanici=ayse&rol=analist\"\nkodlu = base64.b64encode(metin.encode(\"utf-8\")).decode(\"ascii\")\ncozulen = base64.b64decode(kodlu.encode(\"ascii\")).decode(\"utf-8\")\nprint(\"Base64 kodlu :\", kodlu)\nprint(\"Base64 çözük :\", cozulen)\n\n# 3) html.escape: XSS saldırılarına karşı kullanıcı girdisini zararsızlaştırma\nsaldiri_girdisi = '<script>alert(\"XSS\")</script>'\nguvenli_cikti = html.escape(saldiri_girdisi)\nprint(\"XSS kaçışı   :\", guvenli_cikti)",
    "",
    "IP 192.168.1.45  -> geçerli | özel ağ mı?: True | iç ağda mı?: True\nIP 8.8.8.8       -> geçerli | özel ağ mı?: False | iç ağda mı?: False\nIP 999.10.1.1    -> GEÇERSİZ IP!\nBase64 kodlu : a3VsbGFuaWNpPWF5c2Umcm9sPWFuYWxpc3Q=\nBase64 çözük : kullanici=ayse&rol=analist\nXSS kaçışı   : &lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;\n",
    [
      "ipaddress modülü IP adreslerinin geçerliliğini, özel ağda (private) ve belirli bir alt ağda olup olmadığını kontrol eder.",
      "base64 bir şifreleme değil, veri taşıma kodlamasıdır; gizlilik sağlamaz.",
      "html.escape() < ve > karakterlerini güvenli HTML varlıklarına çevirerek XSS saldırılarını önler.",
    ],
  ),
  unittest_basics: example(
    "examples/week13/unittest_basics.py",
    "# assert ve unittest ile birim test (unit test) yazma\nimport unittest\n\n\ndef port_gecerli_mi(port):\n    if not isinstance(port, int) or isinstance(port, bool):\n        return False\n    return 1 <= port <= 65535\n\n\n# 1) Hızlı assert kontrolleri (hatalıysa AssertionError fırlatır)\nassert port_gecerli_mi(80) is True\nassert port_gecerli_mi(65535) is True\nassert port_gecerli_mi(0) is False\nassert port_gecerli_mi(\"80\") is False\n\n\n# 2) Yapılandırılmış unittest sınıfı\nclass TestPortDogrulama(unittest.TestCase):\n    def test_normal_portlar(self):\n        self.assertTrue(port_gecerli_mi(22))\n        self.assertTrue(port_gecerli_mi(443))\n\n    def test_sinir_degerleri(self):\n        self.assertTrue(port_gecerli_mi(1))\n        self.assertFalse(port_gecerli_mi(0))\n        self.assertFalse(port_gecerli_mi(65536))\n\n    def test_gecersiz_turler(self):\n        self.assertFalse(port_gecerli_mi(\"443\"))\n        self.assertFalse(port_gecerli_mi(True))\n\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPortDogrulama)\nsonuc = unittest.TextTestRunner(verbosity=2).run(suite)\nprint(\"Tüm testler başarılı mı?:\", sonuc.wasSuccessful())",
    "",
    "Tüm testler başarılı mı?: True\n",
    [
      "assert ifadesi beklenen koşul sağlanmazsa AssertionError fırlatır.",
      "unittest.TestCase normal, sınır (1, 0, 65536) ve geçersiz tür (True, '443') testlerini düzenli sınıflarda toplar.",
      "isinstance(True, int) Python'da True olduğu için bool kontrolü ayrıca yapılmalıdır.",
    ],
  ),
  debugging_edge_case: example(
    "examples/week13/debugging_edge_case.py",
    "# Hata ayıklama (Debugging): Mantık hatasını adım adım bulma ve testle düzeltme\ndef hatali_ortalama(notlar):\n    # HATA ÖRNEĞİ: Boş liste geldiğinde ZeroDivisionError verir!\n    return sum(notlar) / len(notlar)\n\n\ndef duzeltilmis_ortalama(notlar):\n    if not notlar:   # Guard clause: boş liste sınır durumunu koru\n        return 0.0\n    return round(sum(notlar) / len(notlar), 2)\n\n\nprint(\"Normal liste:\", duzeltilmis_ortalama([70, 85, 90]))\nprint(\"Boş liste   :\", duzeltilmis_ortalama([]))\n\ntry:\n    hatali_ortalama([])\nexcept ZeroDivisionError:\n    print(\"Yakalanan hata: Boş listede hatali_ortalama() ZeroDivisionError verdi!\")\n\nassert duzeltilmis_ortalama([]) == 0.0\nassert duzeltilmis_ortalama([100, 50]) == 75.0\nprint(\"Doğrulama testleri geçti.\")",
    "",
    "Normal liste: 81.67\nBoş liste   : 0.0\nYakalanan hata: Boş listede hatali_ortalama() ZeroDivisionError verdi!\nDoğrulama testleri geçti.\n",
    [
      "Boş liste [] verildiğinde len(notlar) sıfır olduğu için ZeroDivisionError oluşur.",
      "if not notlar: erken çıkış (guard clause) eklenerek sınır durum hatası giderilir.",
      "Hata düzeltildikten sonra aynı hatanın tekrar etmemesi için assert/birim test yazılır.",
    ],
  ),
};
