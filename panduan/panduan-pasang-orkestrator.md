# Panduan pasang Orkestrator Kasus Kawal Tanah

Satu skrip Google Apps Script yang menjalankan empat agen otomatis: **Intake**, **Jadwal**, **Olah Data**, dan **Penyusun**. Gratis.

**Aplikasi Survei Lapangan** (aplikasi HP untuk petugas, foto langsung masuk folder kasus) dipasang di proyek yang sama sesudah orkestrator: lihat `panduan-aplikasi-survei.md`.

## Akun yang dipakai
- Untuk sekarang sistem dipasang di **akun Google pemilik**. Nanti bisa dipindah ke akun usaha (lihat bagian *Pindah ke akun usaha*).
- Nama dan email pemilik akun **tidak muncul ke klien**:
  - Form klien tidak menampilkan pemilik form.
  - Laporan PDF ditandatangani "Tim Pemeriksa Kawal Tanah", bukan nama orang.
  - Laporan dikirim sebagai **lampiran PDF di WA usaha**, bukan tautan Google Drive. Tautan Drive bisa memperlihatkan nama pemilik akun, jadi pilihan "Tautan Drive" di tab Pengaturan sebaiknya tidak dipakai selama sistem ada di akun pribadi.
  - Email pemberitahuan hanya dikirim ke alamat di `EMAIL_MITRA`, tidak pernah ke klien.
  - Kalender survei bersifat pribadi.

## Sebelum mulai
- Masuk ke script.google.com dengan akun yang akan dipakai.
- Form intake klien harus ada di **akun yang sama**. Siapkan **tautan edit**-nya (buka form, salin alamat dari browser, berakhiran `/edit`). Kalau form intake dulu dibuat di akun lain, buat ulang dulu dengan `buat-form-intake.gs` di akun ini.

## Langkah pasang (sekitar 10 menit, sekali saja)
1. Buka https://script.google.com, klik **Proyek baru**. Beri nama "Orkestrator Kawal Tanah".
2. Hapus isi editor, tempel seluruh isi `orkestrator-kawal-tanah.gs`.
3. Isi bagian **PENGATURAN AWAL** di atas file, lalu klik simpan:
   - `TAUTAN_EDIT_FORM_INTAKE`: tautan edit form intake.
   - `EMAIL_MITRA`: alamat penerima pemberitahuan (boleh alamat akun ini sendiri).
   - `EMAIL_MITRA_AKSES`: email Google mitra lain yang perlu ikut mengedit Sheet dan folder. Kosongkan kalau belum ada.
   - `NAMA_USAHA`, `NOMOR_WA_USAHA`: biarkan kalau sudah benar.
4. Pilih fungsi **pasang**, klik **Jalankan**.
5. Saat diminta izin: **Tinjau izin** → pilih akun usaha → **Lanjutan** → **Buka (tidak aman)** → **Izinkan**. Izinnya mencakup Form, Sheet, Drive, Docs, Calendar, dan Gmail, karena keempat agen memakai semuanya.
6. Buka **Log eksekusi**. Ada tautan Sheet "Pelacak Kasus", tautan **Form Hasil Survei**, dan folder sistem.
7. Simpan tautan Form Hasil Survei di layar utama HP mitra. Pasang aplikasi Google Sheets, Google Drive, dan Google Calendar di HP mitra.

Jalankan **pasang** sekali saja. Kalau dijalankan lagi, skrip menolak dan menunjukkan Sheet yang sudah ada.

## Yang terjadi otomatis
| Saat | Agen | Hasil |
| --- | --- | --- |
| Klien mengirim form intake | Intake + Jadwal | Baris baru di Sheet dengan nomor kasus (KT-2026-001), folder kasus di Drive, ringkasan, daftar dokumen kurang, jadwal survei di Calendar, email ke mitra. Kasus mendesak diberi tanda [MENDESAK]. |
| Mitra menggeser acara di Calendar | Jadwal | Dalam 15 menit tanggal di Sheet ikut berubah. |
| Setiap pagi pukul 06.00 WIB | Jadwal | Email berisi jadwal survei hari itu dan kasus yang menunggu mitra. |
| Mitra mengirim Form Hasil Survei | Olah Data + Penyusun | Isian diperiksa. PDF laporan sesuai paket dibuat di folder kasus. Email ke mitra. |

