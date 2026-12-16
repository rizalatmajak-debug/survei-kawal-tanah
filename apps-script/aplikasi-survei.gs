/**
 * APLIKASI SURVEI LAPANGAN – KAWAL TANAH
 *
 * Aplikasi HP untuk mitra di lapangan. Gratis: berjalan sebagai Web App Apps Script
 * di proyek yang SAMA dengan orkestrator-kawal-tanah.gs (memakai Sheet, Drive, Calendar,
 * dan templat laporan yang sama).
 *
 * Isi proyek Apps Script:
 *   - orkestrator-kawal-tanah.gs   (sudah ada)
 *   - aplikasi-survei.gs           (file ini)
 *   - Aplikasi.html                (tampilan aplikasi)
 *
 * CARA PASANG: lihat panduan-aplikasi-survei.md. Ringkasnya:
 *   1. Jalankan fungsi "pasangAplikasi" sekali. PIN aplikasi muncul di Log eksekusi.
 *   2. Terapkan > Penerapan baru > Aplikasi web. Jalankan sebagai: Saya. Akses: Siapa saja.
 *   3. Buka URL aplikasi web di HP, masukkan PIN, lalu "Tambahkan ke layar utama".
 */

var NAMA_APLIKASI = 'Survei Kawal Tanah';
var TAB_SURVEI_APP = 'Survei Aplikasi';
var LABEL_PIN = 'PIN aplikasi survei';
var SUB_DOKUMEN = 'Dokumen klien';   // foto dokumen: disimpan, TIDAK masuk laporan
var SUB_KAWAL = 'Bukti Kawal';        // foto bukti tahap Kawal: disimpan, TIDAK masuk laporan

// ================================ PEMASANGAN ================================

function pasangAplikasi() {
  hanyaDariEditor_();
  if (!prop_('ID_SHEET')) throw new Error('Pasang orkestrator dulu (fungsi "pasang"), baru jalankan pasangAplikasi.');
  var ss = SpreadsheetApp.openById(prop_('ID_SHEET'));

  // 1. PIN di tab Pengaturan
  var peng = ss.getSheetByName('Pengaturan');
  var v = peng.getRange('A2:B30').getValues();
  var adaPin = v.some(function (r) { return r[0] === LABEL_PIN && String(r[1]).trim(); });
  var pin = '';
  if (!adaPin) {
    pin = String(Math.floor(100000 + Math.random() * 900000));
    var kosong = 2; while (peng.getRange(kosong, 1).getValue()) kosong++;
    peng.getRange(kosong, 1, 1, 2).setValues([[LABEL_PIN, "'" + pin]]);
  }

  // 2. Tab arsip isian dari aplikasi
  if (!ss.getSheetByName(TAB_SURVEI_APP)) {
    var tab = ss.insertSheet(TAB_SURVEI_APP);
    tab.getRange(1, 1, 1, 5).setValues([['Waktu', 'Nomor kasus', 'Isian (JSON)', 'ID kirim', 'Hasil']]).setFontWeight('bold');
    tab.setFrozenRows(1);
  }

  // 3. Templat lama: tambahkan tempat rincian patok (titik GPS) bila belum ada
  ['CEK', 'UJI'].forEach(function (j) {
    var id = prop_('ID_TEMPLAT_' + j); if (!id) return;
    var doc = DocumentApp.openById(id), body = doc.getBody();
    if (body.findText('\\{\\{PATOK_DETAIL\\}\\}')) return;
    var t = body.findText('\\{\\{PENGUASAAN\\}\\}'); if (!t) return;
    var el = t.getElement();
    while (el && el.getType() !== DocumentApp.ElementType.TABLE) el = el.getParent();
    if (!el) return;
    body.insertParagraph(body.getChildIndex(el) + 1, '{{PATOK_DETAIL}}').setFontSize(9);
    doc.saveAndClose();
  });

  Logger.log('APLIKASI SURVEI SIAP.');
  Logger.log(adaPin ? 'PIN aplikasi: lihat baris "' + LABEL_PIN + '" di tab Pengaturan.' : 'PIN aplikasi: ' + pin + ' (bisa diganti di tab Pengaturan, baris "' + LABEL_PIN + '")');
  Logger.log('Langkah berikut: Terapkan > Penerapan baru > Aplikasi web. Jalankan sebagai: Saya. Siapa yang memiliki akses: Siapa saja.');
}

