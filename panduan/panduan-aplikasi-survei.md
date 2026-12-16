# Panduan Aplikasi Survei Lapangan Kawal Tanah

Aplikasi HP untuk petugas lapangan. **Gratis**: berjalan sebagai *Aplikasi web* Google Apps Script di proyek yang sama dengan Orkestrator, jadi memakai Sheet "Pelacak Kasus", folder kasus di Drive, kalender survei, dan templat laporan yang sudah ada. Tidak perlu AppSheet.

Aplikasi ini menggantikan cara lama, yaitu unggah foto manual ke Drive lalu mengisi Form Hasil Survei. Form Hasil Survei tetap berfungsi sebagai cadangan.

## Yang bisa dilakukan
| Bagian | Cek Cepat | Uji Tuntas | Kawal sampai Balik Nama |
| --- | :-: | :-: | :-: |
| Daftar kasus: survei hari ini, perlu tindakan, akan datang | ✓ | ✓ | ✓ |
| Data klien, tombol Peta, WA klien, folder kasus | ✓ | ✓ | ✓ |
| **Cek patok per sudut**: status (ada, rusak/bergeser, tidak ada), foto, titik GPS | ✓ | ✓ | ✓ |
| Perkiraan luas dari titik GPS dibanding luas kata penjual | ✓ | ✓ | ✓ |
| Batas, pengakuan tetangga, penguasaan tanah, foto lokasi | ✓ | ✓ | ✓ |
| Kelengkapan surat dan PBB, foto dokumen (kamera atau dari galeri/WA) | ✓ | ✓ | ✓ |
| Riwayat tanah, keterangan kepala desa, kawasan hutan, tanah adat/marga, ahli waris | | ✓ | ✓ |
| Pertimbangan hukum sederhana (pilihan baku, ada tombol "centang yang disarankan" berdasarkan aturan tetap, tanpa AI) | ✓ | ✓ | ✓ |
| Kesimpulan | Lanjut / Hati-hati / Berhenti | Aman / Aman dengan syarat / Jangan dibeli | sama dengan Uji Tuntas |
| Peringatan isian yang bertentangan sebelum dikirim | ✓ | ✓ | ✓ |
| Laporan PDF otomatis, Setujui, kirim WA, bagikan PDF, tandai terkirim | ✓ | ✓ | ✓ |
| Tahap pendampingan (akta PPAT, pajak, balik nama) + foto bukti, lalu laporan akhir otomatis | | | ✓ |

Setiap foto diberi cap di bagian bawah: nomor kasus, keterangan foto, tanggal-jam, dan koordinat GPS. Tidak ada nama petugas.

Foto patok dan foto lokasi masuk ke folder kasus dengan nama berurutan (F1, F2, ...). Saat survei dikirim, urutannya dirapikan: foto patok dulu, lalu foto lokasi. 8 foto pertama masuk laporan. Foto dokumen disimpan di subfolder **Dokumen klien** dan foto bukti Kawal di subfolder **Bukti Kawal**; keduanya tidak masuk laporan.

## Isi proyek Apps Script
Satu proyek ("Orkestrator Kawal Tanah") berisi tiga file:
1. `orkestrator-kawal-tanah.gs` (**versi baru**, sudah disesuaikan untuk aplikasi)
2. `aplikasi-survei.gs`
3. `Aplikasi.html` (di editor namanya **Aplikasi**)

## Langkah pasang (sekitar 10 menit, sekali saja)
**Kalau Orkestrator belum pernah dipasang**: pasang dulu sesuai `panduan-pasang-orkestrator.md`, memakai file `orkestrator-kawal-tanah.gs` versi baru ini. Lalu lanjut ke langkah 3.

**Kalau Orkestrator sudah terpasang**:
1. Buka https://script.google.com → proyek "Orkestrator Kawal Tanah".
2. Buka file orkestrator. **Salin dulu isi bagian PENGATURAN AWAL** (tautan form, email). Hapus seluruh isi file, tempel `orkestrator-kawal-tanah.gs` versi baru, lalu isi kembali PENGATURAN AWAL. Simpan. Data, Sheet, dan pemicu yang sudah berjalan tidak terganggu.

Lalu untuk semua:

3. Klik **+** di samping "File" → **Skrip** → beri nama `aplikasi-survei` → tempel isi `aplikasi-survei.gs`.
4. Klik **+** → **HTML** → beri nama `Aplikasi` (tepat begitu, huruf A besar) → hapus isinya → tempel isi `Aplikasi.html`.
5. Simpan. Pilih fungsi **pasangAplikasi** → **Jalankan**. Kalau diminta izin: Tinjau izin → pilih akun → Lanjutan → Buka (tidak aman) → Izinkan.
6. Buka **Log eksekusi**. Catat **PIN aplikasi** (6 angka). PIN juga ada di tab **Pengaturan** pada Sheet, baris "PIN aplikasi survei". PIN bisa diganti di sana kapan saja.
7. Klik **Terapkan** → **Penerapan baru** → ikon roda → **Aplikasi web**.
   - Deskripsi: `Aplikasi Survei`
   - Jalankan sebagai: **Saya**
   - Siapa yang memiliki akses: **Siapa saja**
   - Klik **Terapkan**, lalu salin **URL aplikasi web** (berakhiran `/exec`).
