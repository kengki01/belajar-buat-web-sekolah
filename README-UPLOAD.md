# Sistem Upload Foto Langsung

Sistem ini memungkinkan upload foto langsung ke website sekolah tanpa menggunakan interface web. Upload bisa dilakukan dari program eksternal seperti Python, JavaScript, atau aplikasi lainnya.

## File yang Dibutuhkan

- `direct-upload.php` - Endpoint untuk menerima upload foto
- `photo-uploader.py` - Contoh program Python untuk upload
- `direct-upload.js` - Library JavaScript untuk upload dari browser
- `photo-data.json` - File JSON yang menyimpan data foto (otomatis dibuat)

## Cara Penggunaan

### 1. Upload dari Python

```python
from photo_uploader import PhotoUploader

# Inisialisasi uploader
uploader = PhotoUploader("http://your-website.com")

# Upload single photo
result = uploader.upload_photo(
    image_path="path/to/image.jpg",
    category="gallery",
    title="Kegiatan Sekolah Baru",
    description="Foto kegiatan sekolah yang baru"
)

print(result)
```

### 2. Upload dari JavaScript (Browser Console)

```javascript
// Inisialisasi uploader
const uploader = new DirectPhotoUploader();

// Upload dari file input
const fileInput = document.getElementById('file-input');
const result = await uploader.uploadPhoto(
    fileInput.files[0],
    'gallery',
    'Kegiatan Sekolah Baru',
    'Foto kegiatan sekolah yang baru'
);

console.log(result);
```

### 3. Upload dari URL

```javascript
const uploader = new DirectPhotoUploader();

const result = await uploader.uploadPhoto(
    'https://example.com/image.jpg',
    'facilities',
    'Ruang Kelas Baru',
    'Foto ruang kelas yang baru direnovasi'
);
```

## Kategori Foto

- `gallery` - Galeri kegiatan sekolah
- `facilities` - Foto fasilitas sekolah
- `achievements` - Foto prestasi siswa
- `main` - Foto utama sekolah (logo, gedung utama)

## Format Gambar yang Didukung

- JPEG/JPG
- PNG
- GIF
- Maksimal ukuran: 5MB

## Response Format

### Success Response
```json
{
    "success": true,
    "message": "Photo uploaded successfully",
    "photo": {
        "id": 1640995200,
        "src": "images/gallery-1640995200-abc123.jpg",
        "alt": "Kegiatan Sekolah Baru",
        "title": "Kegiatan Sekolah Baru",
        "description": "Foto kegiatan sekolah yang baru"
    },
    "filename": "gallery-1640995200-abc123.jpg",
    "url": "images/gallery-1640995200-abc123.jpg"
}
```

### Error Response
```json
{
    "error": "Error message here"
}
```

## Contoh Penggunaan Lengkap

### Python Script
```python
#!/usr/bin/env python3
import requests
import base64
import json

def upload_photo(image_path, category, title, description=""):
    # Baca file gambar
    with open(image_path, 'rb') as f:
        image_data = base64.b64encode(f.read()).decode('utf-8')
    
    # Data untuk dikirim
    data = {
        "category": category,
        "title": title,
        "description": description,
        "image_data": f"data:image/jpeg;base64,{image_data}"
    }
    
    # Kirim request
    response = requests.post(
        "http://your-website.com/direct-upload.php",
        json=data,
        headers={'Content-Type': 'application/json'}
    )
    
    return response.json()

# Contoh penggunaan
result = upload_photo(
    "foto-sekolah.jpg",
    "gallery",
    "Kegiatan Sekolah",
    "Foto kegiatan sekolah terbaru"
)
print(result)
```

### JavaScript (Node.js)
```javascript
const fs = require('fs');
const axios = require('axios');

async function uploadPhoto(imagePath, category, title, description = '') {
    // Baca file gambar
    const imageBuffer = fs.readFileSync(imagePath);
    const imageBase64 = imageBuffer.toString('base64');
    
    // Data untuk dikirim
    const data = {
        category: category,
        title: title,
        description: description,
        image_data: `data:image/jpeg;base64,${imageBase64}`
    };
    
    // Kirim request
    const response = await axios.post(
        'http://your-website.com/direct-upload.php',
        data,
        { headers: { 'Content-Type': 'application/json' } }
    );
    
    return response.data;
}

// Contoh penggunaan
uploadPhoto('foto-sekolah.jpg', 'gallery', 'Kegiatan Sekolah', 'Foto kegiatan sekolah terbaru')
    .then(result => console.log(result))
    .catch(error => console.error(error));
```

## Keamanan

- Pastikan server PHP memiliki permission yang tepat untuk menulis file
- Validasi input dilakukan di server untuk mencegah upload file berbahaya
- Ukuran file dibatasi maksimal 5MB
- Hanya format gambar yang diperbolehkan

## Troubleshooting

1. **Error "Method not allowed"**: Pastikan menggunakan method POST
2. **Error "Invalid JSON input"**: Pastikan mengirim data dalam format JSON yang valid
3. **Error "Failed to save image"**: Periksa permission folder images/
4. **Error "Image too large"**: Kurangi ukuran file gambar

## Catatan

- File foto akan disimpan di folder `images/`
- Data foto akan disimpan di file `photo-data.json`
- Website akan otomatis menggunakan foto yang sudah diupload
- Untuk mengupdate website, refresh halaman atau restart server
