#!/usr/bin/env python3
# photo-uploader.py
# Program untuk upload foto langsung ke website sekolah

import requests
import base64
import json
import os
import sys
from pathlib import Path

class PhotoUploader:
    def __init__(self, base_url="http://localhost"):
        self.base_url = base_url
        self.upload_endpoint = f"{base_url}/direct-upload.php"
    
    def upload_photo(self, image_path, category, title, description=""):
        """
        Upload foto ke website sekolah
        
        Args:
            image_path (str): Path ke file gambar
            category (str): Kategori foto (gallery, facilities, achievements, main)
            title (str): Judul foto
            description (str): Deskripsi foto (opsional)
        
        Returns:
            dict: Response dari server
        """
        try:
            # Validasi file
            if not os.path.exists(image_path):
                return {"error": "File tidak ditemukan"}
            
            # Baca file gambar
            with open(image_path, 'rb') as image_file:
                image_data = image_file.read()
            
            # Encode ke base64
            image_base64 = base64.b64encode(image_data).decode('utf-8')
            
            # Buat data untuk dikirim
            data = {
                "category": category,
                "title": title,
                "description": description,
                "image_data": f"data:image/jpeg;base64,{image_base64}"
            }
            
            # Kirim request
            response = requests.post(
                self.upload_endpoint,
                json=data,
                headers={'Content-Type': 'application/json'}
            )
            
            return response.json()
            
        except Exception as e:
            return {"error": f"Terjadi kesalahan: {str(e)}"}
    
    def upload_multiple_photos(self, photos_list):
        """
        Upload multiple foto sekaligus
        
        Args:
            photos_list (list): List berisi dict dengan keys: image_path, category, title, description
        
        Returns:
            list: List response dari server
        """
        results = []
        for photo in photos_list:
            result = self.upload_photo(
                photo['image_path'],
                photo['category'],
                photo['title'],
                photo.get('description', '')
            )
            results.append(result)
        return results

def main():
    """Contoh penggunaan program upload foto"""
    
    # Inisialisasi uploader
    uploader = PhotoUploader()
    
    # Contoh upload single photo
    print("=== Upload Single Photo ===")
    result = uploader.upload_photo(
        image_path="path/to/your/image.jpg",
        category="gallery",
        title="Kegiatan Sekolah Baru",
        description="Foto kegiatan sekolah yang baru"
    )
    print(json.dumps(result, indent=2))
    
    # Contoh upload multiple photos
    print("\n=== Upload Multiple Photos ===")
    photos_to_upload = [
        {
            "image_path": "path/to/image1.jpg",
            "category": "gallery",
            "title": "Kegiatan 1",
            "description": "Deskripsi kegiatan 1"
        },
        {
            "image_path": "path/to/image2.jpg",
            "category": "facilities",
            "title": "Ruang Kelas Baru",
            "description": "Foto ruang kelas yang baru direnovasi"
        },
        {
            "image_path": "path/to/image3.jpg",
            "category": "achievements",
            "title": "Prestasi Terbaru",
            "description": "Foto prestasi siswa terbaru"
        }
    ]
    
    results = uploader.upload_multiple_photos(photos_to_upload)
    for i, result in enumerate(results):
        print(f"Photo {i+1}: {json.dumps(result, indent=2)}")

if __name__ == "__main__":
    main()
