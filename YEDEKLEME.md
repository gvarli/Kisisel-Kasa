# Yedekleme (cihazda doğrulanmadı)

## Dosya biçimi (`.kkyedek`, UTF-8, iki satır)
1. Açık başlık (JSON): `format`, `version` (1), `iterations`, `salt` (16 bayt, Base64)
2. Base64: 12 bayt IV + AES-256-GCM şifreli veri ve doğrulama etiketi

Anahtar: PBKDF2-SHA256, 600.000 tur. Başlık ek doğrulanmış veridir (AAD).
Şifreli içerik (JSON): `schema`, `createdAt`, `tables`, `files`.

## Kapsam
Tüm veritabanı kayıtları, ayarlar, belge ve fotoğraf dosyaları.
Dahil değil: PIN, biyometri, kilit süresi, tema, planlanmış bildirimler (yeniden oluşturulur).

## Geri yükleme
Kayıt silinmez. Aynı kayıt atlanır; çakışmada varsayılan olarak cihazdaki korunur.
Dosyalar yeni adlarla yazılır; veritabanı tek işlemde güncellenir.

## Bulut seçenekleri (hiçbiri seçilmedi)
1. Paylaş menüsünden iCloud Drive, Google Drive vb. içine elle kaydetme: ek geliştirme gerekmez.
2. Otomatik iCloud: yalnızca Apple; ücretli geliştirici hesabı ve ek kod gerekir.
3. Google Drive API: iki platform; Google hesabı, OAuth kurulumu ve ek kod gerekir.
4. Kendi sunucunuz veya nesne depolama: sürekli ücret ve bakım gerekir.
