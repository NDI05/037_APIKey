# Komik API

REST API sederhana untuk mengelola data komik menggunakan Express.js dan Sequelize.

## Deskripsi

Project ini merupakan tugas PWS Pertemuan Kelima yang mendemonstrasikan implementasi CRUD (Create, Read, Update, Delete) menggunakan:
- **Express.js** - Web framework untuk Node.js
- **Sequelize** - ORM (Object Relational Mapping) untuk database
- **MySQL** - Database management system

## Fitur

- ✅ Menambahkan data komik baru
- ✅ Melihat semua data komik
- ✅ Mengupdate data komik berdasarkan ID
- ✅ Menghapus data komik berdasarkan ID

## Instalasi

1. Clone atau download project ini
2. Install dependencies:
   ```bash
   npm install
   ```
3. Buat file `.env` dan isi dengan konfigurasi database:
   ```env
   DB_USER=root
   DB_PASS=password
   DB_DATABASE=nama_database
   DB_HOST=localhost
   DB_PORT=3306
   DB_DIALECT=mysql
   ```
4. Jalankan server:
   ```bash
   npm run dev
   ```

## API Endpoints

| Method | Endpoint     | Deskripsi                    |
|--------|--------------|------------------------------|
| POST   | /komik       | Menambahkan komik baru       |
| GET    | /komik       | Mengambil semua data komik   |
| PUT    | /komik/:id   | Mengupdate komik berdasarkan ID |
| DELETE | /komik/:id   | Menghapus komik berdasarkan ID  |

## Contoh Request

### Menambahkan Komik Baru
```json
POST /komik
{
    "title": "One Piece",
    "description": "Petualangan bajak laut untuk mencari harta karun",
    "author": "Eiichiro Oda"
}
```

### Response Sukses
```json
{
    "sukses": true,
    "pesan": "Komik berhasil ditambahkan!",
    "data": {
        "id": 1,
        "title": "One Piece",
        "description": "Petualangan bajak laut untuk mencari harta karun",
        "author": "Eiichiro Oda",
        "createdAt": "2025-12-27T12:00:00.000Z",
        "updatedAt": "2025-12-27T12:00:00.000Z"
    }
}
```

## Struktur Project

```
Pertemuan Kelima/
├── config/
│   └── config.js       # Konfigurasi database
├── models/
│   ├── index.js        # Inisialisasi Sequelize
│   └── komik.js        # Model Komik
├── migrations/         # File migrasi database
├── seeders/            # File seeder database
├── index.js            # Entry point aplikasi
├── package.json        # Dependencies project
└── README.md           # Dokumentasi project
```

## Teknologi yang Digunakan

- Node.js
- Express.js v5
- Sequelize v6
- MySQL2
- Dotenv
- Nodemon (dev dependency)
