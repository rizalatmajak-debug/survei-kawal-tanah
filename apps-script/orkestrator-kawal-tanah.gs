/**
 * ORKESTRATOR KASUS – KAWAL TANAH
 * Pendamping Pembeli Tanah, Kabupaten Humbang Hasundutan
 *
 * Empat agen otomatis di akun Google usaha (milik mitra):
 *   1. Agen Intake      : form klien masuk -> nomor kasus, folder Drive, ringkasan, dokumen kurang
 *   2. Agen Jadwal      : jadwal survei otomatis di Google Calendar, bisa digeser mitra
 *   3. Agen Olah Data   : form Hasil Survei masuk -> rapikan, periksa isian yang bertentangan
 *   4. Agen Penyusun    : laporan PDF sesuai paket dari templat Google Docs + pesan WA
 *
 * CARA PASANG: lihat panduan-pasang-orkestrator.md. Ringkasnya:
 *   - Isi bagian PENGATURAN AWAL di bawah, simpan.
 *   - Jalankan fungsi "pasang" SEKALI. Lihat Log eksekusi untuk tautan-tautannya.
 */

// ===================== PENGATURAN AWAL (isi sebelum "pasang") =====================
var TAUTAN_EDIT_FORM_INTAKE = 'TEMPEL_TAUTAN_EDIT_FORM_INTAKE_DI_SINI'; // tautan .../forms/d/XXXX/edit
var EMAIL_MITRA = 'email-penerima@gmail.com'; // penerima email pemberitahuan (boleh akun yang sama dengan pemasang)
var EMAIL_MITRA_AKSES = '';                    // email Google mitra yang diberi akses edit ke Sheet & folder; kosongkan bila belum ada
var NAMA_USAHA = 'Kawal Tanah';
var NOMOR_WA_USAHA = '0821-6312-2115';
var NAMA_PEMERIKSA = 'Tim Pemeriksa Kawal Tanah'; // tampil di laporan; sengaja nama tim, bukan nama orang
// =================================================================================

var TZ = 'Asia/Jakarta';
var ID_KALENDER_LIBUR = 'id.indonesian#holiday@group.v.calendar.google.com';

// Kolom tab "Kasus" (urutan boleh diubah mitra; skrip mencari berdasarkan judul kolom)
var KOLOM = [
  'Nomor kasus', 'Tanggal masuk', 'Nama klien', 'WA klien', 'Domisili', 'Bisa ke lokasi',
  'Kecamatan', 'Desa', 'Tautan Maps', 'Luas (m2)', 'Harga (Rp)', 'Penjual', 'Surat tanah',
  'Paket', 'Rencana transaksi', 'Sudah bayar DP', 'Kekhawatiran', 'Ringkasan', 'Dokumen kurang',
  'Status', 'Jadwal survei', 'Folder kasus', 'Laporan PDF', 'Laporan Docs', 'Jenis laporan',
  'Disetujui', 'Kirim WA', 'Terkirim', 'Kawal: akta PPAT', 'Kawal: pajak', 'Kawal: balik nama',
  'Aksi', 'Catatan sistem', 'Catatan mitra', 'ID acara', 'Pesan WA klien (awal)'
];

var STATUS = {
  BARU: 'Baru', TERJADWAL: 'Terjadwal', DISURVEI: 'Disurvei', CEK_ULANG: 'Perlu dicek ulang',
  PERIKSA: 'Perlu diperiksa', SIAP: 'Siap dikirim', KAWAL: 'Kawal berjalan', SELESAI: 'Selesai'
};

// Dokumen wajib per paket: [label yang ditampilkan, kata kunci pada pilihan form intake]
var DOK = {
  SERTIPIKAT: ['Foto sertipikat (halaman depan dan gambar tanah)', 'Foto sertipikat'],
  SKT: ['Surat keterangan tanah dari kepala desa', 'Surat keterangan tanah'],
  KTP: ['Foto KTP penjual', 'KTP penjual'],
  PBB: ['Bukti bayar PBB terakhir', 'PBB'],
  RIWAYAT: ['Surat riwayat: akta hibah, surat waris, atau surat jual beli lama', 'Surat lain']
};

// Pilihan baku pertimbangan hukum sederhana (dipakai di form survei dan laporan)
var PERTIMBANGAN = [
  'PBB atas nama penjual dan lunas',
  'PBB masih atas nama orang lain, perlu dijelaskan hubungannya dengan penjual',
  'Ada tunggakan PBB, sebaiknya dilunasi penjual sebelum transaksi',
  'Surat masih atas nama orang tua penjual, perlu surat keterangan waris dan persetujuan semua ahli waris',
  'Penjual sudah menikah, perlu persetujuan suami atau istri penjual',
  'Batas di lapangan berbeda dengan keterangan penjual, perlu pengukuran ulang',
  'Tanah dikuasai atau digarap pihak lain, perlu diselesaikan sebelum membayar',
  'Belum sertipikat, peralihan cukup kuat bila dibuat akta di PPAT dan diketahui kepala desa',
  'Dokumen asli dipegang pihak lain (bank atau perantara), perlu dipastikan sebelum membayar',
  'Jangan membayar uang muka sebelum syarat di atas dipenuhi'
];

// Pilihan jawaban survei. Dipakai bersama oleh Form Hasil Survei dan Aplikasi Survei, jadi cukup diubah di sini.
var PILIHAN = {
  'Patok batas': ['Ada di semua sudut', 'Ada sebagian', 'Tidak ada patok'],
  'Batas dibanding keterangan penjual': ['Sesuai', 'Ada selisih', 'Tidak bisa dicocokkan'],
  'Pengakuan tetangga batas': ['Semua tetangga mengakui batas', 'Sebagian mengakui', 'Ada yang keberatan', 'Tidak sempat ditanya'],
  'Penguasaan tanah sekarang': ['Kosong atau dikuasai penjual', 'Digarap atau ditempati pihak lain', 'Ada bangunan pihak lain'],
  'Kondisi surat tanah': ['Sertipikat asli dilihat, nama dan data cocok dengan penjual', 'Sertipikat ada, tetapi nama atau data tidak cocok',
    'Surat keterangan tanah dari desa, lengkap', 'Surat keterangan tanah ada, tetapi belum lengkap', 'Tidak ada surat yang bisa ditunjukkan'],
  'PBB': ['Atas nama penjual dan lunas', 'Atas nama orang lain', 'Ada tunggakan', 'Tidak ada bukti PBB'],
  'Paket kasus ini': ['Cek Cepat', 'Uji Tuntas', 'Kawal'],
  'Kesimpulan Cek Cepat': ['Lanjut', 'Hati-hati', 'Berhenti'],
  'Keterangan kepala desa': ['Tidak ada sengketa', 'Ada catatan sengketa', 'Belum didapat'],
  'Kawasan hutan': ['Di luar kawasan hutan', 'Berbatasan dengan kawasan hutan', 'Di dalam kawasan hutan', 'Belum dicek'],
  'Tanah adat atau marga': ['Bukan tanah adat/marga', 'Tanah adat/marga, sudah ada persetujuan tetua', 'Tanah adat/marga, belum ada persetujuan'],
  'Ahli waris dan suami/istri penjual': ['Semua setuju dan bersedia tanda tangan', 'Sebagian belum setuju', 'Tidak berlaku'],
  'Kesimpulan Uji Tuntas': ['Aman', 'Aman dengan syarat', 'Jangan dibeli']
};

// ================================ PEMASANGAN ================================

