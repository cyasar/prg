# Hafta 8: Dosyalar ve hata yönetimi

Python 3 dışında paket gerekmez. Önce kodu oku ve çıktıyı tahmin et.

Depo kökünde Windows için:

```sh
py examples/week08/file_write_read.py
```

macOS/Linux için py yerine python3 kullan. Her input sorusunu terminalde sırayla yanıtla.

- [file_write_read.py](file_write_read.py): with open(..., 'w', encoding='utf-8') dosyayı açar; blok bitince dosya otomatik kapanır.
- [file_append_audit.py](file_append_audit.py): 'a' (append) modu mevcut kayıtları silmeden dosyanın sonuna ekleme yapar.
- [path_portable.py](path_portable.py): Path('klasor') / 'dosya.txt' yazımı Windows, macOS, Linux ve Colab'da doğru yolu üretir.
- [csv_read_events.py](csv_read_events.py): csv.writer satır listelerini doğru biçimde (virgül, tırnak) dosyaya yazar.
- [csv_summary_report.py](csv_summary_report.py): Girdi dosyası okunur, sözlükte kullanıcı başına toplam ve başarısız olay sayılır.
- [exception_types.py](exception_types.py): Her try bloğu bilerek farklı bir hata türü üretir; except ilgili türü yakalar.
- [try_except_basics.py](try_except_basics.py): try bloğunda int(metin) çalışır; sayı değilse ValueError oluşur ve except bloğuna geçilir.
- [file_not_found_safe.py](file_not_found_safe.py): Ayar dosyası yoksa FileNotFoundError yakalanır ve güvenli varsayılan değerler kullanılır.
- [raise_validation.py](raise_validation.py): raise ValueError('mesaj') kendi doğrulama kuralımız ihlal edildiğinde bilinçli olarak hata üretir.
- [log_file_analyzer.py](log_file_analyzer.py): Dış try dosya hatasını, iç try her satırın biçim hatasını yönetir; bozuk satır tüm analizi durdurmaz.
- [env_detect_colab.py](env_detect_colab.py): import google.colab yalnızca Colab'da başarılıdır; diğer ortamlarda ImportError yakalanır.

Örneklerde belirtilen normal girdi biçimini kullan. abc gibi girdiler bazı örneklerde bilerek yönetilmez; hata türünü gözlemlemek dersin parçasıdır. Sayısal biçim ile geçerli değer aralığı farklıdır. Not eşiği ve yaş kategorileri yalnızca eğitim örneğidir. Gerçek parola veya kişisel veri kullanma.
