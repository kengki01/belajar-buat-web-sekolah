// direct-upload.js
// JavaScript untuk upload foto langsung ke website sekolah

class DirectPhotoUploader {
    constructor(baseUrl = window.location.origin) {
        this.baseUrl = baseUrl;
        this.uploadEndpoint = `${baseUrl}/direct-upload.php`;
    }

    /**
     * Upload foto dari file input atau URL
     * @param {File|string} imageSource - File object atau URL gambar
     * @param {string} category - Kategori foto (gallery, facilities, achievements, main)
     * @param {string} title - Judul foto
     * @param {string} description - Deskripsi foto (opsional)
     * @returns {Promise<Object>} Response dari server
     */
    async uploadPhoto(imageSource, category, title, description = '') {
        try {
            let imageData;

            if (imageSource instanceof File) {
                // Upload dari file
                imageData = await this.fileToBase64(imageSource);
            } else if (typeof imageSource === 'string') {
                // Upload dari URL
                imageData = await this.urlToBase64(imageSource);
            } else {
                throw new Error('Invalid image source');
            }

            const data = {
                category: category,
                title: title,
                description: description,
                image_data: imageData
            };

            const response = await fetch(this.uploadEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            return await response.json();

        } catch (error) {
            return { error: `Terjadi kesalahan: ${error.message}` };
        }
    }

    /**
     * Upload multiple foto sekaligus
     * @param {Array} photosList - Array berisi object dengan keys: imageSource, category, title, description
     * @returns {Promise<Array>} Array response dari server
     */
    async uploadMultiplePhotos(photosList) {
        const results = [];
        for (const photo of photosList) {
            const result = await this.uploadPhoto(
                photo.imageSource,
                photo.category,
                photo.title,
                photo.description || ''
            );
            results.push(result);
        }
        return results;
    }

    /**
     * Convert File object ke base64
     * @param {File} file - File object
     * @returns {Promise<string>} Base64 string
     */
    fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    /**
     * Convert URL gambar ke base64
     * @param {string} url - URL gambar
     * @returns {Promise<string>} Base64 string
     */
    async urlToBase64(url) {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
        } catch (error) {
            throw new Error(`Gagal mengambil gambar dari URL: ${error.message}`);
        }
    }

    /**
     * Upload foto dari canvas element
     * @param {HTMLCanvasElement} canvas - Canvas element
     * @param {string} category - Kategori foto
     * @param {string} title - Judul foto
     * @param {string} description - Deskripsi foto
     * @returns {Promise<Object>} Response dari server
     */
    async uploadFromCanvas(canvas, category, title, description = '') {
        try {
            const imageData = canvas.toDataURL('image/jpeg', 0.8);
            return await this.uploadPhoto(imageData, category, title, description);
        } catch (error) {
            return { error: `Terjadi kesalahan: ${error.message}` };
        }
    }
}

// Contoh penggunaan
async function contohPenggunaan() {
    const uploader = new DirectPhotoUploader();

    // Contoh 1: Upload dari file input
    const fileInput = document.getElementById('file-input');
    if (fileInput && fileInput.files[0]) {
        const result = await uploader.uploadPhoto(
            fileInput.files[0],
            'gallery',
            'Kegiatan Sekolah Baru',
            'Foto kegiatan sekolah yang baru'
        );
        console.log('Upload result:', result);
    }

    // Contoh 2: Upload dari URL
    const result2 = await uploader.uploadPhoto(
        'https://example.com/image.jpg',
        'facilities',
        'Ruang Kelas Baru',
        'Foto ruang kelas yang baru direnovasi'
    );
    console.log('Upload from URL result:', result2);

    // Contoh 3: Upload multiple photos
    const photosToUpload = [
        {
            imageSource: 'https://example.com/image1.jpg',
            category: 'gallery',
            title: 'Kegiatan 1',
            description: 'Deskripsi kegiatan 1'
        },
        {
            imageSource: 'https://example.com/image2.jpg',
            category: 'achievements',
            title: 'Prestasi Terbaru',
            description: 'Foto prestasi siswa terbaru'
        }
    ];

    const results = await uploader.uploadMultiplePhotos(photosToUpload);
    console.log('Multiple upload results:', results);
}

// Export untuk penggunaan di module
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DirectPhotoUploader;
}

// Global access untuk penggunaan di browser console
window.DirectPhotoUploader = DirectPhotoUploader;
window.contohPenggunaan = contohPenggunaan;
