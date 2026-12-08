# secrets kütüphanesi: Kriptografik olarak güvenli parola ve token üretimi
# Neden random değil? random modülü tahmin edilebilir (Pseudo-RNG);
# secrets modülü işletim sisteminin kriptografik rastgele kaynağını kullanır.
import secrets
import string


def guvenli_parola_uret(uzunluk=12):
    karakterler = string.ascii_letters + string.digits + "!@#$%"
    # En az bir büyük, bir küçük, bir rakam ve bir sembol garantisi
    zorunlu = [
        secrets.choice(string.ascii_uppercase),
        secrets.choice(string.ascii_lowercase),
        secrets.choice(string.digits),
        secrets.choice("!@#$%"),
    ]
    kalan = [secrets.choice(karakterler) for _ in range(uzunluk - len(zorunlu))]
    tum = zorunlu + kalan
    # Sabit seed kullanmadan karıştır
    sonuc = []
    while tum:
        secilen = secrets.choice(tum)
        tum.remove(secilen)
        sonuc.append(secilen)
    return "".join(sonuc)


parola = guvenli_parola_uret(12)
api_token = secrets.token_hex(16)      # 32 karakterlik hex API anahtarı
oturum_kodu = secrets.token_urlsafe(12)

print("Üretilen Parola Uzunluğu:", len(parola))
print("Rakam içeriyor mu?      :", any(c.isdigit() for c in parola))
print("API Token Uzunluğu      :", len(api_token), "karakter")
print("URL Güvenli Oturum Kodu :", len(oturum_kodu), "karakter")
