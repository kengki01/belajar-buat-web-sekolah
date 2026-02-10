#!/usr/bin/env python3
# test-upload.py
# Script untuk testing sistem upload foto

import requests
import base64
import json
import os
from pathlib import Path

def create_test_image():
    """Buat gambar test sederhana"""
    # Buat gambar test dengan PIL atau library lain
    # Untuk demo, kita akan menggunakan gambar dummy
    return None

def test_upload():
    """Test upload foto ke server"""
    
    # URL server (ubah sesuai dengan server Anda)
    server_url = "http://localhost"  # atau URL server Anda
    
    # Data test
    test_data = {
        "category": "gallery",
        "title": "Test Upload Foto",
        "description": "Foto test untuk sistem upload langsung",
        "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A"
    }
    
    try:
        # Kirim request
        response = requests.post(
            f"{server_url}/direct-upload.php",
            json=test_data,
            headers={'Content-Type': 'application/json'}
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            result = response.json()
            if result.get('success'):
                print("✅ Upload berhasil!")
                print(f"Filename: {result.get('filename')}")
                print(f"URL: {result.get('url')}")
            else:
                print("❌ Upload gagal!")
                print(f"Error: {result.get('error')}")
        else:
            print(f"❌ HTTP Error: {response.status_code}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Tidak bisa terhubung ke server. Pastikan server berjalan.")
    except Exception as e:
        print(f"❌ Terjadi kesalahan: {e}")

def test_multiple_categories():
    """Test upload ke berbagai kategori"""
    
    server_url = "http://localhost"
    
    test_photos = [
        {
            "category": "gallery",
            "title": "Kegiatan Sekolah 1",
            "description": "Foto kegiatan sekolah pertama"
        },
        {
            "category": "facilities", 
            "title": "Ruang Kelas",
            "description": "Foto ruang kelas sekolah"
        },
        {
            "category": "achievements",
            "title": "Prestasi Siswa",
            "description": "Foto prestasi siswa terbaru"
        },
        {
            "category": "main",
            "title": "Logo Sekolah",
            "description": "Logo resmi sekolah"
        }
    ]
    
    for photo in test_photos:
        print(f"\n--- Testing upload ke kategori: {photo['category']} ---")
        
        test_data = {
            "category": photo["category"],
            "title": photo["title"],
            "description": photo["description"],
            "image_data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A"
        }
        
        try:
            response = requests.post(
                f"{server_url}/direct-upload.php",
                json=test_data,
                headers={'Content-Type': 'application/json'}
            )
            
            if response.status_code == 200:
                result = response.json()
                if result.get('success'):
                    print(f"✅ Berhasil upload: {photo['title']}")
                else:
                    print(f"❌ Gagal upload: {result.get('error')}")
            else:
                print(f"❌ HTTP Error: {response.status_code}")
                
        except Exception as e:
            print(f"❌ Error: {e}")

if __name__ == "__main__":
    print("=== Test Upload Foto Langsung ===\n")
    
    print("1. Test upload single photo:")
    test_upload()
    
    print("\n2. Test upload multiple categories:")
    test_multiple_categories()
    
    print("\n=== Test Selesai ===")
    print("\nUntuk melihat hasil upload:")
    print("1. Buka website di browser")
    print("2. Refresh halaman")
    print("3. Lihat foto yang sudah terupload di galeri")
