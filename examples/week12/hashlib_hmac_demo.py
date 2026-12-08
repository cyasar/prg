# hashlib ve hmac: Veri bütünlüğü (hash) ve tuzlanmış (salted) parola saklama
import hashlib
import hmac


def sha256_ozet(veri):
    return hashlib.sha256(veri.encode("utf-8")).hexdigest()


def parola_ozetle(parola, tuz):
    # Gerçek sistemlerde her kullanıcı için rastgele tuz (salt) üretilir.
    return hashlib.pbkdf2_hmac(
        "sha256", parola.encode("utf-8"), tuz.encode("utf-8"), 100_000
    ).hex()


# 1) Dosya / mesaj bütünlüğü kontrolü
orijinal = "GUVENLIK_RAPORU_V1"
degismis = "GUVENLIK_RAPORU_V2"
print("Orijinal SHA-256:", sha256_ozet(orijinal)[:24] + "...")
print("Değişmiş SHA-256:", sha256_ozet(degismis)[:24] + "...")
print("Bütünlük aynı mı?:", sha256_ozet(orijinal) == sha256_ozet(degismis))

# 2) Sabit zamanlı karşılaştırma (timing attack koruması)
tuz = "bgt_rastgele_tuz_01"
kayitli_ozet = parola_ozetle("GucluParola!2026", tuz)
dogru_mu = hmac.compare_digest(kayitli_ozet, parola_ozetle("GucluParola!2026", tuz))
yanlis_mi = hmac.compare_digest(kayitli_ozet, parola_ozetle("YanlisParola", tuz))

print("Doğru parola eşleşti mi? :", dogru_mu)
print("Yanlış parola eşleşti mi?:", yanlis_mi)
