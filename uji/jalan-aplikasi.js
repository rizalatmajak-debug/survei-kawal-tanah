// Uji server Aplikasi Survei (aplikasi-survei.gs) di atas tiruan Google Apps Script.
// Jalankan dari folder orkestrator:  node uji/jalan-aplikasi.js
process.env.TAMBAH = __dirname + '/../apps-script/aplikasi-survei.gs';
const m = require('./mock.js'); const vm = require('vm');
const ctx = vm.createContext(m.ctx); vm.runInContext(m.src, ctx);
let lulus = 0, gagal = 0;
const ok = (c, msg) => { console.log((c ? 'LULUS ' : 'GAGAL ') + msg); c ? lulus++ : (gagal++, process.exitCode = 1); };
const lempar = (f, re) => { try { f(); return false; } catch (e) { return re.test(e.message); } };
const adaDate = o => o instanceof Date || (o && typeof o === 'object' && Object.values(o).some(adaDate));

ctx.pasang();
const intake = (nama, paketTxt) => ({ 'Nama lengkap (sesuai KTP)': nama, 'Nomor WhatsApp': '0812 3456 7890', 'Tinggal di kota/kabupaten mana sekarang?': 'Medan',
  'Apakah Anda bisa datang sendiri ke lokasi tanah?': 'Tidak bisa', 'Kecamatan letak tanah': 'Doloksanggul', 'Nama desa / kelurahan': 'Sihite',
  'Perkiraan luas tanah (meter persegi)': '400', 'Harga yang ditawarkan penjual (Rp)': '150.000.000', 'Menurut penjual, surat tanahnya apa?': 'Sudah ada sertipikat',
  'Nama penjual': 'Op. Tua', 'Dokumen yang sudah ada': [], 'Apakah sudah membayar uang muka atau tanda jadi ke penjual?': 'Belum',
  'Kapan rencana transaksinya?': '1 sampai 4 minggu lagi', 'Paket yang Anda minati': paketTxt });
ctx.agenIntake({ response: m.resp(intake('Budi', 'Cek Cepat (Rp500–750 ribu)')) });
ctx.agenIntake({ response: m.resp(intake('Sari', 'Kawal Sampai Balik Nama')) });
const sh = () => m.sheet, H = () => sh().data[0], col = n => H().indexOf(n), v = (r, n) => sh().data[r - 1][col(n)];
const no1 = v(2, 'Nomor kasus'), no2 = v(3, 'Nomor kasus');

