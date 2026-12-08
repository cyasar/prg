# Basit Sıralama (Bubble Sort) ve Python'un yerleşik sorted() fonksiyonu
def kabarcik_sirala(sayilar):
    liste = list(sayilar)  # Orijinal listeyi bozmamak için kopya al
    karsilastirma = 0
    n = len(liste)
    for i in range(n):
        for j in range(0, n - i - 1):
            karsilastirma += 1
            if liste[j] > liste[j + 1]:
                liste[j], liste[j + 1] = liste[j + 1], liste[j]
    return liste, karsilastirma


gecikmeler = [120, 15, 88, 42, 230, 9, 64]
sirali, adim = kabarcik_sirala(gecikmeler)

print("Orijinal:", gecikmeler)
print("Sıralı  :", sirali)
print("Karşılaştırma sayısı:", adim)
print("Python sorted() ile :", sorted(gecikmeler))
