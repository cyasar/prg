# Hafta 13: Debugging, test ve kod inceleme

Python 3 dışında paket gerekmez. Önce kodu oku ve çıktıyı tahmin et.

Depo kökünde Windows için:

```sh
py examples/week13/unittest_basics.py
```

macOS/Linux için py yerine python3 kullan. Her input sorusunu terminalde sırayla yanıtla.

- [unittest_basics.py](unittest_basics.py): assert ifadesi beklenen koşul sağlanmazsa AssertionError fırlatır.
- [debugging_edge_case.py](debugging_edge_case.py): Boş liste [] verildiğinde len(notlar) sıfır olduğu için ZeroDivisionError oluşur.

Örneklerde belirtilen normal girdi biçimini kullan. abc gibi girdiler bazı örneklerde bilerek yönetilmez; hata türünü gözlemlemek dersin parçasıdır. Sayısal biçim ile geçerli değer aralığı farklıdır. Not eşiği ve yaş kategorileri yalnızca eğitim örneğidir. Gerçek parola veya kişisel veri kullanma.
