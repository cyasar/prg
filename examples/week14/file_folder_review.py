# Final Tekrar: Klasör açma, dosya açma, bilgi yazma, kapama ve temizleme
from pathlib import Path

# 1) Klasör açma
klasor = Path("bgt_final_tekrar")
klasor.mkdir(exist_ok=True)
print("Klasör oluşturuldu mu?:", klasor.exists())

# 2) Klasik open() + write() + close() ile dosya açma, yazma ve kapama
dosya = klasor / "rapor.txt"
f = open(dosya, "w", encoding="utf-8")
f.write("1. Kayıt: Sistem başlatıldı\n")
f.close()                            # Dosya kilidini mutlaka kapat!
print("close() sonrası kapalı mı?:", f.closed)

# 3) with open() ile ekleme ("a") ve otomatik kapama
with open(dosya, "a", encoding="utf-8") as f2:
    f2.write("2. Kayıt: Yedekleme tamamlandı\n")
print("with bloğu çıkışı kapalı mı?:", f2.closed)

# 4) Dosyadan okuma ("r")
with open(dosya, "r", encoding="utf-8") as f3:
    satirlar = f3.read().splitlines()
print("Okunan satır sayısı:", len(satirlar))
for s in satirlar:
    print(" ", s)

# 5) Dosya ve boş klasörü temizleme (kapatma)
dosya.unlink()
klasor.rmdir()
print("Temizlik sonrası klasör var mı?:", klasor.exists())
