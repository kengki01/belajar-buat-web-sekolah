# Perubahan Sistem Upload Foto

## Ringkasan Perubahan

Sistem upload foto di website sekolah telah diubah dari interface web menjadi sistem upload langsung dari program eksternal. Ini memungkinkan upload foto tanpa perlu menggunakan interface web.

## File yang Dihapus/Dimodifikasi

### 1. HTML (index.html)
**Dihapus:**
- Tombol "📸 Kelola Foto" dari header desktop dan mobile
- Modal "Manajemen Foto" lengkap dengan tab system
- Modal "Upload Foto" dengan drag & drop interface
- Semua elemen UI terkait upload foto

### 2. JavaScript (script.js)
**Dihapus:**
- Semua fungsi upload dan manajemen foto
- Drag & drop upload system
- Photo management tab system
- Edit dan delete photo functionality
- LocalStorage photo management

**Dimodifikasi:**
- Photo data sekarang menggunakan data statis
- Sistem membaca foto dari file `photo-data.json` jika ada
- Fallback ke data default jika file tidak ditemukan

## File Baru yang Ditambahkan

### 1. direct-upload.php
- Endpoint untuk menerima upload foto dari program eksternal
- Menerima data JSON dengan base64 image
- Menyimpan foto ke folder `images/`
- Menyimpan metadata ke file `photo-data.json`
- Validasi file type dan size

### 2. photo-uploader.py
- Library Python untuk upload foto
- Mendukung upload single dan multiple photos
- Error handling dan validation
- Contoh penggunaan lengkap

### 3. direct-upload.js
- Library JavaScript untuk upload dari browser
- Mendukung upload dari File, URL, dan Canvas
- Async/await support
- Cross-browser compatibility

### 4. test-upload.py
- Script Python untuk testing upload
- Test berbagai kategori foto
- Error handling dan reporting

### 5. test-upload.bat
- Batch file Windows untuk menjalankan test
- Auto-install dependencies
- User-friendly interface

### 6. test-upload.html
- Interface web untuk testing upload
- Form upload dengan preview
- Contoh kode untuk berbagai bahasa
- Real-time feedback

### 7. requirements.txt
- Dependencies Python yang dibutuhkan
- requests dan Pillow library

### 8. README-UPLOAD.md
- Dokumentasi lengkap sistem upload
- Contoh penggunaan berbagai bahasa
- Troubleshooting guide

## Cara Penggunaan Baru

### Upload dari Python
```python
from photo_uploader import PhotoUploader

uploader = PhotoUploader("http://your-website.com")
result = uploader.upload_photo(
    "path/to/image.jpg",
    "gallery",
    "Kegiatan Sekolah",
    "Deskripsi foto"
)
```

### Upload dari JavaScript
```javascript
const uploader = new DirectPhotoUploader();
const result = await uploader.uploadPhoto(
    fileInput.files[0],
    'gallery',
    'Kegiatan Sekolah',
    'Deskripsi foto'
);
```

### Upload dari Browser Console
```javascript
// Upload dari URL
const uploader = new DirectPhotoUploader();
const result = await uploader.uploadPhoto(
    'https://example.com/image.jpg',
    'gallery',
    'Kegiatan Sekolah'
);
```

## Keuntungan Sistem Baru

1. **Fleksibilitas**: Upload bisa dilakukan dari program apapun
2. **Otomasi**: Bisa diintegrasikan dengan sistem lain
3. **Batch Upload**: Upload multiple foto sekaligus
4. **API-like**: Interface yang konsisten untuk semua bahasa
5. **No UI Dependency**: Tidak perlu interface web

## Struktur File Baru

```
web sekolah/
├── index.html (dimodifikasi)
├── script.js (dimodifikasi)
├── direct-upload.php (baru)
├── photo-uploader.py (baru)
├── direct-upload.js (baru)
├── test-upload.py (baru)
├── test-upload.bat (baru)
├── test-upload.html (baru)
├── requirements.txt (baru)
├── README-UPLOAD.md (baru)
├── images/ (folder untuk foto)
└── photo-data.json (otomatis dibuat)
```

## Testing

1. **Jalankan test Python**: `python test-upload.py`
2. **Jalankan test Windows**: Double-click `test-upload.bat`
3. **Test dari browser**: Buka `test-upload.html`
4. **Test manual**: Gunakan browser console dengan `DirectPhotoUploader`

## Migrasi Data

Jika ada foto yang sudah diupload sebelumnya melalui interface web:
1. Foto akan tetap tersimpan di folder `images/`
2. Data akan tetap ada di localStorage browser
3. Sistem baru akan membaca dari `photo-data.json`
4. Untuk migrasi, export data dari localStorage dan masukkan ke `photo-data.json`

## Troubleshooting

1. **Permission Error**: Pastikan folder `images/` bisa ditulis
2. **File Not Found**: Pastikan `direct-upload.php` ada di root website
3. **JSON Error**: Pastikan data yang dikirim valid JSON
4. **Size Error**: Pastikan foto tidak lebih dari 5MB

## Catatan Penting

- Website akan otomatis menggunakan foto yang diupload melalui sistem baru
- Foto lama dari interface web masih bisa digunakan dengan manual migration
- Sistem baru lebih aman karena validasi dilakukan di server
- Upload bisa dilakukan dari program apapun yang support HTTP POST