// --- pemasangan & PIN ---
m.sesi.aktif = '';
ok(lempar(() => ctx.pasangAplikasi(), /editor/), 'pasangAplikasi ditolak bila bukan dari editor pemilik');
ok(lempar(() => ctx.hentikanSistem(), /editor/) && lempar(() => ctx.lanjutkanNomorKasus(), /editor/), 'hentikanSistem & lanjutkanNomorKasus tidak bisa dipanggil dari aplikasi web');
m.sesi.aktif = 'pemilik@x';
ctx.pasangAplikasi();
const peng = m.ctx.SpreadsheetApp.openById().getSheetByName('Pengaturan');
const barisPin = peng.data.find(r => r[0] === 'PIN aplikasi survei');
const PIN = String(barisPin[1]).replace(/^'/, '');
ok(/^\d{6}$/.test(PIN) && m.log.some(x => x.includes(PIN)), 'PIN 6 angka dibuat dan tampil di log');
ok(!!m.ctx.SpreadsheetApp.openById().getSheetByName('Survei Aplikasi'), 'tab Survei Aplikasi dibuat');
ctx.pasangAplikasi();
ok(peng.data.filter(r => r[0] === 'PIN aplikasi survei').length === 1, 'pasangAplikasi kedua kali tidak membuat PIN ganda');
ok(lempar(() => ctx.apiMasuk('000000'), /PIN salah/), 'PIN salah ditolak');
const meta = ctx.apiMasuk(PIN);
ok(meta.pilihan['Patok batas'].length === 3 && meta.pertimbangan.length === 10 && meta.tahapKawal.length === 3, 'apiMasuk mengirim pilihan baku');
ok(m.fSurvei.items.find(i => i.title === 'PBB').choices.join('|') === meta.pilihan.PBB.join('|'), 'form survei dan aplikasi memakai pilihan yang sama');

// --- daftar & detail ---
const daftar = ctx.apiDaftarKasus(PIN);
ok(daftar.length === 2 && daftar[0].nomor === no1 && /\+07:00$/.test(daftar[0].jadwal) && !adaDate(daftar), 'daftar kasus tanpa objek Date (aman untuk google.script.run)');
const det = ctx.apiDetailKasus(PIN, no1);
ok(det['Nama klien'] === 'Budi' && /wa\.me\/62812/.test(det.waChat) && det.foto.length === 0 && !adaDate(det), 'detail kasus: nama, WA, foto kosong');

// --- foto ---
const up = (no, label, jenis, u) => ctx.apiUnggahFoto(PIN, no, { uid: u, label, jenis, b64: 'xx', mime: 'image/jpeg' });
const fLok = up(no1, 'Jalan masuk', 'lapangan', 'u1');
const fP1 = up(no1, 'Patok utara', 'lapangan', 'u2');
const fP2 = up(no1, 'Patok timur', 'lapangan', 'u3');
const ulang = up(no1, 'Patok timur', 'lapangan', 'u3');
const fDok = up(no1, 'Bukti PBB', 'dokumen', 'u4');
ok(fLok.nama === 'F1 Jalan masuk.jpg' && fP2.nama === 'F3 Patok timur.jpg', 'foto lapangan diberi nomor F1, F2, F3');
ok(ulang.id === fP2.id, 'unggah ulang (sinyal putus) tidak membuat foto ganda');
ok(!/^F\d/.test(fDok.nama) && m.files[fDok.id].parent.name === 'Dokumen klien', 'foto dokumen masuk subfolder "Dokumen klien", tidak masuk laporan');
const fLain = up(no2, 'Patok', 'lapangan', 'u9');
ok(lempar(() => ctx.apiHapusFoto(PIN, no1, fLain.id), /bukan milik/), 'tidak bisa menghapus foto kasus lain');

// --- kirim survei Cek Cepat ---
const titik = [
  { sudut: 'Utara', status: 'Ada', lat: 2.2731, lng: 98.7712, akurasi: 5 },
  { sudut: 'Timur', status: 'Ada', lat: 2.2731, lng: 98.77138, akurasi: 6 },
  { sudut: 'Selatan', status: 'Tidak ada', lat: 2.27292, lng: 98.77138, akurasi: 7 },
  { sudut: 'Barat', status: 'Ada', lat: 2.27292, lng: 98.7712, akurasi: 4 }];
const s = { 'Tanggal survei': '2026-12-18', 'Hadir saat survei': 'Penjual', 'Batas dibanding keterangan penjual': 'Sesuai',
  'Pengakuan tetangga batas': 'Semua tetangga mengakui batas', 'Penguasaan tanah sekarang': 'Kosong atau dikuasai penjual',
  'Kondisi surat tanah': 'Sertipikat asli dilihat, nama dan data cocok dengan penjual', 'PBB': 'Ada tunggakan',
  'Pertimbangan hukum sederhana': ['Ada tunggakan PBB, sebaiknya dilunasi penjual sebelum transaksi'], 'Paket kasus ini': 'Cek Cepat',
  'Titik patok': titik, 'Urutan foto': [fP1.id, fP2.id, fLok.id] };
ok(lempar(() => ctx.apiKirimSurvei(PIN, no1, Object.assign({}, s), 'k1'), /Belum diisi: Kesimpulan Cek Cepat, Alasan/), 'isian wajib per paket diperiksa server');
s['Kesimpulan Cek Cepat'] = 'Hati-hati'; s['Alasan kesimpulan (Cek Cepat)'] = 'Patok selatan hilang dan PBB menunggak.';
const h = ctx.apiKirimSurvei(PIN, no1, JSON.parse(JSON.stringify(s)), 'k1');
ok(h.status === 'Perlu diperiksa' && v(2, 'Status') === 'Perlu diperiksa' && /^https:\/\/drive/.test(h.pdf), 'survei dari aplikasi -> laporan PDF, status Perlu diperiksa');
const html1 = m.laporanHtml(v(2, 'Laporan PDF')); const isi = m.teksHtml(html1);
ok(/Patok batas \| ● Sebagian \| Ada sebagian/.test(isi), 'patok batas disimpulkan dari tiap sudut (Ada sebagian)');
ok(/Selatan \| ● Tidak ada \| 2\.272920, 98\.771380 \(±7 m\)/.test(isi) && /luas dari titik GPS: sekitar (3\d\d|4\d\d) m²/.test(isi), 'rincian patok + luas GPS masuk laporan');
const lm = isi.match(/sekitar ([\d.]+) m²/); console.log('    luas GPS:', lm && lm[1], 'm² (kotak ±20 x 20 m)');
const imgs = m.fotoHtml(html1);
ok(imgs.length === 3 && /F1 Patok utara/.test(imgs[0]) && /F2 Patok timur/.test(imgs[1]) && /F3 Jalan masuk/.test(imgs[2]), 'foto laporan diurutkan ulang: patok dulu, lalu lokasi');
const tab = m.ctx.SpreadsheetApp.openById().getSheetByName('Survei Aplikasi');
const nTab = tab.data.length;
const h2 = ctx.apiKirimSurvei(PIN, no1, JSON.parse(JSON.stringify(s)), 'k1');
ok(tab.data.length === nTab && h2.pdf === h.pdf, 'kirim ulang dengan ID sama (sinyal putus) tidak membuat laporan ganda');
ok(!adaDate(h2.detail) && h2.detail.surveiLama['Kesimpulan Cek Cepat'] === 'Hati-hati', 'detail sesudah kirim memuat isian terakhir untuk diperbaiki');

// --- setujui, kirim, selesai ---
ok(lempar(() => ctx.apiTerkirim(PIN, no1), /Setujui laporan dulu/), 'Terkirim ditolak sebelum Setujui');
const st = ctx.apiSetujui(PIN, no1);
ok(st.ok && /^https:\/\/wa\.me\/6281234567890\?text=Horas/.test(st.wa) && st.detail.kirimWa === st.wa && v(2, 'Disetujui') === true, 'Setujui dari aplikasi: tautan WA siap, centang Disetujui di Sheet');
ok(!/drive/.test(decodeURIComponent(st.wa)), 'pesan WA tanpa tautan Drive (nama pemilik akun tidak terlihat)');
const pdf = ctx.apiAmbilPdf(PIN, no1);
ok(/Laporan Cek Cepat/.test(pdf.nama) && pdf.b64, 'PDF bisa diambil untuk dibagikan ke WA');
ok(ctx.apiTerkirim(PIN, no1).status === 'Selesai' && v(2, 'Terkirim') === true, 'Terkirim -> Selesai');
ok(!ctx.apiDaftarKasus(PIN).some(k => k.nomor === no1), 'kasus selesai hilang dari daftar aplikasi');

// --- Kawal lewat aplikasi ---
const s2 = Object.assign(JSON.parse(JSON.stringify(s)), { 'Paket kasus ini': 'Kawal', PBB: 'Atas nama penjual dan lunas',
  'Riwayat tanah': 'Warisan 1990', 'Keterangan kepala desa': 'Tidak ada sengketa', 'Kawasan hutan': 'Di luar kawasan hutan',
  'Tanah adat atau marga': 'Bukan tanah adat/marga', 'Ahli waris dan suami/istri penjual': 'Tidak berlaku', 'Perkara di pengadilan': 'Tidak ditemukan perkara',
  'Kesimpulan Uji Tuntas': 'Aman dengan syarat', 'Alasan kesimpulan (Uji Tuntas)': 'Layak.', 'Urutan foto': [] });
delete s2['Kesimpulan Cek Cepat'];
ok(lempar(() => ctx.apiKirimSurvei(PIN, no2, JSON.parse(JSON.stringify(s2)), 'k2'), /Syarat sebelum membeli/), '"Aman dengan syarat" wajib ada syarat');
s2['Syarat sebelum membeli'] = 'Ukur ulang sudut selatan';
ok(ctx.apiKirimSurvei(PIN, no2, s2, 'k2').status === 'Perlu diperiksa', 'Kawal: laporan awal Uji Tuntas');
ok(lempar(() => ctx.apiTahapKawal(PIN, no2, 'Kawal: pajak', '2026-12-20'), /belum masuk tahap Kawal/), 'tahap Kawal ditolak sebelum laporan awal terkirim');
ctx.apiSetujui(PIN, no2);
ok(ctx.apiTerkirim(PIN, no2).status === 'Kawal berjalan', 'laporan awal terkirim -> Kawal berjalan');
ok(lempar(() => ctx.apiTahapKawal(PIN, no2, 'Kawal: sembarang', '2026-12-20'), /tidak dikenal/), 'nama tahap dicek');
ok(ctx.apiTahapKawal(PIN, no2, 'Kawal: akta PPAT', '2026-12-22').laporanAkhir === false, 'tahap 1 selesai');
ctx.apiTahapKawal(PIN, no2, 'Kawal: pajak', '2026-12-23');
const ak = ctx.apiTahapKawal(PIN, no2, 'Kawal: balik nama', '2027-01-15');
const isi3 = m.teksHtml(m.laporanHtml(v(3, 'Laporan PDF')));
ok(ak.laporanAkhir && v(3, 'Jenis laporan') === 'Akhir' && /22 Desember 2026/.test(isi3) && /15 Januari 2027/.test(isi3), 'tiga tahap selesai -> laporan akhir dengan tanggal dari aplikasi');
ok(/Aman dengan syarat/.test(isi3), 'laporan akhir memakai isian survei dari aplikasi');
ok(ak.detail.Status === 'Perlu diperiksa', 'laporan akhir menunggu persetujuan');

// --- kunci PIN ---
for (let i = 0; i < 9; i++) try { ctx.apiMasuk('1'); } catch (e) {}
ok(lempar(() => ctx.apiMasuk(PIN), /Terlalu banyak/), 'PIN dikunci 15 menit setelah 8 kali salah');

console.log(`\n${lulus} lulus, ${gagal} gagal`);