## Tugas mitra untuk setiap kasus
1. **Kasus baru masuk**: buka Sheet, klik **Buka WA** di kolom "Pesan WA klien (awal)" untuk menyapa klien dan meminta foto dokumen.
2. **Survei**: datang sesuai jadwal Calendar (alamat, Maps, dan daftar cek ada di acara).
3. **Saat survei**: pakai **Aplikasi Survei** (foto, GPS patok, dan isian langsung masuk). Cadangan tanpa aplikasi: unggah foto ke folder kasus di Google Drive (beri nama berurutan, misalnya `F1 patok barat`, `F2 patok timur`), lalu isi **Form Hasil Survei**.
4. **Periksa laporan**: buka PDF dari email. Kalau statusnya **Perlu dicek ulang**, baca alasannya di kolom "Catatan sistem". Perbaiki dengan mengisi ulang form survei, atau edit versi Docs lalu pilih Aksi **Buat ulang PDF dari Docs**.
5. **Setujui**: centang **Disetujui**. Muncul tombol **Kirim laporan** di kolom "Kirim WA".
6. **Kirim**: klik **Kirim laporan** untuk membuka WA usaha dengan pesan siap kirim. Kirim pesannya, lalu lampirkan PDF (dari email "siap diperiksa" atau dari folder kasus di aplikasi Drive). Setelah itu centang **Terkirim**.
7. **Paket Kawal**: sesudah laporan awal terkirim, tiga tahap (akta PPAT, pajak, balik nama) masuk Calendar dengan tanggal perkiraan. Geser ke tanggal sebenarnya. Centang tiap tahap di Sheet saat selesai. Setelah ketiganya dicentang, laporan akhir dibuat dan kembali ke langkah 4.

## Status kasus
Baru → Terjadwal → (Perlu dicek ulang) → Perlu diperiksa → Siap dikirim → Selesai. Paket Kawal melewati **Kawal berjalan** sebelum laporan akhir.

## Kolom Aksi (bisa dari HP)
Pilih di kolom **Aksi** pada baris kasus:
- **Buat ulang PDF dari Docs**: setelah mengedit versi Docs laporan.
- **Jadwalkan ulang survei**: acara lama dihapus dan jadwal baru dicari.
- **Perbarui daftar form survei**: kalau nomor kasus belum muncul di form survei.

## Mengubah aturan
Ubah tab **Pengaturan** di Sheet: email, jam slot, survei maksimal per hari, jarak minimal hari kerja, hari libur tambahan, jarak tahap Kawal. Libur nasional dibaca dari kalender "Hari libur di Indonesia" milik Google. Kalau jam email pagi diubah, jalankan fungsi **pasangPemicu** sekali di editor skrip.

Tampilan laporan diubah di folder **Templat laporan** (tiga Google Docs). Jangan hapus tulisan dalam kurung kurawal ganda seperti `{{NOMOR}}`, karena itulah tempat data diisi.

## Batasan yang perlu diketahui
- Google Form tidak bisa diberi pertanyaan unggah foto lewat skrip. Karena itu foto masuk lewat Aplikasi Survei, atau diunggah manual ke folder kasus bila memakai Form. Maksimal 8 foto pertama (urut nama) masuk laporan.
- WA tidak terkirim otomatis. Sistem hanya menyiapkan pesan; mitra yang menekan kirim dan melampirkan PDF.
- Kalender tidak bisa dibagikan lewat skrip. Kalau ada mitra lain, bagikan manual: Google Calendar → Setelan kalender "Survei Kawal Tanah" → Bagikan dengan orang tertentu → "Membuat perubahan pada acara".
- Kalau mitra mengisi ulang form survei, laporan dibuat ulang dari isian terakhir dan centang Disetujui dilepas.
- Pernah diuji dengan simulasi (folder `uji/`: `node uji/jalan.js` 32 pemeriksaan dan `node uji/jalan-aplikasi.js` 37 pemeriksaan lulus), belum di akun Google sungguhan. Uji pertama sebaiknya dengan 1 kasus contoh dari HP.

## Pindah ke akun usaha nanti
Kasus yang sedang berjalan diselesaikan di sistem lama. Kasus baru masuk ke sistem baru.

1. **Di akun usaha**: buat form intake baru dengan `buat-form-intake.gs`, lalu pasang skrip ini seperti langkah di atas (isi tautan form intake yang baru).
2. **Di akun usaha**: buka fungsi `lanjutkanNomorKasus`, isi `NOMOR_TERAKHIR` dengan nomor kasus terakhir di sistem lama (misalnya 14 untuk KT-2026-014), lalu jalankan. Nomor kasus tidak dimulai dari 001 lagi.
3. Ganti tautan form di WA Business, poster, dan QR ke form intake yang baru.
4. **Di akun lama**: setelah semua kasus lama berstatus Selesai, jalankan fungsi `hentikanSistem`. Otomatisasi berhenti, data tetap tersimpan.
5. Pindahkan arsip ke akun usaha: di Google Drive akun lama, klik kanan folder "Kawal Tanah - Sistem Kasus" → Bagikan → tambahkan akun usaha sebagai editor → ubah menjadi **Pemilik** (akun usaha harus menerima permintaannya). Lakukan juga untuk Sheet lama bila perlu.