function pasang() {
  hanyaDariEditor_();
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('ID_SHEET')) {
    throw new Error('Sistem sudah terpasang. Sheet: ' + SpreadsheetApp.openById(props.getProperty('ID_SHEET')).getUrl());
  }
  var formIntake = FormApp.openByUrl(TAUTAN_EDIT_FORM_INTAKE);

  // Folder Drive
  var induk = DriveApp.createFolder(NAMA_USAHA + ' - Sistem Kasus');
  var folderKasus = induk.createFolder('Kasus');
  var folderTemplat = induk.createFolder('Templat laporan');

  // Sheet pusat
  var ss = SpreadsheetApp.create('Pelacak Kasus - ' + NAMA_USAHA);
  DriveApp.getFileById(ss.getId()).moveTo(induk);
  ss.setSpreadsheetTimeZone(TZ);
  var sh = ss.getSheets()[0].setName('Kasus');
  sh.getRange(1, 1, 1, KOLOM.length).setValues([KOLOM]).setFontWeight('bold')
    .setBackground('#0C0B22').setFontColor('#FFFFFF').setWrap(true);
  sh.setFrozenRows(1); sh.setFrozenColumns(3);
  var cb = SpreadsheetApp.newDataValidation().requireCheckbox().build();
  ['Disetujui', 'Terkirim', 'Kawal: akta PPAT', 'Kawal: pajak', 'Kawal: balik nama'].forEach(function (k) {
    sh.getRange(2, KOLOM.indexOf(k) + 1, 999, 1).setDataValidation(cb);
  });
  sh.getRange(2, KOLOM.indexOf('Aksi') + 1, 999, 1).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['Buat ulang PDF dari Docs', 'Jadwalkan ulang survei', 'Perbarui daftar form survei'], true).build());
  sh.getRange(2, KOLOM.indexOf('Jadwal survei') + 1, 999, 1).setNumberFormat('ddd, dd mmm yyyy HH:mm');
  sh.getRange(2, KOLOM.indexOf('Tanggal masuk') + 1, 999, 1).setNumberFormat('dd mmm yyyy HH:mm');

  var peng = ss.insertSheet('Pengaturan');
  peng.getRange(1, 1, 13, 2).setValues([
    ['Pengaturan', 'Nilai'],
    ['Email mitra', EMAIL_MITRA],
    ['Nama pemeriksa', NAMA_PEMERIKSA],
    ['Nomor WA usaha', NOMOR_WA_USAHA],
    ['Survei paling cepat (hari kerja setelah form masuk)', 2],
    ['Survei paling cepat jika mendesak (hari kerja)', 1],
    ['Jam slot survei (pisahkan koma)', '09:00, 13:30'],
    ['Lama survei (jam)', 2],
    ['Survei maksimal per hari', 2],
    ['Hari libur tambahan (yyyy-mm-dd, pisahkan koma)', ''],
    ['Jarak tahap Kawal dari laporan awal (hari: akta, pajak, balik nama)', '7, 10, 30'],
    ['Jam email jadwal harian', 6],
    ['Cara kirim laporan ke klien (Lampiran PDF / Tautan Drive)', 'Lampiran PDF']
  ]);
  peng.getRange(1, 1, 1, 2).setFontWeight('bold');
  peng.setColumnWidth(1, 430); peng.setColumnWidth(2, 260);
  peng.getRange('D1').setValue('Ubah kolom Nilai saja. Jam email harian berlaku setelah fungsi "pasangPemicu" dijalankan ulang.');

  // Kalender
  var kal = CalendarApp.createCalendar('Survei ' + NAMA_USAHA, { timeZone: TZ, color: CalendarApp.Color.RED });
  try { CalendarApp.subscribeToCalendar(ID_KALENDER_LIBUR); } catch (e) { /* sudah berlangganan */ }

  // Form Hasil Survei
  var formSurvei = buatFormSurvei_(ss);

  // Templat
  var tCek = buatTemplat_('CEK', folderTemplat);
  var tUji = buatTemplat_('UJI', folderTemplat);
  var tKawal = buatTemplat_('KAWAL', folderTemplat);

  props.setProperties({
    ID_SHEET: ss.getId(), ID_FORM_INTAKE: formIntake.getId(), ID_FORM_SURVEI: formSurvei.getId(),
    ID_KALENDER: kal.getId(), ID_FOLDER_KASUS: folderKasus.getId(),
    ID_TEMPLAT_CEK: tCek, ID_TEMPLAT_UJI: tUji, ID_TEMPLAT_KAWAL: tKawal
  });
  pasangPemicu();
  if (EMAIL_MITRA_AKSES) { induk.addEditor(EMAIL_MITRA_AKSES); ss.addEditor(EMAIL_MITRA_AKSES); }

  var tautanSurvei = formSurvei.getPublishedUrl();
  try { tautanSurvei = formSurvei.shortenFormUrl(tautanSurvei); } catch (e) {}
  Logger.log('SELESAI DIPASANG.');
  Logger.log('Sheet Pelacak Kasus : ' + ss.getUrl());
  Logger.log('Form Hasil Survei (simpan di HP mitra): ' + tautanSurvei);
  Logger.log('Folder sistem       : ' + induk.getUrl());
  Logger.log('Kalender            : Survei ' + NAMA_USAHA + ' (sudah muncul di Google Calendar akun ini)');
}

function pasangPemicu() {
  hanyaDariEditor_();
  var p = PropertiesService.getScriptProperties();
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('agenIntake').forForm(p.getProperty('ID_FORM_INTAKE')).onFormSubmit().create();
  ScriptApp.newTrigger('agenOlahData').forForm(p.getProperty('ID_FORM_SURVEI')).onFormSubmit().create();
  ScriptApp.newTrigger('saatSheetDiedit').forSpreadsheet(p.getProperty('ID_SHEET')).onEdit().create();
  ScriptApp.newTrigger('sinkronJadwal').timeBased().everyMinutes(15).create();
  var jam = Number(pengaturan_()['Jam email jadwal harian']) || 6;
  ScriptApp.newTrigger('kirimJadwalHarian').timeBased().atHour(jam).everyDays(1).inTimezone(TZ).create();
}

// ================================ AGEN 1: INTAKE ================================

function agenIntake(e) {
  var kunci = LockService.getScriptLock(); kunci.waitLock(30000);
  try {
    var j = jawabanKeObjek_(e.response);
    var conf = pengaturan_();
    var nomor = nomorKasusBaru_();
    var nama = ambil_(j, 'Nama lengkap');
    var folder = DriveApp.getFolderById(prop_('ID_FOLDER_KASUS')).createFolder(nomor + ' ' + nama);

    var paket = paketDari_(ambil_(j, 'Paket yang Anda minati'));
    var surat = ambil_(j, 'Menurut penjual, surat tanahnya');
    var dokAda = [].concat(ambil_(j, 'Dokumen yang sudah ada') || []);
    var kurang = dokumenKurang_(paket, surat, dokAda);
    var rencana = ambil_(j, 'Kapan rencana transaksinya');
    var dp = ambil_(j, 'Apakah sudah membayar uang muka');
    var mendesak = /Kurang dari 1 minggu/.test(rencana) || dp === 'Sudah';

    var data = {
      'Nomor kasus': nomor, 'Tanggal masuk': new Date(), 'Nama klien': nama,
      'WA klien': "'" + ambil_(j, 'Nomor WhatsApp'), 'Domisili': ambil_(j, 'Tinggal di kota'),
      'Bisa ke lokasi': ambil_(j, 'Apakah Anda bisa datang'), 'Kecamatan': ambil_(j, 'Kecamatan letak tanah'),
      'Desa': ambil_(j, 'Nama desa'), 'Tautan Maps': ambil_(j, 'Tautan lokasi Google Maps'),
      'Luas (m2)': ambil_(j, 'Perkiraan luas tanah'), 'Harga (Rp)': ambil_(j, 'Harga yang ditawarkan'),
      'Penjual': ambil_(j, 'Nama penjual'), 'Surat tanah': surat, 'Paket': paket,
      'Rencana transaksi': rencana, 'Sudah bayar DP': dp + (ambil_(j, 'Kalau sudah, berapa') ? ' (' + ambil_(j, 'Kalau sudah, berapa') + ')' : ''),
      'Kekhawatiran': ambil_(j, 'Apa yang paling Anda khawatirkan'),
      'Dokumen kurang': kurang.join('\n') || 'Lengkap untuk tahap awal',
      'Status': STATUS.BARU, 'Folder kasus': folder.getUrl(), 'Jenis laporan': 'Awal',
      'Disetujui': false, 'Terkirim': false, 'Kawal: akta PPAT': false, 'Kawal: pajak': false, 'Kawal: balik nama': false
    };
    data['Ringkasan'] = ringkasan_(data, j, mendesak);
    var pesanAwal = 'Horas Bapak/Ibu ' + nama + ', terima kasih sudah mengisi formulir ' + NAMA_USAHA +
      '. Nomor kasus Anda ' + nomor + '.' +
      (kurang.length ? '\n\nMohon kirim foto dokumen berikut lewat chat ini:\n- ' + kurang.join('\n- ') : '') +
      '\n\nSebelum ada hasil pemeriksaan, sebaiknya jangan dulu membayar uang muka atau menandatangani apa pun dengan penjual. Mauliate!';
    data['Pesan WA klien (awal)'] = linkWa_(data['WA klien'], pesanAwal, 'Buka WA');

    var baris = tambahBaris_(data);

    // Agen 2 langsung bekerja
    var jadwal = agenJadwal_(baris, mendesak);

    MailApp.sendEmail(conf['Email mitra'],
      (mendesak ? '[MENDESAK] ' : '') + 'Kasus baru ' + nomor + ' - ' + nama,
      data['Ringkasan'] + '\n\nDokumen kurang:\n' + data['Dokumen kurang'] +
      '\n\nJadwal survei: ' + (jadwal ? formatTgl_(jadwal) : 'belum terjadwal, lihat Sheet') +
      '\n\nBuka Sheet untuk mengirim pesan WA awal ke klien:\n' + SpreadsheetApp.openById(prop_('ID_SHEET')).getUrl());
    perbaruiDaftarKasus();
  } finally { kunci.releaseLock(); }
}

