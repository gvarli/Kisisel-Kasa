# Güvenlik raporu (son sürüm; cihazda DOĞRULANMADI)

## Mimari
- Rastgele 256 bit ana anahtar, PIN'den PBKDF2-SHA256 (600.000 tur) ile türetilen anahtarla AES-GCM sarılır;
  kayıt Keychain/Keystore destekli güvenli depoda durur. PIN saklanmaz.
- Belge ve fotoğraf dosyaları ana anahtarla AES-256-GCM şifrelenir.
- SQLite, SQLCipher ile ayrı bir rastgele anahtarla şifrelenir. Bu anahtarı eklenti güvenli depoda tutar;
  PIN'e bağlı DEĞİLDİR (veritabanında PIN yalnızca uygulama kapısıdır).
- Biyometri açılırsa ana anahtar, güncel biyometri kaydına bağlı korumalı girişte tutulur.

## Kurtarma
PIN sıfırlama yoktur. Biyometri açıksa kasa onunla açılabilir, ancak PIN değiştirmek eski PIN'i ister.
Aksi halde tek yol "PIN'imi unuttum" ile tüm verileri silmektir.

## Sınırlar
- Kısa PIN, güvenli depo ele geçirilirse denenerek bulunabilir. Deneme sayacı cihaz saatine bağlıdır.
- Rootlu/jailbreak'li cihaza ve açık oturumdaki belleğe karşı koruma yoktur.
- Uygulama değiştirici görüntüsünün gizlenmesi garanti değildir.
- Eski dosyaların şifrelenmesi sırasında uygulama kapanırsa o dosya bozulabilir.
- Dışarıdan güvenlik denetimi yapılmadı.

## Kurulum
- iOS `Info.plist`: `NSFaceIDUsageDescription` ekleyin.
- Android `AndroidManifest.xml`: `android:allowBackup="false"` yapın.

## Cihaz testleri (yapılacak)
PIN kurma/yanlış/değiştirme; Face ID başarılı, başarısız, iptal sonrası PIN; arka plan ve 5 dk boşta kilit;
yeni parmak/yüz ekleyince biyometrinin geçersizleşmesi; yeniden açılışta veri; eski veritabanının şifrelenmesi.

## Aşama 12 eklemeleri
- Üretim derlemesine İçerik Güvenliği Politikası eklenir (yalnızca kendi kaynaklar, dış ağ bağlantısı yok). **PDF önizlemenin bu politikayla çalıştığı cihazda doğrulanmadı.**
- pdf.js'te dinamik kod çalıştırma kapatıldı; pdf.js yalnızca önizleme açılınca yüklenir.
- Android'de yedekleme ve düz metin trafiği kapalı; ayrıntılı günlükler kapalı.
- Bağımlılıklar taranmadı (`npm audit` çalıştırılmadı); eklenti sürümleri internetten doğrulanmadı.
- Dışarıdan güvenlik denetimi yok. Güvenlik iddiaları, cihaz testleri ve bağımsız inceleme olmadan kesin kabul edilmemelidir.
