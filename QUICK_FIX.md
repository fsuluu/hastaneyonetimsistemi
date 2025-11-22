# ⚠️ HIZLI ÇÖZÜM: Network Error

## Sorun
Rails backend çalışıyor ama CORS değişikliği henüz yüklenmedi.

## Çözüm (3 Adım)

### 1️⃣ Rails Sunucusunu Yeniden Başlatın

**Mevcut Rails sürecini durdurun:**
- Terminal'de Rails çalışıyorsa: `Ctrl+C` ile durdurun
- Veya PowerShell'de:
```powershell
Get-Process -Name ruby | Stop-Process -Force
```

**Rails'i yeniden başlatın:**
```bash
cd C:\Users\fatma\Desktop\sinif3\yazilimgerceklemevetest\hastaneyonetimsistemi
rails s -p 3000
```

### 2️⃣ Frontend'in Çalıştığından Emin Olun
```bash
cd C:\Users\fatma\Desktop\sinif3\yazilimgerceklemevetest\hastaneyonetimsistemi\frontend
npm run dev
```

### 3️⃣ Cypress'i Tekrar Çalıştırın
```bash
cd C:\Users\fatma\Desktop\sinif3\yazilimgerceklemevetest\hastaneyonetimsistemi\frontend
npx cypress run
```

## Test: Backend CORS Çalışıyor mu?

Tarayıcınızda Developer Console'u açın (F12) ve şunu çalıştırın:
```javascript
fetch('http://localhost:3000/doctors')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
```

Eğer CORS hatası alırsanız → Rails yeniden başlatılmadı
Eğer JSON dönerse → CORS çalışıyor ✅

## Alternatif: Manuel Test
```bash
curl http://localhost:3000/doctors
```
Bu komut doktorların listesini döndürmelidir.