// ================================ HALAMAN ================================

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Aplikasi')
    .setTitle(NAMA_APLIKASI)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .addMetaTag('mobile-web-app-capable', 'yes');
}

/**
 * Pintu API untuk versi aplikasi yang dibuka dari GitHub Pages.
 * HP mengirim POST berisi {"fn": "apiDaftarKasus", "args": [pin, ...]} sebagai teks biasa.
 * Hanya fungsi di daftar ini yang boleh dipanggil.
 */
function apiTerbuka_() {
  return { apiMasuk: apiMasuk, apiDaftarKasus: apiDaftarKasus, apiDetailKasus: apiDetailKasus, apiUnggahFoto: apiUnggahFoto,
    apiHapusFoto: apiHapusFoto, apiKirimSurvei: apiKirimSurvei, apiSetujui: apiSetujui, apiTerkirim: apiTerkirim,
    apiTahapKawal: apiTahapKawal, apiAmbilPdf: apiAmbilPdf };
}

function doPost(e) {
  var keluar;
  try {
    var m = JSON.parse(e.postData.contents);
    var daftar = apiTerbuka_();
    if (!Object.prototype.hasOwnProperty.call(daftar, m.fn)) throw new Error('Fungsi tidak dikenal.');
    keluar = { ok: daftar[m.fn].apply(null, m.args || []) };
  } catch (err) {
    keluar = { err: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(keluar)).setMimeType(ContentService.MimeType.JSON);
}

// ================================ API (dipanggil dari HP) ================================

function cekPin_(pin) {
  var cache = CacheService.getScriptCache();
  var gagal = Number(cache.get('PIN_GAGAL') || 0);
  if (gagal >= 8) throw new Error('Terlalu banyak PIN salah. Coba lagi 15 menit lagi.');
  var benar = String(pengaturan_()[LABEL_PIN] || '').replace(/^'/, '').trim();
  if (!benar) throw new Error('PIN belum dipasang. Jalankan fungsi pasangAplikasi di editor.');
  if (String(pin || '').trim() !== benar) {
    cache.put('PIN_GAGAL', String(gagal + 1), 900);
    throw new Error('PIN salah.');
  }
}

function apiMasuk(pin) {
  cekPin_(pin);
  return { namaUsaha: NAMA_USAHA, pilihan: PILIHAN, pertimbangan: PERTIMBANGAN, tahapKawal: TAHAP_KAWAL, status: STATUS };
}

function apiDaftarKasus(pin) {
  cekPin_(pin);
  var sh = sheetKasus_(), c = kolom_(sh), v = sh.getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) {
    var r = v[i];
    if (!r[c['Nomor kasus']] || r[c['Status']] === STATUS.SELESAI) continue;
    out.push({
      nomor: teks_(r[c['Nomor kasus']]), nama: teks_(r[c['Nama klien']]), desa: teks_(r[c['Desa']]),
      kecamatan: teks_(r[c['Kecamatan']]), paket: teks_(r[c['Paket']]), status: teks_(r[c['Status']]),
      jadwal: teks_(r[c['Jadwal survei']]), mendesak: /^MENDESAK/.test(String(r[c['Ringkasan']]))
    });
  }
  return out;
}

function apiDetailKasus(pin, nomor) {
  cekPin_(pin);
  return detailKasus_(nomor);
}

function detailKasus_(nomor) {
  var baris = cariBaris_(nomor);
  if (!baris) throw new Error('Kasus ' + nomor + ' tidak ditemukan di Sheet.');
  var sh = sheetKasus_(), c = kolom_(sh);
  var r = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];
  var d = {};
  ['Nomor kasus', 'Nama klien', 'Domisili', 'Bisa ke lokasi', 'Kecamatan', 'Desa', 'Tautan Maps', 'Luas (m2)', 'Harga (Rp)',
    'Penjual', 'Surat tanah', 'Paket', 'Rencana transaksi', 'Sudah bayar DP', 'Kekhawatiran', 'Ringkasan', 'Dokumen kurang',
    'Status', 'Jadwal survei', 'Laporan PDF', 'Laporan Docs', 'Jenis laporan', 'Catatan sistem', 'Folder kasus'].forEach(function (k) {
    d[k] = teks_(r[c[k]]);
  });
  d['WA klien'] = teks_(r[c['WA klien']]).replace(/^'/, '');
  d.waChat = waUrl_(d['WA klien'], '');
  d.disetujui = r[c['Disetujui']] === true;
  var fWa = String(sh.getRange(baris, c['Kirim WA'] + 1).getFormula() || '').match(/HYPERLINK\("([^"]+)"/);
  d.kirimWa = fWa ? fWa[1] : '';
  d.tahap = {};
  TAHAP_KAWAL.forEach(function (t) { d.tahap[t] = r[c[t]] === true; });

  // Foto yang sudah ada di Drive
  d.foto = []; d.jumlahDokumen = 0; d.jumlahBuktiKawal = 0;
  try {
    var folder = DriveApp.getFolderById(idDariUrl_(r[c['Folder kasus']]));
    var it = folder.getFiles();
    while (it.hasNext()) { var f = it.next(); if (/^image\//.test(f.getMimeType())) d.foto.push({ id: f.getId(), nama: f.getName() }); }
    d.foto.sort(function (a, b) { return a.nama.localeCompare(b.nama, 'id', { numeric: true }); });
    d.jumlahDokumen = hitungBerkas_(folder, SUB_DOKUMEN);
    d.jumlahBuktiKawal = hitungBerkas_(folder, SUB_KAWAL);
  } catch (e) { d.fotoGalat = String(e.message || e); }

  // Isian survei terakhir (untuk melanjutkan atau memperbaiki)
  try { d.surveiLama = surveiTerakhir_(nomor); } catch (e) { d.surveiLama = null; }
  if (d.surveiLama) d.surveiLama = JSON.parse(JSON.stringify(d.surveiLama, function (k, x) { return x instanceof Date ? teks_(x) : x; }));
  return d;
}

function hitungBerkas_(folder, nama) {
  var it = folder.getFoldersByName(nama), n = 0;
  if (!it.hasNext()) return 0;
  var f = it.next().getFiles(); while (f.hasNext()) { f.next(); n++; }
  return n;
}

/**
 * Unggah satu foto (sudah dikecilkan di HP).
 * f = { uid, label, jenis: 'lapangan' | 'dokumen' | 'kawal', b64, mime }
 * Foto lapangan diberi nama berurutan F1, F2, ... di folder kasus (masuk laporan, maksimal 8).
 * Aman diulang: foto dengan uid yang sama tidak disimpan dua kali.
 */
function apiUnggahFoto(pin, nomor, f) {
  cekPin_(pin);
  if (!f || !f.uid || !f.b64) throw new Error('Data foto kosong.');
  var kunci = LockService.getScriptLock(); kunci.waitLock(30000);
  try {
    var folder = folderKasus_(nomor);
    var tujuan = f.jenis === 'dokumen' ? subfolder_(folder, SUB_DOKUMEN) : f.jenis === 'kawal' ? subfolder_(folder, SUB_KAWAL) : folder;
    var ada = cariUid_(tujuan, f.uid);
    if (ada) return { id: ada.getId(), nama: ada.getName() };
    var label = String(f.label || 'foto').replace(/[\\/:*?"<>|]/g, ' ').slice(0, 60).trim();
    var nama;
    if (tujuan === folder) {
      var maks = 0, it = folder.getFiles();
      while (it.hasNext()) { var m = it.next().getName().match(/^F(\d+)\b/); if (m) maks = Math.max(maks, Number(m[1])); }
      nama = 'F' + (maks + 1) + ' ' + label + '.jpg';
    } else {
      nama = label + ' ' + Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH.mm.ss') + '.jpg';
    }
    var blob = Utilities.newBlob(Utilities.base64Decode(f.b64), f.mime || 'image/jpeg', nama);
    var berkas = tujuan.createFile(blob);
    berkas.setDescription('uid:' + f.uid);
    return { id: berkas.getId(), nama: berkas.getName() };
  } finally { kunci.releaseLock(); }
}

function apiHapusFoto(pin, nomor, id) {
  cekPin_(pin);
  var folder = folderKasus_(nomor);
  var f = DriveApp.getFileById(id);
  var p = f.getParents().next();
  var bolehkah = p.getId() === folder.getId() || (p.getParents().hasNext() && p.getParents().next().getId() === folder.getId());
  if (!bolehkah) throw new Error('Foto ini bukan milik kasus ' + nomor + '.');
  f.setTrashed(true);
  return true;
}

/**
 * Kirim hasil survei. s memakai judul pertanyaan yang sama dengan Form Hasil Survei,
 * ditambah 'Titik patok' (daftar sudut + GPS) dan 'Urutan foto' (ID foto lapangan, urut).
 */
function apiKirimSurvei(pin, nomor, s, uid) {
  cekPin_(pin);
  var kunci = LockService.getScriptLock(); kunci.waitLock(30000);
  try {
    var ss = SpreadsheetApp.openById(prop_('ID_SHEET'));
    var tab = ss.getSheetByName(TAB_SURVEI_APP);
    if (!tab) throw new Error('Tab "' + TAB_SURVEI_APP + '" belum ada. Jalankan pasangAplikasi di editor.');
    // Sudah pernah terkirim (sinyal putus sesudah server menerima)? Kembalikan hasil yang sama.
    if (uid && tab.getLastRow() > 1) {
      var lama = tab.getRange(2, 4, tab.getLastRow() - 1, 2).getValues();
      for (var i = 0; i < lama.length; i++) if (lama[i][0] === uid && lama[i][1]) {
        var h0 = JSON.parse(lama[i][1]); h0.detail = detailKasus_(nomor); return h0;
      }
    }
    var baris = cariBaris_(nomor);
    if (!baris) throw new Error('Kasus ' + nomor + ' tidak ditemukan.');
    var sh = sheetKasus_(), c = kolom_(sh);
    var r = sh.getRange(baris, 1, 1, sh.getLastColumn()).getValues()[0];

    s = s || {};
    s['Nomor kasus'] = nomor;
    var titik = s['Titik patok'] || [];
    if (titik.length) {
      s['Patok batas'] = kesimpulanPatok_(titik);
      s.PATOK_DETAIL = rincianPatok_(titik, r[c['Luas (m2)']]);
    }
    var kurang = isianKurang_(s);
    if (kurang.length) throw new Error('Belum diisi: ' + kurang.join(', '));

    if (s['Urutan foto'] && s['Urutan foto'].length) urutkanFoto_(folderKasus_(nomor), s['Urutan foto']);

    var simpan = {}; Object.keys(s).forEach(function (k) { if (k !== 'Urutan foto') simpan[k] = s[k]; });
    tab.appendRow([new Date(), nomor, JSON.stringify(simpan), uid || '', '']);
    var barisTab = tab.getLastRow();

    var hasil;
    try { hasil = prosesHasilSurvei_(baris, simpan); }
    catch (err) { tab.deleteRow(barisTab); throw err; }  // gagal: isian tetap di HP, boleh kirim ulang
    tab.getRange(barisTab, 5).setValue(JSON.stringify(hasil));
    hasil.detail = detailKasus_(nomor);
    return hasil;
  } finally { kunci.releaseLock(); }
}

function apiSetujui(pin, nomor) {
  cekPin_(pin);
  var kunci = LockService.getScriptLock(); kunci.waitLock(30000);
  try {
    var baris = cariBaris_(nomor); if (!baris) throw new Error('Kasus tidak ditemukan.');
    var h = setujuiLaporan_(baris);
    if (!h.ok) throw new Error(h.pesan);
    h.detail = detailKasus_(nomor);
    return h;
  } finally { kunci.releaseLock(); }
}

function apiTerkirim(pin, nomor) {
  cekPin_(pin);
  var kunci = LockService.getScriptLock(); kunci.waitLock(30000);
  try {
    var baris = cariBaris_(nomor); if (!baris) throw new Error('Kasus tidak ditemukan.');
    var h = tandaiTerkirim_(baris);
    if (!h.ok) throw new Error(h.pesan);
    h.detail = detailKasus_(nomor);
    return h;
  } finally { kunci.releaseLock(); }
}

function apiTahapKawal(pin, nomor, tahap, tanggal) {
  cekPin_(pin);
  if (TAHAP_KAWAL.indexOf(tahap) < 0) throw new Error('Tahap tidak dikenal: ' + tahap);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(tanggal))) throw new Error('Tanggal tidak valid.');
  var kunci = LockService.getScriptLock(); kunci.waitLock(30000);
  try {
    var baris = cariBaris_(nomor); if (!baris) throw new Error('Kasus tidak ditemukan.');
    var sh = sheetKasus_(), c = kolom_(sh);
    if (sh.getRange(baris, c['Status'] + 1).getValue() !== STATUS.KAWAL) throw new Error('Kasus ini belum masuk tahap Kawal.');
    var h = selesaikanTahapKawal_(baris, tahap, tanggal);
    h.detail = detailKasus_(nomor);
    return h;
  } finally { kunci.releaseLock(); }
}

/** PDF laporan untuk dibagikan langsung dari HP ke WhatsApp. */
function apiAmbilPdf(pin, nomor) {
  cekPin_(pin);
  var baris = cariBaris_(nomor); if (!baris) throw new Error('Kasus tidak ditemukan.');
  var sh = sheetKasus_(), c = kolom_(sh);
  var url = sh.getRange(baris, c['Laporan PDF'] + 1).getValue();
  if (!url) throw new Error('Belum ada laporan PDF.');
  var f = DriveApp.getFileById(idDariUrl_(url));
  return { nama: f.getName(), b64: Utilities.base64Encode(f.getBlob().getBytes()) };
}

// ================================ PEMBANTU APLIKASI ================================

function teks_(x) {
  if (x instanceof Date) return Utilities.formatDate(x, TZ, "yyyy-MM-dd'T'HH:mm:ss") + '+07:00';
  return x === null || x === undefined ? '' : String(x);
}

function folderKasus_(nomor) {
  var baris = cariBaris_(nomor); if (!baris) throw new Error('Kasus ' + nomor + ' tidak ditemukan.');
  var sh = sheetKasus_(), c = kolom_(sh);
  return DriveApp.getFolderById(idDariUrl_(sh.getRange(baris, c['Folder kasus'] + 1).getValue()));
}

function subfolder_(folder, nama) {
  var it = folder.getFoldersByName(nama);
  return it.hasNext() ? it.next() : folder.createFolder(nama);
}

function cariUid_(folder, uid) {
  var it = folder.getFiles();
  while (it.hasNext()) { var f = it.next(); if (f.getDescription() === 'uid:' + uid) return f; }
  return null;
}

/** Ganti nama foto lapangan menjadi F1, F2, ... sesuai urutan dari aplikasi (patok dulu). Foto lain menyusul. */
function urutkanFoto_(folder, urutan) {
  var semua = [], it = folder.getFiles();
  while (it.hasNext()) { var f = it.next(); if (/^image\//.test(f.getMimeType())) semua.push(f); }
  var pos = function (f) { var i = urutan.indexOf(f.getId()); return i < 0 ? 1e6 : i; };
  semua.sort(function (a, b) { return pos(a) - pos(b) || a.getName().localeCompare(b.getName(), 'id', { numeric: true }); });
  semua.forEach(function (f, i) {
    var label = f.getName().replace(/^F\d+\s*/, '');
    var baru = 'F' + (i + 1) + ' ' + label;
    if (f.getName() !== baru) f.setName(baru);
  });
}

function kesimpulanPatok_(titik) {
  var ada = titik.filter(function (t) { return t.status === 'Ada'; }).length;
  if (ada === 0) return 'Tidak ada patok';
  if (ada === titik.length) return 'Ada di semua sudut';
  return 'Ada sebagian';
}

/** Luas dari titik GPS (rumus shoelace pada proyeksi datar sederhana), dalam m2. */
function luasGps_(titik) {
  var p = titik.filter(function (t) { return typeof t.lat === 'number' && typeof t.lng === 'number'; });
  if (p.length < 3) return 0;
  var lat0 = p.reduce(function (a, t) { return a + t.lat; }, 0) / p.length * Math.PI / 180;
  var xy = p.map(function (t) { return [t.lng * 111320 * Math.cos(lat0), t.lat * 110574]; });
  var s = 0;
  for (var i = 0; i < xy.length; i++) { var j = (i + 1) % xy.length; s += xy[i][0] * xy[j][1] - xy[j][0] * xy[i][1]; }
  return Math.abs(s) / 2;
}

function rincianPatok_(titik, luasKlaim) {
  var baris = ['Rincian patok per sudut (titik GPS dari HP, ketelitian beberapa meter):'];
  titik.forEach(function (t) {
    var g = typeof t.lat === 'number' ? ' · ' + t.lat.toFixed(6) + ', ' + t.lng.toFixed(6) + (t.akurasi ? ' (±' + Math.round(t.akurasi) + ' m)' : '') : ' · tanpa GPS';
    baris.push('• ' + t.sudut + ': ' + String(t.status || '-').toLowerCase() + g + (t.catatan ? ' · ' + t.catatan : ''));
  });
  var luas = luasGps_(titik);
  if (luas) {
    var klaim = Number(String(luasKlaim || '').replace(/[^0-9,]/g, '').replace(',', '.'));
    baris.push('Perkiraan luas dari titik GPS: sekitar ' + angka_(luas) + ' m²' +
      (klaim ? ' (menurut penjual ' + angka_(klaim) + ' m²)' : '') + '. Ini perkiraan kasar, bukan hasil ukur resmi.');
  }
  return baris.join('\n');
}

/** 12345.6 -> "12.346" (tanpa bergantung pada Intl di server). */
function angka_(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

function isianKurang_(s) {
  var wajib = ['Tanggal survei', 'Patok batas', 'Batas dibanding keterangan penjual', 'Pengakuan tetangga batas',
    'Penguasaan tanah sekarang', 'Kondisi surat tanah', 'PBB', 'Paket kasus ini'];
  if (s['Paket kasus ini'] === 'Cek Cepat') wajib = wajib.concat(['Kesimpulan Cek Cepat', 'Alasan kesimpulan (Cek Cepat)']);
  else wajib = wajib.concat(['Riwayat tanah', 'Keterangan kepala desa', 'Kawasan hutan', 'Tanah adat atau marga',
    'Ahli waris dan suami/istri penjual', 'Perkara di pengadilan', 'Kesimpulan Uji Tuntas', 'Alasan kesimpulan (Uji Tuntas)']);
  if (s['Kesimpulan Uji Tuntas'] === 'Aman dengan syarat' && s['Paket kasus ini'] !== 'Cek Cepat') wajib.push('Syarat sebelum membeli');
  var kurang = wajib.filter(function (k) { return !String(s[k] || '').trim(); });
  if (PILIHAN['Paket kasus ini'].indexOf(s['Paket kasus ini']) < 0 && kurang.indexOf('Paket kasus ini') < 0) kurang.push('Paket kasus ini');
  return kurang;
}
