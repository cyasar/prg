# Python'un en çok kullanılan standart kütüphaneleri tek uygulamada
import json
import re
from collections import Counter
from datetime import datetime

ham_olaylar = [
    "2026-12-08 09:00 | user=ayse | ip=192.168.1.10 | durum=OK",
    "2026-12-08 09:02 | user=ali | ip=203.0.113.45 | durum=FAIL",
    "2026-12-08 09:03 | user=ali | ip=203.0.113.45 | durum=FAIL",
    "2026-12-08 09:05 | user=zeynep | ip=10.0.0.15 | durum=OK",
]

# 1) re (Regex): metin içinden IP adreslerini otomatik ayıkla
ipler = []
durumlar = Counter()

for satir in ham_olaylar:
    ip_eslesme = re.search(r"\b\d+\.\d+\.\d+\.\d+\b", satir)
    if ip_eslesme:
        ipler.append(ip_eslesme.group())
    durum = satir.split("durum=")[-1]
    durumlar[durum] += 1

# 2) datetime + json: yapılandırılmış özet raporu üret
rapor = {
    "tarih": datetime(2026, 12, 8, 9, 10).strftime("%Y-%m-%d %H:%M"),
    "toplam_kayit": len(ham_olaylar),
    "durum_ozeti": dict(durumlar),
    "benzersiz_ipler": sorted(set(ipler)),
}

print("JSON Çıktısı:")
print(json.dumps(rapor, indent=2, ensure_ascii=False))
