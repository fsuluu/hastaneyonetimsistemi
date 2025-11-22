# Cypress Test Çalıştırma Kılavuzu

## Sorun: Network Error

### Neden
Frontend (Next.js) ve Backend (Rails) arasında CORS (Cross-Origin Resource Sharing) yapılandırması eksikti.

### Çözüm
`config/initializers/cors.rb` dosyasını güncelledim ve CORS'u etkinleştirdim.

## Test Çalıştırma Adımları

### 1. Backend'i Başlatın
```bash
cd hastaneyonetimsistemi
rails s -p 3000
```

**Önemli:** CORS değişikliği için Rails sunucusunu **yeniden başlatmanız** gerekiyor.

### 2. Frontend'i Başlatın
```bash
cd hastaneyonetimsistemi/frontend
npm run dev
```
Frontend artık otomatik olarak port 3001'de çalışacak (package.json'da güncellenmiş).

### 3. Cypress Testlerini Çalıştırın

**Seçenek A: Interaktif Mod (Önerilen)**
```bash
cd hastaneyonetimsistemi/frontend
npm run cypress:open
```
Bu, Cypress GUI'sini açar ve testleri görsel olarak izleyebilirsiniz.

**Seçenek B: Headless Mod**
```bash
cd hastaneyonetimsistemi/frontend
npm run cypress:run
```

## Video Kayıtları
Cypress testleri otomatik olarak video kaydeder:
- Konum: `frontend/cypress/videos/`
- Format: `.mp4`
- Ayar: `cypress.config.js` içinde `video: true` ve `videoCompression: false`

## Beklenen Test Sonucu
✅ Test: "should allow a patient to book an appointment"
- Appointments sayfasına gider
- "New Appointment" butonuna tıklar
- Formu doldurur (Patient ID, Doctor, Date, Time, Reason)
- Randevuyu kaydeder
- Success mesajını doğrular
- Randevunun listede göründüğünü doğrular

## Sorun Giderme

### Backend çalışmıyor mu?
```bash
curl http://localhost:3000/doctors
```
Bu komut doktorların listesini JSON formatında döndürmelidir.

### Frontend çalışmıyor mu?
Tarayıcıda `http://localhost:3001` adresini açın.

### Hala Network Error alıyorsanız
1. Rails sunucusunu **yeniden başlatın** (CORS değişikliği için gerekli)
2. Browser console'da CORS hatası var mı kontrol edin
3. `frontend/src/lib/api.js` dosyasında `baseURL: 'http://localhost:3000'` olduğundan emin olun
