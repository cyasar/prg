# Hafta 12: Güvenli programlama ve güvenlik kütüphaneleri

Python 3 dışında paket gerekmez. Önce kodu oku ve çıktıyı tahmin et.

Depo kökünde Windows için:

```sh
py examples/week12/secrets_token_gen.py
```

macOS/Linux için py yerine python3 kullan. Her input sorusunu terminalde sırayla yanıtla.

- [secrets_token_gen.py](secrets_token_gen.py): secrets modülü tahmin edilemeyen kriptografik rastgele değerler üretir (random yerine kullanılır).
- [hashlib_hmac_demo.py](hashlib_hmac_demo.py): hashlib.sha256() tek yönlü özet üretir; verideki 1 karakterlik değişiklik özeti tamamen değiştirir.
- [security_libs_trio.py](security_libs_trio.py): ipaddress modülü IP adreslerinin geçerliliğini, özel ağda (private) ve belirli bir alt ağda olup olmadığını kontrol eder.

Örneklerde belirtilen normal girdi biçimini kullan. abc gibi girdiler bazı örneklerde bilerek yönetilmez; hata türünü gözlemlemek dersin parçasıdır. Sayısal biçim ile geçerli değer aralığı farklıdır. Not eşiği ve yaş kategorileri yalnızca eğitim örneğidir. Gerçek parola veya kişisel veri kullanma.
