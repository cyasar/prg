# Kendi bilgisayarında çalışma dizininde klasör açıp dosya yazma
# Not: Yerel Python'da doğrudan bilgisayarınıza, Colab'da ise konteynere/Drive'a yazar.
from pathlib import Path

hedef_klasor = Path("bgt_ornek_klasor")
hedef_klasor.mkdir(parents=True, exist_ok=True)

dosya = hedef_klasor / "guvenlik_notu.txt"
dosya.write_text(
    "Bu dosya Python ile otomatik oluşturuldu.\nKlasör: bgt_ornek_klasor\n",
    encoding="utf-8",
)

print("Klasör adı :", hedef_klasor.name)
print("Dosya yolu :", dosya.as_posix())
print("Dosya var mı?:", dosya.exists())
print("İçerik:\n" + dosya.read_text(encoding="utf-8").strip())
