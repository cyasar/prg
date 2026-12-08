# ipaddress, base64 ve html: Ağ doğrulama, kodlama ve XSS koruması
import base64
import html
import ipaddress

# 1) ipaddress: IP doğrulama ve iç/dış ağ ayrımı
ic_ag = ipaddress.ip_network("192.168.1.0/24")
for aday in ["192.168.1.45", "8.8.8.8", "999.10.1.1"]:
    try:
        ip = ipaddress.ip_address(aday)
        icerde = ip in ic_ag
        print(f"IP {aday:<13} -> geçerli | özel ağ mı?: {ip.is_private} | iç ağda mı?: {icerde}")
    except ValueError:
        print(f"IP {aday:<13} -> GEÇERSİZ IP!")

# 2) base64: şifreleme DEĞİL, veri taşıma kodlamasıdır (herkes çözebilir!)
metin = "kullanici=ayse&rol=analist"
kodlu = base64.b64encode(metin.encode("utf-8")).decode("ascii")
cozulen = base64.b64decode(kodlu.encode("ascii")).decode("utf-8")
print("Base64 kodlu :", kodlu)
print("Base64 çözük :", cozulen)

# 3) html.escape: XSS saldırılarına karşı kullanıcı girdisini zararsızlaştırma
saldiri_girdisi = '<script>alert("XSS")</script>'
guvenli_cikti = html.escape(saldiri_girdisi)
print("XSS kaçışı   :", guvenli_cikti)