function ringkasan_(d, j, mendesak) {
  var t = d['Nama klien'] + ' (tinggal di ' + (d['Domisili'] || '-') + ', ' +
    (d['Bisa ke lokasi'] || '').toLowerCase() + ') ingin membeli tanah ' +
    (d['Luas (m2)'] ? 'sekitar ' + d['Luas (m2)'] + ' m2 ' : '') + 'di ' +
    (d['Desa'] ? 'Desa ' + d['Desa'] + ', ' : '') + 'Kec. ' + d['Kecamatan'] +
    (d['Harga (Rp)'] ? ' seharga Rp' + d['Harga (Rp)'] : '') +
    ' untuk ' + (ambil_(j, 'Tanah ini mau dipakai') || 'keperluan yang belum disebut').toLowerCase() + '. ' +
    'Surat menurut penjual: ' + d['Surat tanah'] + '. Penjual: ' + (d['Penjual'] || '-') +
    ' (' + (ambil_(j, 'Hubungan Anda dengan penjual') || 'hubungan tidak disebut') + ', ditawarkan ' +
    (ambil_(j, 'Tanah ini ditawarkan lewat') || '-').toLowerCase() + '). ' +
    'Dokumen asli dipegang: ' + (ambil_(j, 'Siapa yang memegang dokumen') || '-') + '. ' +
    'Hutan: ' + (ambil_(j, 'Apakah tanah ini berada di dalam') || '-') + '. ' +
    'Paket: ' + d['Paket'] + '. Rencana transaksi: ' + d['Rencana transaksi'] + '. DP: ' + d['Sudah bayar DP'] + '.';
  if (d['Kekhawatiran']) t += ' Kekhawatiran klien: "' + d['Kekhawatiran'] + '".';
  if (mendesak) t = 'MENDESAK (transaksi kurang dari seminggu atau DP sudah dibayar). ' + t;
  return t;
}

function dokumenKurang_(paket, surat, ada) {
  var wajib = [DOK.KTP, DOK.PBB];
  if (/sertipikat/i.test(surat) && !/Belum sertipikat/i.test(surat)) wajib.unshift(DOK.SERTIPIKAT);
  else wajib.unshift(DOK.SKT);
  if (paket !== 'Cek Cepat') wajib.push(DOK.RIWAYAT);
  var teks = ada.join(' | ');
  return wajib.filter(function (d) { return teks.indexOf(d[1]) < 0; }).map(function (d) { return d[0]; });
}

function paketDari_(s) {
  s = s || '';
  if (/^Cek Cepat/.test(s)) return 'Cek Cepat';
  if (/^Uji Tuntas/.test(s)) return 'Uji Tuntas';
  if (/^Kawal/.test(s)) return 'Kawal';
  return 'Belum dipilih';
}

function nomorKasusBaru_() {
  var p = PropertiesService.getScriptProperties();
  var th = Utilities.formatDate(new Date(), TZ, 'yyyy');
  var n = Number(p.getProperty('NO_' + th) || 0) + 1;
  p.setProperty('NO_' + th, String(n));
  return 'KT-' + th + '-' + ('00' + n).slice(-3);
}

// ================================ AGEN 2: JADWAL ================================

function agenJadwal_(baris, mendesak) {
  var conf = pengaturan_();
  var sh = sheetKasus_(), c = kolom_(sh);
  var row = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];
  var kec = row[c['Kecamatan']];
  var minHari = Number(mendesak ? conf['Survei paling cepat jika mendesak (hari kerja)'] : conf['Survei paling cepat (hari kerja setelah form masuk)']) || 2;
  var slots = String(conf['Jam slot survei (pisahkan koma)'] || '09:00').split(',').map(function (s) {
    var p = s.trim().replace('.', ':').split(':'); return ('0' + Number(p[0])).slice(-2) + ':' + ('0' + Number(p[1] || 0)).slice(-2);
  });
  var maks = Math.min(Number(conf['Survei maksimal per hari']) || 2, slots.length);

  // Jadwal yang sudah terisi: { 'yyyy-MM-dd': [ {kec, jam} ] }
  var terisi = {};
  sh.getDataRange().getValues().slice(1).forEach(function (r) {
    if (r[c['Status']] === STATUS.TERJADWAL && r[c['Jadwal survei']] instanceof Date) {
      var k = Utilities.formatDate(r[c['Jadwal survei']], TZ, 'yyyy-MM-dd');
      (terisi[k] = terisi[k] || []).push({ kec: r[c['Kecamatan']], jam: Utilities.formatDate(r[c['Jadwal survei']], TZ, 'HH:mm') });
    }
  });

  var hari = hariKerjaBerikut_(new Date(), minHari, 30);
  var pilih = null;
  // 1) hari yang sudah ada survei di kecamatan sama dan masih ada slot (cari dalam 10 hari kerja pertama)
  for (var i = 0; i < Math.min(10, hari.length) && !pilih; i++) {
    var isi = terisi[hari[i]] || [];
    if (isi.length < maks && isi.some(function (x) { return x.kec === kec; })) pilih = hari[i];
  }
  // 2) hari kerja pertama yang masih ada slot
  for (var k = 0; k < hari.length && !pilih; k++) if ((terisi[hari[k]] || []).length < maks) pilih = hari[k];
  if (!pilih) { catat_(baris, 'Tidak ada slot kosong 30 hari ke depan; jadwalkan manual.'); return null; }

  var dipakai = (terisi[pilih] || []).map(function (x) { return x.jam; });
  var jam = slots.filter(function (s) { return dipakai.indexOf(s) < 0; })[0];
  var mulai = new Date(pilih + 'T' + jam + ':00+07:00');
  var selesai = new Date(mulai.getTime() + (Number(conf['Lama survei (jam)']) || 2) * 3600000);

  var paket = row[c['Paket']];
  var ev = kalender_().createEvent('Survei ' + row[c['Nomor kasus']] + ' - ' + row[c['Nama klien']] + ' (' + kec + ')', mulai, selesai, {
    location: (row[c['Desa']] ? 'Desa ' + row[c['Desa']] + ', ' : '') + 'Kec. ' + kec,
    description: deskripsiAcara_(row, c, paket)
  });
  ev.addPopupReminder(60);
  sh.getRange(baris, c['Jadwal survei'] + 1).setValue(mulai);
  sh.getRange(baris, c['ID acara'] + 1).setValue(ev.getId());
  sh.getRange(baris, c['Status'] + 1).setValue(STATUS.TERJADWAL);
  return mulai;
}