8. Di HP petugas: buka URL itu di **Chrome**, masukkan PIN. Lalu menu **⋮** → **Tambahkan ke layar utama**. Aplikasi muncul seperti ikon aplikasi biasa.
9. Saat pertama memotret, izinkan **kamera** dan **lokasi** untuk halaman ini.

**Kalau nanti kode diperbarui**: tempel kode baru, simpan, lalu **Terapkan → Kelola penerapan → ikon pensil → Versi: Versi baru → Terapkan**. URL aplikasi tetap sama, jadi ikon di HP tidak perlu diganti.

## Cara pakai di lapangan
1. **Sebelum berangkat (masih ada sinyal)**: buka aplikasi dan buka kasus yang akan disurvei hari itu. Data kasus tersimpan di HP.
2. **Di lokasi**: kelilingi tanah. Di tiap sudut, pilih status patok lalu tekan **Foto patok** (titik GPS ikut terekam). Kalau patoknya tidak ada, pilih "Tidak ada" dan tekan **Rekam GPS saja**. Tambah sudut kalau bentuk tanah lebih dari empat sudut.
3. Isi pertanyaan lain sampai bilah di bawah menunjukkan semua isian wajib lengkap. Isian tersimpan otomatis di HP.
4. Tekan **Kirim**. Laporan PDF dibuat (sekitar 1 menit) dan dikirim ke email mitra.
5. Baca PDF (**Buka PDF**). Kalau ada kalimat yang perlu diubah: **Edit di Docs**, lalu di Sheet pilih Aksi "Buat ulang PDF dari Docs". Kalau isiannya yang salah: tekan **Isi ulang hasil survei**, perbaiki, kirim lagi.
6. Tekan **Setujui laporan**, lalu:
   1. **Kirim pesan WA ke klien** (membuka WA usaha dengan pesan siap kirim),
   2. **Bagikan PDF ke WA** (melampirkan PDF),
   3. **Tandai terkirim**.
7. **Paket Kawal**: setelah laporan awal terkirim, muncul panel **Tahap pendampingan**. Tandai tiap tahap saat selesai (tanggal bisa diubah, foto bukti opsional). Setelah tahap ketiga, laporan akhir dibuat otomatis dan kembali ke langkah 5.

Semua yang ditekan di aplikasi langsung tercatat di Sheet Pelacak Kasus (status, centang Disetujui/Terkirim/tahap Kawal, catatan sistem). Sheet tetap bisa dipakai seperti biasa.

## Kalau tidak ada sinyal
- Isian dan foto tetap tersimpan di HP. Foto diberi tanda **antre**, lalu terunggah sendiri saat sinyal kembali (selama aplikasi terbuka). Setelah terunggah, tandanya berubah menjadi **✓ Drive**.
- Tombol Kirim aktif lagi setelah ada sinyal dan semua foto terunggah.
- Kalau sinyal putus saat mengirim, tekan Kirim lagi nanti. Laporan tidak akan dibuat dua kali.
- Aplikasi harus sudah terbuka sebelum sinyal hilang. Kalau aplikasi ditutup dan dibuka lagi tanpa sinyal, halaman tidak bisa dimuat sampai ada sinyal, tetapi draf dan foto di HP tetap aman.
- **Jangan hapus data Chrome** atau tekan "Keluar dari HP ini" sebelum semua foto berstatus ✓ Drive.

## Keamanan dan nama
- Aplikasi dilindungi PIN. Setelah 8 kali PIN salah, aplikasi terkunci 15 menit. Jangan sebarkan URL aplikasi; URL ini hanya untuk petugas.
- Ganti PIN kalau ada petugas yang berhenti (ubah di tab Pengaturan). HP lama otomatis keluar.
- Fungsi perawatan (pasang, hentikanSistem, lanjutkanNomorKasus, pasangPemicu) hanya bisa dijalankan dari editor oleh pemilik akun, tidak lewat aplikasi web.
- Klien tidak pernah membuka aplikasi ini. Laporan tetap ditandatangani "Tim Pemeriksa Kawal Tanah" dan dikirim sebagai lampiran PDF, jadi nama pemilik akun Google tidak terlihat oleh klien.

## Batasan yang perlu diketahui
- **Belum dicoba di akun Google sungguhan.** Sudah diuji dengan simulasi: 37 pemeriksaan server aplikasi dan 32 pemeriksaan orkestrator lulus (folder `uji/`), dan seluruh alur dicoba di Chrome ukuran HP. Uji pertama sebaiknya dengan satu kasus contoh.
- **Bagikan PDF ke WA** langsung dari aplikasi mungkin tidak didukung karena aplikasi web Google berjalan di dalam bingkai. Kalau begitu, aplikasi menawarkan **Unduh PDF** atau **Buka di Drive** (di aplikasi Drive: ⋮ → Kirim salinan → WhatsApp).
- Ketelitian GPS HP biasanya 3 sampai 10 meter. Luas dari GPS hanya perkiraan kasar dan ditulis begitu di laporan, bukan hasil ukur resmi.
- Di iPhone (Safari), data yang tersimpan bisa dihapus otomatis bila aplikasi tidak dibuka selama 7 hari. Kirim survei secepatnya.
- Pesan WA tidak terkirim otomatis. Petugas tetap menekan kirim di WhatsApp.
