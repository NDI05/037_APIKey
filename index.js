const express = require('express');
const db = require('./models');

const aplikasi = express();
const NOMOR_PORT = 3000;

aplikasi.use(express.json());
aplikasi.use(express.urlencoded({ extended: false }));

db.sequelize.sync()
    .then(() => {
        aplikasi.listen(NOMOR_PORT, () => {
            console.log(`[INFO] Server berhasil berjalan di port ${NOMOR_PORT}`);
            console.log(`[INFO] Database tersinkronisasi dengan sukses`);
        });
    })
    .catch((error) => {
        console.error('[ERROR] Gagal menyinkronkan database:', error.message);
    });

aplikasi.post('/komik', async (req, res) => {
    const dataKomik = req.body;

    try {
        const komikBaru = await db.Komik.create(dataKomik);
        
        return res.status(201).json({
            sukses: true,
            pesan: 'Komik berhasil ditambahkan!',
            data: komikBaru
        });
    } catch (error) {
        console.error('[ERROR] Gagal menambahkan komik:', error.message);
        
        return res.status(500).json({
            sukses: false,
            pesan: 'Terjadi kesalahan saat menambahkan komik',
            error: error.message
        });
    }
});

aplikasi.get('/komik', async (req, res) => {
    try {
        const semuaKomik = await db.Komik.findAll();
        
        return res.status(200).json({
            sukses: true,
            pesan: 'Data komik berhasil diambil',
            jumlah: semuaKomik.length,
            data: semuaKomik
        });
    } catch (error) {
        console.error('[ERROR] Gagal mengambil data komik:', error.message);
        
        return res.status(500).json({
            sukses: false,
            pesan: 'Terjadi kesalahan saat mengambil data komik',
            error: error.message
        });
    }
});

aplikasi.put('/komik/:id', async (req, res) => {
    const idKomik = req.params.id;
    const dataUpdate = req.body;

    try {
        const komikDitemukan = await db.Komik.findByPk(idKomik);
        
        if (!komikDitemukan) {
            return res.status(404).json({
                sukses: false,
                pesan: `Komik dengan ID ${idKomik} tidak ditemukan`
            });
        }

        await komikDitemukan.update(dataUpdate);
        
        return res.status(200).json({
            sukses: true,
            pesan: 'Komik berhasil diupdate!',
            data: komikDitemukan
        });
    } catch (error) {
        console.error('[ERROR] Gagal mengupdate komik:', error.message);
        
        return res.status(500).json({
            sukses: false,
            pesan: 'Terjadi kesalahan saat mengupdate komik',
            error: error.message
        });
    }
});

aplikasi.delete('/komik/:id', async (req, res) => {
    const idKomik = req.params.id;

    try {
        const komikDitemukan = await db.Komik.findByPk(idKomik);
        
        if (!komikDitemukan) {
            return res.status(404).json({
                sukses: false,
                pesan: `Komik dengan ID ${idKomik} tidak ditemukan untuk dihapus`
            });
        }

        await komikDitemukan.destroy();
        
        return res.status(200).json({
            sukses: true,
            pesan: 'Komik berhasil dihapus!'
        });
    } catch (error) {
        console.error('[ERROR] Gagal menghapus komik:', error.message);
        
        return res.status(500).json({
            sukses: false,
            pesan: 'Terjadi kesalahan saat menghapus komik',
            error: error.message
        });
    }
});