function deskripsiAcara_(row, c, paket) {
  var cek = ['Cek patok semua sudut, foto tiap patok', 'Cocokkan batas dengan keterangan penjual dan tetangga',
    'Siapa yang menguasai atau menggarap tanah sekarang', 'Lihat surat asli dan PBB terakhir'];
  if (paket !== 'Cek Cepat') cek = cek.concat(['Riwayat tanah dan surat-surat lama', 'Keterangan kepala desa (sengketa atau tidak)',
    'Kawasan hutan dan tanah adat/marga', 'Persetujuan ahli waris dan suami/istri penjual']);
  return 'Klien: ' + row[c['Nama klien']] + '  WA: ' + String(row[c['WA klien']]).replace(/^'/, '') +
    '\nPaket: ' + paket + '\nPenjual: ' + (row[c['Penjual']] || '-') + '\nSurat: ' + row[c['Surat tanah']] +
    '\nMaps: ' + (row[c['Tautan Maps']] || '-') + '\nFolder foto: ' + row[c['Folder kasus']] +
    '\n\nDaftar cek:\n- ' + cek.join('\n- ') +
    '\n\nSesudah survei: unggah foto ke folder kasus, lalu isi Form Hasil Survei.' +
    '\nGeser acara ini kalau jadwal berubah; Sheet ikut menyesuaikan dalam 15 menit.';
}

function hariKerjaBerikut_(dari, mulaiKe, jumlah) {
  var libur = hariLibur_();
  var hasil = [], d = new Date(dari.getTime()), hitung = 0;
  while (hasil.length < jumlah) {
    d = new Date(d.getTime() + 86400000);
    var k = Utilities.formatDate(d, TZ, 'yyyy-MM-dd');
    var hariKe = Number(Utilities.formatDate(d, TZ, 'u')); // 1 Senin ... 7 Minggu
    if (hariKe === 7 || libur[k]) continue;
    hitung++;
    if (hitung >= mulaiKe) hasil.push(k);
  }
  return hasil;
}

function hariLibur_() {
  var libur = {};
  String(pengaturan_()['Hari libur tambahan (yyyy-mm-dd, pisahkan koma)'] || '').split(',').forEach(function (s) {
    if (s.trim()) libur[s.trim()] = true;
  });
  try {
    var kal = CalendarApp.getCalendarById(ID_KALENDER_LIBUR);
    if (kal) kal.getEvents(new Date(), new Date(Date.now() + 70 * 86400000)).forEach(function (ev) {
      libur[Utilities.formatDate(ev.getStartTime(), TZ, 'yyyy-MM-dd')] = true;
    });
  } catch (e) { /* kalender libur tidak tersedia */ }
  return libur;
}

/** Setiap 15 menit: tanggal yang digeser di Calendar disalin ke Sheet. */
function sinkronJadwal() {
  var sh = sheetKasus_(), c = kolom_(sh), kal = kalender_();
  var data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (r[c['Status']] !== STATUS.TERJADWAL || !r[c['ID acara']]) continue;
    var ev = kal.getEventById(r[c['ID acara']]);
    if (!ev) { catat_(i + 1, 'Acara survei dihapus dari Calendar; pilih Aksi "Jadwalkan ulang survei".'); sh.getRange(i + 1, c['ID acara'] + 1).setValue(''); continue; }
    var lama = r[c['Jadwal survei']];
    if (!(lama instanceof Date) || lama.getTime() !== ev.getStartTime().getTime()) {
      sh.getRange(i + 1, c['Jadwal survei'] + 1).setValue(ev.getStartTime());
      catat_(i + 1, 'Jadwal digeser ke ' + formatTgl_(ev.getStartTime()));
    }
  }
}

/** Email pagi: jadwal survei hari ini + kasus yang menunggu mitra. */
function kirimJadwalHarian() {
  var sh = sheetKasus_(), c = kolom_(sh);
  var hariIni = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  var survei = [], tunggu = [];
  sh.getDataRange().getValues().slice(1).forEach(function (r) {
    var j = r[c['Jadwal survei']];
    if (r[c['Status']] === STATUS.TERJADWAL && j instanceof Date && Utilities.formatDate(j, TZ, 'yyyy-MM-dd') === hariIni)
      survei.push(Utilities.formatDate(j, TZ, 'HH:mm') + '  ' + r[c['Nomor kasus']] + '  ' + r[c['Nama klien']] + '  Desa ' + r[c['Desa']] + ', ' + r[c['Kecamatan']] + '  (' + r[c['Paket']] + ')');
    if ([STATUS.PERIKSA, STATUS.CEK_ULANG, STATUS.SIAP].indexOf(r[c['Status']]) >= 0)
      tunggu.push(r[c['Nomor kasus']] + '  ' + r[c['Nama klien']] + '  -> ' + r[c['Status']]);
  });
  if (!survei.length && !tunggu.length) return;
  MailApp.sendEmail(pengaturan_()['Email mitra'], 'Jadwal ' + NAMA_USAHA + ' hari ini (' + hariIni + ')',
    'SURVEI HARI INI\n' + (survei.join('\n') || '-') + '\n\nMENUNGGU TINDAKAN ANDA\n' + (tunggu.join('\n') || '-') +
    '\n\nSheet: ' + SpreadsheetApp.openById(prop_('ID_SHEET')).getUrl());
}

// ================================ FORM HASIL SURVEI ================================

