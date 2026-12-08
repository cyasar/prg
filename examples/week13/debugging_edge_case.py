# Hata ayıklama (Debugging): Mantık hatasını adım adım bulma ve testle düzeltme
def hatali_ortalama(notlar):
    # HATA ÖRNEĞİ: Boş liste geldiğinde ZeroDivisionError verir!
    return sum(notlar) / len(notlar)


def duzeltilmis_ortalama(notlar):
    if not notlar:   # Guard clause: boş liste sınır durumunu koru
        return 0.0
    return round(sum(notlar) / len(notlar), 2)


print("Normal liste:", duzeltilmis_ortalama([70, 85, 90]))
print("Boş liste   :", duzeltilmis_ortalama([]))

try:
    hatali_ortalama([])
except ZeroDivisionError:
    print("Yakalanan hata: Boş listede hatali_ortalama() ZeroDivisionError verdi!")

assert duzeltilmis_ortalama([]) == 0.0
assert duzeltilmis_ortalama([100, 50]) == 75.0
print("Doğrulama testleri geçti.")
