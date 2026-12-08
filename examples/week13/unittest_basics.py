# assert ve unittest ile birim test (unit test) yazma
import unittest


def port_gecerli_mi(port):
    if not isinstance(port, int) or isinstance(port, bool):
        return False
    return 1 <= port <= 65535


# 1) Hızlı assert kontrolleri (hatalıysa AssertionError fırlatır)
assert port_gecerli_mi(80) is True
assert port_gecerli_mi(65535) is True
assert port_gecerli_mi(0) is False
assert port_gecerli_mi("80") is False


# 2) Yapılandırılmış unittest sınıfı
class TestPortDogrulama(unittest.TestCase):
    def test_normal_portlar(self):
        self.assertTrue(port_gecerli_mi(22))
        self.assertTrue(port_gecerli_mi(443))

    def test_sinir_degerleri(self):
        self.assertTrue(port_gecerli_mi(1))
        self.assertFalse(port_gecerli_mi(0))
        self.assertFalse(port_gecerli_mi(65536))

    def test_gecersiz_turler(self):
        self.assertFalse(port_gecerli_mi("443"))
        self.assertFalse(port_gecerli_mi(True))


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPortDogrulama)
sonuc = unittest.TextTestRunner(verbosity=2).run(suite)
print("Tüm testler başarılı mı?:", sonuc.wasSuccessful())