function buatFormSurvei_(ss) {
  var f = FormApp.create('Hasil Survei - ' + NAMA_USAHA);
  f.setDescription('Diisi mitra sesudah survei lokasi. Unggah foto ke folder kasus di Google Drive dulu (nama file berurutan, misalnya F1, F2), baru isi form ini. Kalau ada yang salah, isi ulang saja: laporan dibuat dari isian terakhir.')
    .setCollectEmail(false).setProgressBar(true).setAllowResponseEdits(false);
  f.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  f.addListItem().setTitle('Nomor kasus').setHelpText('Daftar diperbarui otomatis.').setChoiceValues(['(belum ada kasus)']).setRequired(true);
  f.addDateItem().setTitle('Tanggal survei').setRequired(true);
  f.addTextItem().setTitle('Hadir saat survei').setHelpText('Contoh: penjual, klien lewat video call, tetangga sebelah utara');

  f.addPageBreakItem().setTitle('Cek tanah di lokasi');
  f.addMultipleChoiceItem().setTitle('Patok batas').setChoiceValues(PILIHAN['Patok batas']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Batas dibanding keterangan penjual').setChoiceValues(PILIHAN['Batas dibanding keterangan penjual']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Pengakuan tetangga batas').setChoiceValues(PILIHAN['Pengakuan tetangga batas']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Penguasaan tanah sekarang').setChoiceValues(PILIHAN['Penguasaan tanah sekarang']).setRequired(true);

  f.addPageBreakItem().setTitle('Kelengkapan surat dan PBB');
  f.addMultipleChoiceItem().setTitle('Kondisi surat tanah').setChoiceValues(PILIHAN['Kondisi surat tanah']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('PBB').setChoiceValues(PILIHAN['PBB']).setRequired(true);
  f.addCheckboxItem().setTitle('Pertimbangan hukum sederhana').setHelpText('Centang semua yang berlaku. Muncul di laporan apa adanya.').setChoiceValues(PERTIMBANGAN);

  var halPaket = f.addPageBreakItem().setTitle('Paket');
  var pilihPaket = f.addMultipleChoiceItem().setTitle('Paket kasus ini').setRequired(true);

  var halCek = f.addPageBreakItem().setTitle('Kesimpulan Cek Cepat');
  f.addMultipleChoiceItem().setTitle('Kesimpulan Cek Cepat').setChoiceValues(PILIHAN['Kesimpulan Cek Cepat']).setRequired(true);
  f.addParagraphTextItem().setTitle('Alasan kesimpulan (Cek Cepat)').setHelpText('2 sampai 3 kalimat untuk klien.').setRequired(true);
  f.addParagraphTextItem().setTitle('Catatan pemeriksa (Cek Cepat)');
  var halUji = f.addPageBreakItem().setTitle('Uji Tuntas: riwayat dan status tanah');
  f.addParagraphTextItem().setTitle('Riwayat tanah').setHelpText('Dari siapa ke siapa, tahun, dan dasar suratnya.').setRequired(true);
  f.addMultipleChoiceItem().setTitle('Keterangan kepala desa').setChoiceValues(PILIHAN['Keterangan kepala desa']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Kawasan hutan').setChoiceValues(PILIHAN['Kawasan hutan']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Tanah adat atau marga').setChoiceValues(PILIHAN['Tanah adat atau marga']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Ahli waris dan suami/istri penjual').setChoiceValues(PILIHAN['Ahli waris dan suami/istri penjual']).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Kesimpulan Uji Tuntas').setChoiceValues(PILIHAN['Kesimpulan Uji Tuntas']).setRequired(true);
  f.addParagraphTextItem().setTitle('Alasan kesimpulan (Uji Tuntas)').setRequired(true);
  f.addParagraphTextItem().setTitle('Syarat sebelum membeli').setHelpText('Isi kalau kesimpulan "Aman dengan syarat". Satu syarat per baris.');
  f.addParagraphTextItem().setTitle('Catatan pemeriksa (Uji Tuntas)');

  pilihPaket.setChoices([
    pilihPaket.createChoice('Cek Cepat', halCek),
    pilihPaket.createChoice('Uji Tuntas', halUji),
    pilihPaket.createChoice('Kawal', halUji)
  ]);
  // Halaman Cek Cepat selesai -> langsung kirim (tidak lanjut ke halaman Uji Tuntas)
  halUji.setGoToPage(FormApp.PageNavigationType.SUBMIT);
  return f;
}

/** Perbarui pilihan "Nomor kasus" di form survei. */
function perbaruiDaftarKasus() {
  var sh = sheetKasus_(), c = kolom_(sh);
  var pilihan = sh.getDataRange().getValues().slice(1).filter(function (r) {
    return [STATUS.BARU, STATUS.TERJADWAL, STATUS.CEK_ULANG, STATUS.DISURVEI, STATUS.PERIKSA].indexOf(r[c['Status']]) >= 0;
  }).map(function (r) { return r[c['Nomor kasus']] + ' · ' + r[c['Nama klien']] + ' · ' + (r[c['Desa']] || r[c['Kecamatan']]); });
  if (!pilihan.length) pilihan = ['(belum ada kasus)'];
  var f = FormApp.openById(prop_('ID_FORM_SURVEI'));
  f.getItems(FormApp.ItemType.LIST).forEach(function (it) {
    if (it.getTitle() === 'Nomor kasus') it.asListItem().setChoiceValues(pilihan);
  });
}

// ================================ AGEN 3: OLAH DATA ================================

function agenOlahData(e) {
  var kunci = LockService.getScriptLock(); kunci.waitLock(30000);
  try {
    var s = jawabanKeObjek_(e.response);
    var nomor = String(s['Nomor kasus'] || '').split(' ')[0];
    var baris = cariBaris_(nomor);
    if (!baris) { MailApp.sendEmail(pengaturan_()['Email mitra'], 'Form survei: nomor kasus tidak ditemukan', 'Isian: ' + s['Nomor kasus']); return; }
    prosesHasilSurvei_(baris, s);
  } finally { kunci.releaseLock(); }
}

/** Dipakai Form Hasil Survei dan Aplikasi Survei. s = jawaban (judul pertanyaan -> isi). Kunci dipegang pemanggil. */
function prosesHasilSurvei_(baris, s) {
  var nomor = String(s['Nomor kasus'] || '').split(' ')[0];
  var sh = sheetKasus_(), c = kolom_(sh);
  var paket = s['Paket kasus ini'];
  sh.getRange(baris, c['Paket'] + 1).setValue(paket);

  var masalah = periksaIsian_(s, paket);
  // Agen 4 langsung bekerja
  var hasil = agenPenyusun_(baris, s, paket === 'Cek Cepat' ? 'CEK' : 'UJI');
  sh.getRange(baris, c['Status'] + 1).setValue(masalah.length ? STATUS.CEK_ULANG : STATUS.PERIKSA);
  sh.getRange(baris, c['Disetujui'] + 1).setValue(false);
  catat_(baris, 'Survei diterima ' + formatTgl_(new Date()) + (masalah.length ? '. PERLU DICEK: ' + masalah.join('; ') : ''));
  var nama = sh.getRange(baris, c['Nama klien'] + 1).getValue();
  MailApp.sendEmail(pengaturan_()['Email mitra'],
    (masalah.length ? '[Perlu dicek ulang] ' : '') + 'Laporan ' + nomor + ' - ' + nama + ' siap diperiksa',
    (masalah.length ? 'Isian yang bertentangan:\n- ' + masalah.join('\n- ') + '\n\nPerbaiki dengan mengisi ulang form survei, atau setujui kalau memang benar.\n\n' : '') +
    'Laporan PDF: ' + hasil.pdf + '\nVersi Docs (bisa diedit; sesudahnya pilih Aksi "Buat ulang PDF dari Docs" di Sheet): ' + hasil.doc +
    '\n\nSesudah dibaca, centang "Disetujui" di Sheet atau tekan Setujui di Aplikasi Survei. PDF juga terlampir di email ini.',
    { attachments: [hasil.berkas.getBlob()], name: NAMA_USAHA });
  return { status: masalah.length ? STATUS.CEK_ULANG : STATUS.PERIKSA, masalah: masalah, pdf: hasil.pdf, doc: hasil.doc };
}

function periksaIsian_(s, paket) {
  var m = [];
  var k = paket === 'Cek Cepat' ? s['Kesimpulan Cek Cepat'] : s['Kesimpulan Uji Tuntas'];
  var positif = (k === 'Lanjut' || k === 'Aman');
  if (!k) m.push('Kesimpulan belum diisi');
  if (positif && s['Patok batas'] === 'Tidak ada patok') m.push('Patok tidak ada, tetapi kesimpulan "' + k + '"');
  if (positif && s['Batas dibanding keterangan penjual'] === 'Ada selisih') m.push('Batas berselisih, tetapi kesimpulan "' + k + '"');
  if (positif && s['Pengakuan tetangga batas'] === 'Ada yang keberatan') m.push('Ada tetangga keberatan, tetapi kesimpulan "' + k + '"');
  if (positif && /pihak lain/.test(s['Penguasaan tanah sekarang'] || '')) m.push('Tanah dikuasai pihak lain, tetapi kesimpulan "' + k + '"');
  if (positif && /Tidak ada surat|tidak cocok/.test(s['Kondisi surat tanah'] || '')) m.push('Surat bermasalah, tetapi kesimpulan "' + k + '"');
  if (paket !== 'Cek Cepat') {
    if (k === 'Aman' && s['Kawasan hutan'] === 'Di dalam kawasan hutan') m.push('Tanah di dalam kawasan hutan, tetapi kesimpulan "Aman"');
    if (k === 'Aman' && /belum ada persetujuan/.test(s['Tanah adat atau marga'] || '')) m.push('Tanah adat/marga belum disetujui, tetapi kesimpulan "Aman"');
    if (k === 'Aman' && s['Keterangan kepala desa'] === 'Ada catatan sengketa') m.push('Ada catatan sengketa dari desa, tetapi kesimpulan "Aman"');
    if (k === 'Aman dengan syarat' && !s['Syarat sebelum membeli']) m.push('Kesimpulan "Aman dengan syarat" tetapi syarat kosong');
  }
  return m;
}

// ================================ AGEN 4: PENYUSUN ================================

/** jenis: 'CEK' | 'UJI' | 'KAWAL'. s = jawaban survei (objek). Mengembalikan {pdf, doc}. */
function agenPenyusun_(baris, s, jenis) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var r = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];
  var conf = pengaturan_();
  var folder = DriveApp.getFolderById(idDariUrl_(r[c['Folder kasus']]));
  var nomor = r[c['Nomor kasus']];
  var judul = { CEK: 'Laporan Cek Cepat', UJI: 'Laporan Uji Tuntas', KAWAL: 'Laporan Akhir Pendampingan' }[jenis];
  var namaFile = nomor + ' ' + judul + ' - ' + r[c['Nama klien']];

  var salinan = DriveApp.getFileById(prop_('ID_TEMPLAT_' + jenis)).makeCopy(namaFile, folder);
  var doc = DocumentApp.openById(salinan.getId());
  var body = doc.getBody();
  var k = jenis === 'CEK' ? s['Kesimpulan Cek Cepat'] : s['Kesimpulan Uji Tuntas'];
  var isi = {
    NOMOR: nomor, NAMA_KLIEN: r[c['Nama klien']], DESA: r[c['Desa']] || '-', KECAMATAN: r[c['Kecamatan']],
    LUAS: r[c['Luas (m2)']] || '-', HARGA: r[c['Harga (Rp)']] ? 'Rp' + r[c['Harga (Rp)']] : '-',
    PENJUAL: r[c['Penjual']] || '-', SURAT: r[c['Surat tanah']] || '-',
    TGL_SURVEI: s['Tanggal survei'] ? formatTanggalForm_(s['Tanggal survei']) : '-',
    HADIR: s['Hadir saat survei'] || '-',
    PATOK: s['Patok batas'] || '-', PATOK_DETAIL: s.PATOK_DETAIL || '', BATAS: s['Batas dibanding keterangan penjual'] || '-',
    TETANGGA: s['Pengakuan tetangga batas'] || '-', PENGUASAAN: s['Penguasaan tanah sekarang'] || '-',
    KONDISI_SURAT: s['Kondisi surat tanah'] || '-', PBB: s['PBB'] || '-',
    PERTIMBANGAN: daftar_(s['Pertimbangan hukum sederhana']) || 'Tidak ada catatan khusus.',
    KESIMPULAN: (k || '-').toUpperCase(),
    ALASAN: (jenis === 'CEK' ? s['Alasan kesimpulan (Cek Cepat)'] : s['Alasan kesimpulan (Uji Tuntas)']) || '-',
    CATATAN: (jenis === 'CEK' ? s['Catatan pemeriksa (Cek Cepat)'] : s['Catatan pemeriksa (Uji Tuntas)']) || '-',
    RIWAYAT: s['Riwayat tanah'] || '-', KET_DESA: s['Keterangan kepala desa'] || '-',
    HUTAN: s['Kawasan hutan'] || '-', ADAT: s['Tanah adat atau marga'] || '-',
    WARIS: s['Ahli waris dan suami/istri penjual'] || '-',
    SYARAT: daftar_(String(s['Syarat sebelum membeli'] || '').split('\n').filter(String)) || '-',
    SARAN: saran_(k), PEMERIKSA: conf['Nama pemeriksa'], WA_USAHA: conf['Nomor WA usaha'],
    TGL_LAPORAN: tanggalId_(new Date()),
    TGL_AJB: s.TGL_AJB || '-', TGL_PAJAK: s.TGL_PAJAK || '-', TGL_BALIK_NAMA: s.TGL_BALIK_NAMA || '-'
  };
  Object.keys(isi).forEach(function (key) {
    // Google Docs menolak teks kosong ("Cannot insert an empty text element"): pakai spasi.
    var nilai = String(isi[key] == null ? '' : isi[key]).replace(/\$/g, 'S');
    body.replaceText('\\{\\{' + key + '\\}\\}', nilai || ' ');
  });
  sisipkanFoto_(body, folder);
  doc.saveAndClose();

  // Hapus PDF lama dengan nama sama, lalu buat PDF baru
  var lama = folder.getFilesByName(namaFile + '.pdf');
  while (lama.hasNext()) lama.next().setTrashed(true);
  var pdf = folder.createFile(salinan.getAs('application/pdf').setName(namaFile + '.pdf'));
  // Hapus versi Docs lama (kecuali yang baru)
  var docsLama = folder.getFilesByName(namaFile);
  while (docsLama.hasNext()) { var f = docsLama.next(); if (f.getId() !== salinan.getId()) f.setTrashed(true); }

  sh.getRange(baris, c['Laporan PDF'] + 1).setValue(pdf.getUrl());
  sh.getRange(baris, c['Laporan Docs'] + 1).setValue(salinan.getUrl());
  sh.getRange(baris, c['Jenis laporan'] + 1).setValue(jenis === 'KAWAL' ? 'Akhir' : 'Awal');
  return { pdf: pdf.getUrl(), doc: salinan.getUrl(), berkas: pdf };
}

