# Kişisel Kasa

Çevrimdışı çalışan, şifreli kişisel kasa uygulaması (React, TypeScript, Vite, Capacitor, SQLite/SQLCipher).
Sürüm: bkz. `package.json`. **Durum: gerçek cihaz testleri tamamlanmadı; yayına hazır değildir.**

## Belgeler
- [Kurulum ve Windows'ta çalıştırma](docs/KURULUM.md)
- [Android derleme](docs/ANDROID-DERLEME.md) | [iOS derleme (Mac gerekir)](docs/IOS-DERLEME.md)
- [Kullanıcı rehberi](docs/KULLANICI-REHBERI.md)
- [Veri envanteri](docs/VERI-ENVANTERI.md) | [Gizlilik taslağı](docs/GIZLILIK-POLITIKASI-TASLAK.md) | [Kullanım koşulları taslağı](docs/KULLANIM-KOSULLARI-TASLAK.md)
- [Mağaza kontrol listesi](docs/MAGAZA-KONTROL-LISTESI.md)
- [Test raporu](QA-RAPORU.md) | [Güvenlik raporu](GUVENLIK.md) | [Yedek biçimi](YEDEKLEME.md)

## Yapı
`src/modules/<modül>/` ekranlar ve tanımlar, `src/modules/registry.ts` merkezi kayıt, `src/components/` ortak arayüz,
`src/services/` veri, güvenlik ve cihaz servisleri, `src/services/db/migrations.ts` veritabanı sürümleri,
`src/utils/` saf mantık, `tests/` testler, `scripts/` sürüm ve yerel proje betikleri, `assets/` simgeler.

Yeni modül: `src/modules/yeni/index.ts` oluşturup `registry.ts` listesine ekleyin.
Veritabanı değişikliği: yayınlanmış migration değiştirilmez; yeni sürüm eklenir.
