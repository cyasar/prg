# Doğrusal Arama (Linear Search) vs İkili Arama (Binary Search) adım karşılaştırması
def dogrusal_arama(liste, hedef):
    adim = 0
    for i, deger in enumerate(liste):
        adim += 1
        if deger == hedef:
            return i, adim
    return -1, adim


def ikili_arama(sirali_liste, hedef):
    sol = 0
    sag = len(sirali_liste) - 1
    adim = 0
    while sol <= sag:
        adim += 1
        orta = (sol + sag) // 2
        if sirali_liste[orta] == hedef:
            return orta, adim
        if sirali_liste[orta] < hedef:
            sol = orta + 1
        else:
            sag = orta - 1
    return -1, adim


portlar = list(range(1, 1025))  # 1..1024 arası sıralı port listesi
aranan = 999

ind1, adim1 = dogrusal_arama(portlar, aranan)
ind2, adim2 = ikili_arama(portlar, aranan)

print(f"Liste boyutu: {len(portlar)} eleman | Aranan: {aranan}")
print(f"Doğrusal arama -> indeks: {ind1}, adım sayısı: {adim1}")
print(f"İkili arama    -> indeks: {ind2}, adım sayısı: {adim2}")
print(f"Hız kazancı    : {adim1 / adim2:.1f}x daha az adım")