function sisipkanFoto_(body, folder) {
  var tanda = body.findText('\\{\\{FOTO\\}\\}');
  if (!tanda) return;
  var par = tanda.getElement().getParent().asParagraph();
  var idx = body.getChildIndex(par);
  var foto = [], it = folder.getFiles();
  while (it.hasNext()) { var f = it.next(); if (/^image\//.test(f.getMimeType())) foto.push(f); }
  foto.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'id', { numeric: true }); });
  foto = foto.slice(0, 8);
  par.setText(foto.length ? 'Foto diambil petugas di lokasi pada hari survei.' : 'Foto belum diunggah ke folder kasus.');
  foto.forEach(function (f, i) {
    // Jangan menyisipkan paragraf kosong (Google Docs menolaknya); sisipkan gambar langsung.
    try {
      var img = body.insertImage(idx + 1 + i * 2, f.getBlob());
      var w = img.getWidth(), h = img.getHeight(), lebar = 420;
      if (w > lebar) { img.setWidth(lebar); img.setHeight(Math.round(h * lebar / w)); }
    } catch (e) { body.insertParagraph(idx + 1 + i * 2, '(Foto ' + f.getName() + ' tidak bisa disisipkan; terlalu besar)'); }
    body.insertParagraph(idx + 2 + i * 2, 'Foto ' + (i + 1) + ': ' + f.getName().replace(/\.[^.]+$/, '')).setItalic(true).setFontSize(9);
  });
}

function saran_(k) {
  return ({
    'Lanjut': 'Tanda bahaya utama tidak ditemukan. Untuk kepastian penuh sebelum membayar, disarankan Uji Tuntas Lengkap. Jangan membayar lunas sebelum akta dibuat di PPAT.',
    'Hati-hati': 'Ada hal yang harus dijelaskan penjual lebih dulu (lihat pertimbangan). Tunda uang muka sampai hal itu selesai, atau lanjutkan ke Uji Tuntas Lengkap.',
    'Berhenti': 'Disarankan tidak melanjutkan pembelian dalam keadaan sekarang. Jangan membayar uang muka.',
    'Aman': 'Tanah layak dibeli. Lanjutkan dengan pembuatan akta jual beli di PPAT dan pembayaran melalui cara yang tercatat.',
    'Aman dengan syarat': 'Tanah layak dibeli setelah syarat di atas dipenuhi. Masukkan syarat itu ke dalam perjanjian dengan penjual.',
    'Jangan dibeli': 'Risiko terlalu besar. Disarankan tidak membeli tanah ini dan meminta kembali uang muka bila sudah dibayar.'
  })[k] || '-';
}

// ================================ SHEET: CENTANG MITRA ================================

function saatSheetDiedit(e) {
  var sh = e.range.getSheet();
  if (sh.getName() !== 'Kasus' || e.range.getRow() < 2 || e.range.getNumRows() > 1) return;
  var c = kolom_(sh), baris = e.range.getRow(), kol = e.range.getColumn() - 1;
  var r = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];
  var centang = e.range.getValue() === true;

  if (kol === c['Aksi'] && e.range.getValue()) {
    var aksi = e.range.getValue();
    e.range.setValue('');
    if (aksi === 'Buat ulang PDF dari Docs') aksiBuatUlangPdf_(baris);
    if (aksi === 'Jadwalkan ulang survei') aksiJadwalUlang_(baris);
    if (aksi === 'Perbarui daftar form survei') { perbaruiDaftarKasus(); catat_(baris, 'Daftar form survei diperbarui.'); }
    return;
  }

  if (kol === c['Disetujui'] && centang) {
    var h1 = setujuiLaporan_(baris);
    if (!h1.ok) e.range.setValue(false);
  }

  if (kol === c['Terkirim'] && centang) {
    var h2 = tandaiTerkirim_(baris);
    if (!h2.ok) e.range.setValue(false);
  }

  if (TAHAP_KAWAL.some(function (t) { return kol === c[t]; }) && centang) {
    selesaikanTahapKawal_(baris, sh.getRange(1, kol + 1).getValue(), Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'));
  }
}

var TAHAP_KAWAL = ['Kawal: akta PPAT', 'Kawal: pajak', 'Kawal: balik nama'];

/** Disetujui: siapkan pesan WA laporan. Dipakai Sheet dan Aplikasi Survei. Mengembalikan {ok, wa, pesan}. */
function setujuiLaporan_(baris) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var r = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];
  if (!r[c['Laporan PDF']]) { catat_(baris, 'Belum ada laporan untuk disetujui.'); return { ok: false, pesan: 'Belum ada laporan untuk disetujui.' }; }
  var pdf = DriveApp.getFileById(idDariUrl_(r[c['Laporan PDF']]));
  // Tautan Drive memperlihatkan nama pemilik akun ke klien. Bawaan: kirim PDF sebagai lampiran WA.
  var pakaiTautan = /Tautan/i.test(String(pengaturan_()['Cara kirim laporan ke klien (Lampiran PDF / Tautan Drive)'] || ''));
  if (pakaiTautan) pdf.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  var akhir = r[c['Jenis laporan']] === 'Akhir';
  var pesan = 'Horas Bapak/Ibu ' + r[c['Nama klien']] + ', berikut ' + (akhir ? 'laporan akhir pendampingan' : 'hasil pemeriksaan tanah') +
    ' untuk kasus ' + r[c['Nomor kasus']] + (pakaiTautan ? ':\n' + pdf.getUrl() : '. Berkas PDF-nya kami kirim sesudah pesan ini.') +
    '\n\nSilakan dibaca. Kalau ada yang ingin ditanyakan, balas saja pesan ini. Mauliate!';
  sh.getRange(baris, c['Disetujui'] + 1).setValue(true);
  sh.getRange(baris, c['Kirim WA'] + 1).setFormula(linkWa_(r[c['WA klien']], pesan, 'Kirim laporan'));
  sh.getRange(baris, c['Status'] + 1).setValue(STATUS.SIAP);
  catat_(baris, 'Disetujui ' + formatTgl_(new Date()) + (pakaiTautan ? '; PDF bisa dibuka lewat tautan.' : '; kirim pesan WA, lalu lampirkan PDF dari email laporan.'));
  perbaruiDaftarKasus();
  return { ok: true, wa: waUrl_(r[c['WA klien']], pesan), pesan: pesan };
}

/** Terkirim: Cek Cepat/Uji Tuntas selesai; Kawal masuk tahap pendampingan. Mengembalikan {ok, status, pesan}. */
function tandaiTerkirim_(baris) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var r = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];
  if (r[c['Status']] !== STATUS.SIAP) { catat_(baris, 'Centang Disetujui dulu sebelum Terkirim.'); return { ok: false, pesan: 'Setujui laporan dulu sebelum menandai terkirim.' }; }
  sh.getRange(baris, c['Terkirim'] + 1).setValue(true);
  if (r[c['Paket']] === 'Kawal' && r[c['Jenis laporan']] !== 'Akhir') {
    sh.getRange(baris, c['Status'] + 1).setValue(STATUS.KAWAL);
    buatTahapKawal_(r, c);
    catat_(baris, 'Laporan awal terkirim; tahap Kawal dibuat di Calendar.');
    return { ok: true, status: STATUS.KAWAL };
  }
  sh.getRange(baris, c['Status'] + 1).setValue(STATUS.SELESAI);
  catat_(baris, 'Selesai ' + formatTgl_(new Date()));
  return { ok: true, status: STATUS.SELESAI };
}

/** Satu tahap Kawal selesai (tanggal yyyy-MM-dd). Setelah ketiganya selesai, laporan akhir dibuat. */
function selesaikanTahapKawal_(baris, tahap, tanggal) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var r = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];
  sh.getRange(baris, c[tahap] + 1).setValue(true);
  catat_(baris, tahap + ' selesai ' + tanggal);
  var semua = TAHAP_KAWAL.every(function (t) { return sh.getRange(baris, c[t] + 1).getValue() === true; });
  if (!(semua && r[c['Status']] === STATUS.KAWAL)) return { laporanAkhir: false };
  var s = surveiTerakhir_(r[c['Nomor kasus']]) || {};
  var catatan = String(sh.getRange(baris, c['Catatan sistem'] + 1).getValue() || '');
  s.TGL_AJB = tglTahap_(catatan, 'Kawal: akta PPAT');
  s.TGL_PAJAK = tglTahap_(catatan, 'Kawal: pajak');
  s.TGL_BALIK_NAMA = tglTahap_(catatan, 'Kawal: balik nama');
  var h = agenPenyusun_(baris, s, 'KAWAL');
  sh.getRange(baris, c['Disetujui'] + 1).setValue(false);
  sh.getRange(baris, c['Terkirim'] + 1).setValue(false);
  sh.getRange(baris, c['Kirim WA'] + 1).setValue('');
  sh.getRange(baris, c['Status'] + 1).setValue(STATUS.PERIKSA);
  MailApp.sendEmail(pengaturan_()['Email mitra'], 'Laporan akhir Kawal ' + r[c['Nomor kasus']] + ' siap diperiksa',
    'Laporan PDF: ' + h.pdf + '\nDocs: ' + h.doc + '\n\nSesudah dibaca, centang "Disetujui" di Sheet atau tekan Setujui di Aplikasi Survei. PDF juga terlampir di email ini.',
    { attachments: [h.berkas.getBlob()], name: NAMA_USAHA });
  return { laporanAkhir: true, pdf: h.pdf };
}

function buatTahapKawal_(r, c) {
  var jarak = String(pengaturan_()['Jarak tahap Kawal dari laporan awal (hari: akta, pajak, balik nama)'] || '7, 10, 30').split(',').map(Number);
  var nama = ['Tanda tangan akta di PPAT', 'Pembayaran pajak (BPHTB dan PPh)', 'Pendaftaran balik nama'];
  nama.forEach(function (n, i) {
    var tgl = new Date(Date.now() + (jarak[i] || 7) * 86400000);
    kalender_().createAllDayEvent('Kawal ' + r[c['Nomor kasus']] + ': ' + n + ' (perkiraan)', tgl, {
      description: 'Klien: ' + r[c['Nama klien']] + '\nGeser ke tanggal sebenarnya. Sesudah selesai, centang kolom tahap ini di Sheet.'
    });
  });
}

function aksiBuatUlangPdf_(baris) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var docUrl = sh.getRange(baris, c['Laporan Docs'] + 1).getValue();
  if (!docUrl) { catat_(baris, 'Belum ada laporan Docs untuk dibuat ulang.'); return; }
  var file = DriveApp.getFileById(idDariUrl_(docUrl));
  var folder = file.getParents().next();
  var lama = folder.getFilesByName(file.getName() + '.pdf');
  while (lama.hasNext()) lama.next().setTrashed(true);
  var pdf = folder.createFile(file.getAs('application/pdf').setName(file.getName() + '.pdf'));
  sh.getRange(baris, c['Laporan PDF'] + 1).setValue(pdf.getUrl());
  sh.getRange(baris, c['Disetujui'] + 1).setValue(false);
  sh.getRange(baris, c['Kirim WA'] + 1).setValue('');
  sh.getRange(baris, c['Status'] + 1).setValue(STATUS.PERIKSA);
  catat_(baris, 'PDF dibuat ulang dari Docs ' + formatTgl_(new Date()));
}

function aksiJadwalUlang_(baris) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var id = sh.getRange(baris, c['ID acara'] + 1).getValue();
  if (id) { var ev = kalender_().getEventById(id); if (ev) ev.deleteEvent(); }
  sh.getRange(baris, c['Status'] + 1).setValue(STATUS.BARU);
  var t = agenJadwal_(baris, false);
  catat_(baris, t ? 'Dijadwalkan ulang: ' + formatTgl_(t) : 'Jadwal ulang gagal: tidak ada slot kosong.');
}

// ================================ TEMPLAT LAPORAN ================================

function buatTemplat_(jenis, folder) {
  var judul = { CEK: 'LAPORAN CEK CEPAT', UJI: 'LAPORAN UJI TUNTAS', KAWAL: 'LAPORAN AKHIR PENDAMPINGAN' }[jenis];
  var doc = DocumentApp.create('Templat - ' + judul);
  DriveApp.getFileById(doc.getId()).moveTo(folder);
  var b = doc.getBody();
  b.setMarginTop(48).setMarginBottom(48).setMarginLeft(56).setMarginRight(56);
  var gelap = '#0C0B22', merah = '#E8452C';

  var p = b.getParagraphs()[0];
  p.setText(NAMA_USAHA.toUpperCase()); p.setBold(true).setFontSize(18).setForegroundColor(gelap);
  b.appendParagraph('Pendamping Pembeli Tanah · Humbang Hasundutan · WA {{WA_USAHA}}').setFontSize(9).setForegroundColor('#666666').setBold(false);
  b.appendHorizontalRule();
  b.appendParagraph(judul).setHeading(DocumentApp.ParagraphHeading.HEADING1).setForegroundColor(merah);

  tabel_(b, [['Nomor kasus', '{{NOMOR}}'], ['Klien', '{{NAMA_KLIEN}}'], ['Letak tanah', 'Desa {{DESA}}, Kec. {{KECAMATAN}}'],
    ['Luas (perkiraan)', '{{LUAS}} m²'], ['Harga ditawarkan', '{{HARGA}}'], ['Penjual', '{{PENJUAL}}'],
    ['Surat menurut penjual', '{{SURAT}}'], ['Tanggal survei', '{{TGL_SURVEI}}'], ['Hadir saat survei', '{{HADIR}}']]);

  b.appendParagraph(jenis === 'KAWAL' ? 'Hasil uji tuntas' : 'Kesimpulan').setHeading(DocumentApp.ParagraphHeading.HEADING2);
  b.appendParagraph('{{KESIMPULAN}}').setBold(true).setFontSize(16).setForegroundColor(merah);
  b.appendParagraph('{{ALASAN}}').setBold(false).setFontSize(11).setForegroundColor('#000000');

  if (jenis === 'KAWAL') {
    b.appendParagraph('Tahapan pendampingan').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    tabel_(b, [['Tanda tangan akta jual beli di PPAT', '{{TGL_AJB}}'], ['Pembayaran pajak (BPHTB dan PPh)', '{{TGL_PAJAK}}'],
      ['Pendaftaran balik nama', '{{TGL_BALIK_NAMA}}']]);
    b.appendParagraph('Serah terima').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    b.appendParagraph('Seluruh dokumen asli yang diterima selama pendampingan diserahkan kepada klien. Daftar dokumen: (isi oleh pemeriksa sebelum PDF dibuat ulang).');
    b.appendParagraph('Catatan pemeriksa').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    b.appendParagraph('{{CATATAN}}');
  } else {
    b.appendParagraph('1. Cek tanah di lokasi').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    tabel_(b, [['Patok batas', '{{PATOK}}'], ['Batas dibanding keterangan penjual', '{{BATAS}}'],
      ['Pengakuan tetangga batas', '{{TETANGGA}}'], ['Penguasaan tanah sekarang', '{{PENGUASAAN}}']]);
    b.appendParagraph('{{PATOK_DETAIL}}').setFontSize(9);
    b.appendParagraph('2. Kelengkapan surat dan PBB').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    tabel_(b, [['Surat tanah', '{{KONDISI_SURAT}}'], ['PBB', '{{PBB}}']]);
    if (jenis === 'UJI') {
      b.appendParagraph('3. Riwayat dan status tanah').setHeading(DocumentApp.ParagraphHeading.HEADING2);
      tabel_(b, [['Riwayat tanah', '{{RIWAYAT}}'], ['Keterangan kepala desa', '{{KET_DESA}}'], ['Kawasan hutan', '{{HUTAN}}'],
        ['Tanah adat atau marga', '{{ADAT}}'], ['Ahli waris dan suami/istri penjual', '{{WARIS}}']]);
    }
    b.appendParagraph('Pertimbangan hukum sederhana').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    b.appendParagraph('{{PERTIMBANGAN}}');
    if (jenis === 'UJI') {
      b.appendParagraph('Syarat sebelum membeli').setHeading(DocumentApp.ParagraphHeading.HEADING2);
      b.appendParagraph('{{SYARAT}}');
    }
    b.appendParagraph('Saran langkah berikutnya').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    b.appendParagraph('{{SARAN}}');
    b.appendParagraph('Catatan pemeriksa').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    b.appendParagraph('{{CATATAN}}');
    b.appendParagraph('Foto lapangan').setHeading(DocumentApp.ParagraphHeading.HEADING2);
    b.appendParagraph('{{FOTO}}');
  }

  b.appendHorizontalRule();
  b.appendParagraph('Pemeriksa: {{PEMERIKSA}}        Tanggal laporan: {{TGL_LAPORAN}}').setFontSize(10);
  b.appendParagraph('Laporan ini disusun dari dokumen yang ditunjukkan dan keadaan lapangan pada tanggal survei. ' +
    'Laporan ini bukan produk resmi instansi pemerintah dan tidak menggantikan pemeriksaan oleh PPAT atau Kantor Pertanahan.')
    .setFontSize(8).setItalic(true).setForegroundColor('#666666');
  doc.saveAndClose();
  return doc.getId();
}

function tabel_(b, baris) {
  var t = b.appendTable(baris);
  t.setBorderColor('#CCCCCC');
  for (var i = 0; i < t.getNumRows(); i++) {
    t.getCell(i, 0).setWidth(170).setBackgroundColor('#F1EFEA').editAsText().setBold(true).setFontSize(10);
    t.getCell(i, 1).editAsText().setBold(false).setFontSize(10);
  }
  return t;
}

// ================================ PEMBANTU ================================

/** Fungsi perawatan hanya boleh dijalankan pemilik dari editor, bukan lewat aplikasi web. */
function hanyaDariEditor_() {
  var aktif = '', efektif = '';
  try { aktif = Session.getActiveUser().getEmail(); efektif = Session.getEffectiveUser().getEmail(); } catch (e) {}
  if (!aktif || aktif !== efektif) throw new Error('Jalankan fungsi ini dari editor Apps Script dengan akun pemilik.');
}


function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function sheetKasus_() { return SpreadsheetApp.openById(prop_('ID_SHEET')).getSheetByName('Kasus'); }
function kalender_() { return CalendarApp.getCalendarById(prop_('ID_KALENDER')); }

function kolom_(sh) {
  var h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0], m = {};
  h.forEach(function (x, i) { m[x] = i; });
  return m;
}

function pengaturan_() {
  var v = SpreadsheetApp.openById(prop_('ID_SHEET')).getSheetByName('Pengaturan').getRange('A2:B30').getValues(), m = {};
  v.forEach(function (r) { if (r[0]) m[r[0]] = r[1]; });
  return m;
}

function tambahBaris_(data) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var baris = new Array(Object.keys(c).length).fill('');
  Object.keys(data).forEach(function (k) { if (c[k] !== undefined) baris[c[k]] = data[k]; });
  sh.appendRow(baris);
  return sh.getLastRow();
}

function cariBaris_(nomor) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var v = sh.getRange(1, c['Nomor kasus'] + 1, sh.getLastRow(), 1).getValues();
  for (var i = 1; i < v.length; i++) if (v[i][0] === nomor) return i + 1;
  return 0;
}

function catat_(baris, teks) {
  var sh = sheetKasus_(), c = kolom_(sh);
  var sel = sh.getRange(baris, c['Catatan sistem'] + 1);
  var lama = String(sel.getValue() || '');
  sel.setValue((lama ? lama + '\n' : '') + teks);
}

function jawabanKeObjek_(resp) {
  var o = {};
  resp.getItemResponses().forEach(function (ir) { o[ir.getItem().getTitle()] = ir.getResponse(); });
  return o;
}

/** Ambil jawaban berdasarkan awal judul pertanyaan (tahan terhadap perubahan kecil judul). */
function ambil_(o, awalan) {
  var k = Object.keys(o).filter(function (x) { return x.indexOf(awalan) === 0; })[0];
  return k ? o[k] : '';
}

/** Isian survei terakhir untuk satu kasus, dari Form Hasil Survei atau dari Aplikasi Survei (yang paling baru). */
function surveiTerakhir_(nomor) {
  var dariForm = null, waktuForm = 0;
  var rs = FormApp.openById(prop_('ID_FORM_SURVEI')).getResponses();
  for (var i = rs.length - 1; i >= 0; i--) {
    var o = jawabanKeObjek_(rs[i]);
    if (String(o['Nomor kasus'] || '').split(' ')[0] === nomor) {
      dariForm = o; waktuForm = rs[i].getTimestamp ? rs[i].getTimestamp().getTime() : 0; break;
    }
  }
  var dariApp = null, waktuApp = 0;
  var tab = SpreadsheetApp.openById(prop_('ID_SHEET')).getSheetByName('Survei Aplikasi');
  if (tab && tab.getLastRow() > 1) {
    var v = tab.getRange(2, 1, tab.getLastRow() - 1, 3).getValues();
    for (var j = v.length - 1; j >= 0; j--) {
      if (v[j][1] === nomor) {
        try { dariApp = JSON.parse(v[j][2]); waktuApp = new Date(v[j][0]).getTime(); } catch (e) {}
        break;
      }
    }
  }
  if (dariApp && (!dariForm || waktuApp >= waktuForm)) return dariApp;
  return dariForm;
}

function tglTahap_(catatan, tahap) {
  var m = String(catatan).match(new RegExp(tahap + ' selesai ([0-9]{4}-[0-9]{2}-[0-9]{2})', 'g'));
  return m ? formatTanggalForm_(m[m.length - 1].slice(-10)) : '-';
}

function daftar_(arr) {
  arr = [].concat(arr || []).filter(String);
  return arr.length ? arr.map(function (x) { return '• ' + x; }).join('\n') : '';
}

function waUrl_(nomor, pesan) {
  var n = String(nomor).replace(/[^0-9]/g, '').replace(/^0/, '62');
  return 'https://wa.me/' + n + (pesan ? '?text=' + encodeURIComponent(pesan) : '');
}
function linkWa_(nomor, pesan, label) {
  return '=HYPERLINK("' + waUrl_(nomor, pesan).replace(/"/g, '%22') + '","' + label + '")';
}

function idDariUrl_(url) {
  var m = String(url).match(/[-\w]{25,}/);
  if (!m) throw new Error('Tidak bisa membaca ID dari tautan: ' + url);
  return m[0];
}

var HARI_ID = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
var BULAN_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
/** Tanggal berbahasa Indonesia, misalnya "18 Desember 2026". */
function tanggalId_(d) {
  return Number(Utilities.formatDate(d, TZ, 'dd')) + ' ' + BULAN_ID[Number(Utilities.formatDate(d, TZ, 'MM')) - 1] + ' ' + Utilities.formatDate(d, TZ, 'yyyy');
}
/** Misalnya "Jumat, 18 Desember 2026 09.00". */
function formatTgl_(d) {
  return HARI_ID[Number(Utilities.formatDate(d, TZ, 'u')) - 1] + ', ' + tanggalId_(d) + ' ' + Utilities.formatDate(d, TZ, 'HH.mm');
}
function formatTanggalForm_(s) { var p = String(s).split('-'); return p.length === 3 ? Number(p[2]) + ' ' + BULAN_ID[Number(p[1]) - 1] + ' ' + p[0] : s; }

// ================================ PINDAH AKUN ================================

/** Matikan semua otomatisasi di akun ini (dipakai saat sistem pindah ke akun usaha). Data tetap tersimpan. */
function hentikanSistem() {
  hanyaDariEditor_();
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  Logger.log('Semua pemicu dimatikan. Sheet, folder, dan kalender tetap ada.');
}

/** Di akun baru: lanjutkan nomor kasus. Contoh: ubah angka di bawah, lalu jalankan. */
function lanjutkanNomorKasus() {
  hanyaDariEditor_();
  var TAHUN = '2026', NOMOR_TERAKHIR = 0; // isi nomor kasus terakhir di sistem lama, misalnya 14 untuk KT-2026-014
  PropertiesService.getScriptProperties().setProperty('NO_' + TAHUN, String(NOMOR_TERAKHIR));
  Logger.log('Kasus berikutnya: KT-' + TAHUN + '-' + ('00' + (NOMOR_TERAKHIR + 1)).slice(-3));
}
