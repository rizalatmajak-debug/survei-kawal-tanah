/**
 * LAPORAN PDF – KAWAL TANAH
 *
 * Laporan disusun sebagai Google Docs berwarna lalu diekspor ke PDF, supaya tampilannya sama
 * dengan contoh laporan yang disepakati: kop ungu gelap berlogo K, nomor laporan, ringkasan,
 * kotak kesimpulan berwarna per paket, badge status, batasan tanggung jawab, tanda tangan.
 * Semua kalimat pertimbangan berasal dari pilihan baku (tanpa AI).
 */

var LOGO_K_PNG = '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';

// Warna aksen per paket, sama dengan contoh laporan
var AKSEN = { CEK: '#9EE6FF', UJI: '#8CF7A0', KAWAL: '#FFC9AE' };
var KODE_LAP = { CEK: 'CC', UJI: 'UT', KAWAL: 'KB' };
var GELAP = '#0B0A1F';

/** Pertimbangan baku: teks pilihan -> [temuan singkat, pertimbangan untuk klien, dasar hukum, tingkat risiko]. */
var RISIKO_BAKU = {
  'PBB atas nama penjual dan lunas': ['PBB lunas atas nama penjual', 'Bukti lunas PBB lazim diminta saat pembayaran pajak transaksi dan pembuatan akta. Syarat ini sudah terpenuhi.', 'UU 1/2022 (PBB-P2, BPHTB)', 'Aman'],
  'PBB masih atas nama orang lain, perlu dijelaskan hubungannya dengan penjual': ['PBB atas nama orang lain', 'Nama di SPPT berbeda dengan penjual. Hubungan penjual dengan nama itu (misalnya pewaris atau pembeli sebelumnya) perlu dibuktikan dengan dokumen.', 'UU 1/2022 (PBB-P2)', 'Sedang'],
  'Ada tunggakan PBB, sebaiknya dilunasi penjual sebelum transaksi': ['Tunggakan PBB', 'Bukti lunas PBB lazim diminta saat pembayaran pajak transaksi dan pembuatan akta jual beli. Tunggakan sebaiknya dilunasi penjual lebih dulu.', 'UU 1/2022 (PBB-P2, BPHTB)', 'Rendah'],
  'Surat masih atas nama orang tua penjual, perlu surat keterangan waris dan persetujuan semua ahli waris': ['Surat atas nama orang tua penjual', 'Tanah warisan yang belum dibagi menjadi milik bersama para ahli waris. Penjualan memerlukan surat keterangan waris dan persetujuan seluruh ahli waris.', 'PP 24/1997 Pasal 42; KUH Perdata Pasal 833', 'Tinggi'],
  'Penjual sudah menikah, perlu persetujuan suami atau istri penjual': ['Persetujuan suami/istri penjual', 'Bila tanah diperoleh selama perkawinan, tanah itu harta bersama dan penjualannya memerlukan persetujuan kedua pihak. Tanpa itu, jual beli dapat digugat di kemudian hari.', 'UU 1/1974 Pasal 35–36', 'Tinggi'],
  'Batas di lapangan berbeda dengan keterangan penjual, perlu pengukuran ulang': ['Batas berbeda dengan keterangan', 'Batas yang tidak jelas membuka peluang selisih luas dan perselisihan dengan tetangga. Pengukuran ulang dan pengakuan pemilik tanah yang berbatasan diperlukan.', 'PP 24/1997 Pasal 17–18', 'Sedang'],
  'Tanah dikuasai atau digarap pihak lain, perlu diselesaikan sebelum membayar': ['Tanah dikuasai pihak lain', 'Pembeli berisiko tidak dapat menguasai tanah setelah membayar. Penguasaan pihak lain harus diselesaikan dan dituangkan tertulis sebelum pembayaran.', 'UUPA Pasal 19; PP 24/1997 Pasal 24', 'Tinggi'],
  'Belum sertipikat, peralihan cukup kuat bila dibuat akta di PPAT dan diketahui kepala desa': ['Tanah belum bersertipikat', 'Peralihan tanah yang belum terdaftar tetap dapat dilakukan dengan akta PPAT dan keterangan kepala desa, lalu didaftarkan agar terbit sertipikat atas nama pembeli.', 'PP 24/1997 Pasal 24 dan 37', 'Sedang'],
  'Dokumen asli dipegang pihak lain (bank atau perantara), perlu dipastikan sebelum membayar': ['Dokumen asli dipegang pihak lain', 'Bila sertipikat dijaminkan atau dipegang perantara, peralihan tidak dapat diselesaikan sampai dokumen asli dilepaskan. Pastikan statusnya sebelum membayar.', 'UU 4/1996 (Hak Tanggungan)', 'Tinggi']
};
var NASIHAT_BAYAR = 'Jangan membayar uang muka sebelum syarat di atas dipenuhi';

/** Status singkat setiap jawaban: [label badge, kelas ok|warn|bad]. */
function statusJawaban_(judul, nilai) {
  var peta = {
    'Patok batas': { 'Ada di semua sudut': ['Lengkap', 'ok'], 'Ada sebagian': ['Sebagian', 'warn'], 'Tidak ada patok': ['Tidak ada', 'bad'] },
    'Batas dibanding keterangan penjual': { 'Sesuai': ['Sesuai', 'ok'], 'Ada selisih': ['Selisih', 'warn'], 'Tidak bisa dicocokkan': ['Belum cocok', 'warn'] },
    'Pengakuan tetangga batas': { 'Semua tetangga mengakui batas': ['Diakui', 'ok'], 'Sebagian mengakui': ['Sebagian', 'warn'], 'Ada yang keberatan': ['Keberatan', 'bad'], 'Tidak sempat ditanya': ['Belum ditanya', 'warn'] },
    'Penguasaan tanah sekarang': { 'Kosong atau dikuasai penjual': ['Penjual', 'ok'], 'Digarap atau ditempati pihak lain': ['Pihak lain', 'bad'], 'Ada bangunan pihak lain': ['Pihak lain', 'bad'] },
    'Kondisi surat tanah': { 'Sertipikat asli dilihat, nama dan data cocok dengan penjual': ['Cocok', 'ok'], 'Sertipikat ada, tetapi nama atau data tidak cocok': ['Tidak cocok', 'bad'],
      'Surat keterangan tanah dari desa, lengkap': ['Lengkap', 'ok'], 'Surat keterangan tanah ada, tetapi belum lengkap': ['Belum lengkap', 'warn'], 'Tidak ada surat yang bisa ditunjukkan': ['Tidak ada', 'bad'] },
    'PBB': { 'Atas nama penjual dan lunas': ['Lunas', 'ok'], 'Atas nama orang lain': ['Nama lain', 'warn'], 'Ada tunggakan': ['Menunggak', 'warn'], 'Tidak ada bukti PBB': ['Tanpa bukti', 'warn'] },
    'Keterangan kepala desa': { 'Tidak ada sengketa': ['Tidak ada sengketa', 'ok'], 'Ada catatan sengketa': ['Ada sengketa', 'bad'], 'Belum didapat': ['Belum didapat', 'warn'] },
    'Kawasan hutan': { 'Di luar kawasan hutan': ['Di luar kawasan', 'ok'], 'Berbatasan dengan kawasan hutan': ['Berbatasan', 'warn'], 'Di dalam kawasan hutan': ['Di dalam kawasan', 'bad'], 'Belum dicek': ['Belum dicek', 'warn'] },
    'Tanah adat atau marga': { 'Bukan tanah adat/marga': ['Tidak ada klaim', 'ok'], 'Tanah adat/marga, sudah ada persetujuan tetua': ['Ada persetujuan', 'ok'], 'Tanah adat/marga, belum ada persetujuan': ['Belum disetujui', 'bad'] },
    'Ahli waris dan suami/istri penjual': { 'Semua setuju dan bersedia tanda tangan': ['Setuju', 'ok'], 'Sebagian belum setuju': ['Belum semua', 'bad'], 'Tidak berlaku': ['Tidak berlaku', 'ok'] },
    'Perkara di pengadilan': { 'Tidak ditemukan perkara': ['Tidak ditemukan', 'ok'], 'Ada perkara terkait tanah ini': ['Ada perkara', 'bad'], 'Belum dicek': ['Belum dicek', 'warn'] }
  };
  var p = (peta[judul] || {})[nilai];
  return p || [nilai ? 'Lihat catatan' : 'Belum diisi', 'warn'];
}

/** Temuan utama yang tidak "ok", untuk ringkasan. */
function temuanUtama_(s, jenis) {
  var judul = ['Patok batas', 'Batas dibanding keterangan penjual', 'Pengakuan tetangga batas', 'Penguasaan tanah sekarang', 'Kondisi surat tanah', 'PBB'];
  if (jenis !== 'CEK') judul = judul.concat(['Keterangan kepala desa', 'Kawasan hutan', 'Tanah adat atau marga', 'Ahli waris dan suami/istri penjual', 'Perkara di pengadilan']);
  var nama = { 'Patok batas': 'Patok batas', 'Batas dibanding keterangan penjual': 'Batas dibanding keterangan penjual', 'Pengakuan tetangga batas': 'Pengakuan tetangga batas',
    'Penguasaan tanah sekarang': 'Penguasaan tanah', 'Kondisi surat tanah': 'Surat tanah', 'PBB': 'PBB', 'Keterangan kepala desa': 'Keterangan kepala desa',
    'Kawasan hutan': 'Kawasan hutan', 'Tanah adat atau marga': 'Tanah adat atau marga', 'Ahli waris dan suami/istri penjual': 'Ahli waris dan suami/istri penjual',
    'Perkara di pengadilan': 'Perkara di pengadilan' };
  var out = [];
  judul.forEach(function (j) {
    var st = statusJawaban_(j, s[j]);
    if (st[1] !== 'ok') out.push([nama[j] + ': ' + (s[j] || 'belum diisi'), st[1] === 'bad' ? ['Tinggi', 'bad'] : ['Sedang', 'warn']]);
  });
  out.sort(function (a, b) { return (a[1][1] === 'bad' ? 0 : 1) - (b[1][1] === 'bad' ? 0 : 1); });
  return out;
}

// ------------------------------------------------------------------ Google Docs pembantu
// Konverter HTML -> PDF milik Google membuang semua warna latar, jadi laporan disusun
// sebagai Google Docs (tabel berwarna, teks bersorot) lalu diekspor ke PDF.
// Catatan: Google Docs menolak teks kosong, jadi setiap teks lewat t_().

var HURUF = 'Archivo';
var LEBAR_ISI = 515;  // lebar isi halaman A4 (pt) dengan margin kiri-kanan 40 pt
var WARNA_ST = { ok: ['#137A35', '#E3F8E9'], warn: ['#8A5A00', '#FFF3D6'], bad: ['#B23A1F', '#FFE6DF'] };

function t_(x) { x = String(x == null ? '' : x); return x.trim().length ? x : ' '; }

function gaya_(el, o) {
  o = o || {};
  var a = {};
  a[DocumentApp.Attribute.FONT_FAMILY] = HURUF;
  a[DocumentApp.Attribute.FONT_SIZE] = o.ukuran || 9.5;
  a[DocumentApp.Attribute.FOREGROUND_COLOR] = o.warna || '#1C1B33';
  a[DocumentApp.Attribute.BOLD] = !!o.tebal;
  a[DocumentApp.Attribute.ITALIC] = !!o.miring;
  el.setAttributes(a);
  if (el.setSpacingAfter) {
    el.setSpacingBefore(o.sebelum || 0).setSpacingAfter(o.sesudah == null ? 3 : o.sesudah).setLineSpacing(o.baris || 1.15);
    if (o.rata) el.setAlignment(o.rata);
  }
  return el;
}

/** Paragraf baru di wadah (body atau sel tabel). */
function par_(wadah, teks, o) { return gaya_(wadah.appendParagraph(t_(teks)), o); }

/** Paragraf pertama sel tabel. */
function parSel_(sel) { return sel.getChild(0).asParagraph(); }

/** Tabel tanpa garis (untuk tata letak). */
function tabelPolos_(wadah, baris) {
  var tb = wadah.appendTable(baris.map(function (r) { return r.map(t_); }));
  tb.setBorderWidth(0);
  return tb;
}

function padSel_(sel, a, b, k, ki) {
  sel.setPaddingTop(a).setPaddingBottom(b).setPaddingLeft(ki == null ? k : ki).setPaddingRight(k);
  return sel;
}

/** Tandai sebagian teks: [mulai, akhir] inklusif. */
function sorot_(p, mulai, akhir, warnaTeks, warnaLatar, tebal) {
  var tx = p.editAsText();
  if (akhir < mulai) return;
  if (warnaTeks) tx.setForegroundColor(mulai, akhir, warnaTeks);
  if (warnaLatar) tx.setBackgroundColor(mulai, akhir, warnaLatar);
  if (tebal) tx.setBold(mulai, akhir, true);
}

/** Isi sel dengan badge status, misalnya [Sedang, warn]. */
function badgeSel_(sel, st) {
  var p = parSel_(sel);
  var teks = ' ● ' + st[0] + ' ';
  p.setText(teks);
  gaya_(p, { ukuran: 7.6, tebal: true, sesudah: 0 });
  sorot_(p, 0, teks.length - 1, WARNA_ST[st[1]][0], WARNA_ST[st[1]][1], true);
}

function judulBagian_(body, n, teks, aksen) {
  par_(body, ' ', { ukuran: 6, sesudah: 0 });
  var tb = tabelPolos_(body, [[String(n), teks]]);
  tb.setColumnWidth(0, 22);
  var a = tb.getCell(0, 0), b = tb.getCell(0, 1);
  a.setBackgroundColor(aksen).setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER);
  padSel_(a, 3, 3, 4);
  gaya_(parSel_(a), { ukuran: 8.5, tebal: true, warna: GELAP, rata: DocumentApp.HorizontalAlignment.CENTER, sesudah: 0 });
  b.setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER);
  padSel_(b, 2, 2, 4, 9);
  gaya_(parSel_(b), { ukuran: 13, tebal: true, warna: GELAP, sesudah: 0 });
}

function subjudul_(body, teks) { par_(body, teks, { ukuran: 10, tebal: true, warna: GELAP, sebelum: 8, sesudah: 4 }); }

/**
 * Tabel data. kepala: judul kolom; baris: isi (string, atau {badge:[label,kls]}, atau {kecil:teks});
 * lebar: lebar kolom (pt), kosong = otomatis.
 */
function tabelData_(body, kepala, baris, lebar) {
  var isi = [kepala].concat(baris.map(function (r) { return r.map(function (x) { return x && x.badge ? ' ' : x && x.kecil != null ? x.kecil : x; }); }));
  var tb = body.appendTable(isi.map(function (r) { return r.map(t_); }));
  tb.setBorderColor('#E4E2F0').setBorderWidth(0.75);
  (lebar || []).forEach(function (w, i) { if (w) tb.setColumnWidth(i, w); });
  for (var c = 0; c < kepala.length; c++) {
    var h = tb.getCell(0, c);
    h.setBackgroundColor('#F4F3FB'); padSel_(h, 5, 5, 7);
    var ph = parSel_(h); ph.setText(t_(String(kepala[c]).toUpperCase()));
    gaya_(ph, { ukuran: 6.9, tebal: true, warna: '#6B6890', sesudah: 0 });
  }
  baris.forEach(function (r, i) {
    r.forEach(function (x, c) {
      var sel = tb.getCell(i + 1, c);
      padSel_(sel, 5, 5, 7);
      if (x && x.badge) { badgeSel_(sel, x.badge); return; }
      gaya_(parSel_(sel), x && x.kecil != null ? { ukuran: 7.8, warna: '#6B6890', sesudah: 0 } : { ukuran: 8.7, sesudah: 0, tebal: !!(x && x.tebal) });
    });
  });
  return tb;
}

/** Tabel kunci-nilai (dua kolom). */
function tabelKv_(body, baris) {
  var tb = body.appendTable(baris.map(function (r) { return [t_(r[0]), t_(r[1])]; }));
  tb.setBorderColor('#E4E2F0').setBorderWidth(0.75).setColumnWidth(0, 160);
  baris.forEach(function (r, i) {
    padSel_(tb.getCell(i, 0), 5, 5, 7); padSel_(tb.getCell(i, 1), 5, 5, 7);
    gaya_(parSel_(tb.getCell(i, 0)), { ukuran: 8.7, tebal: true, warna: '#6B6890', sesudah: 0 });
    gaya_(parSel_(tb.getCell(i, 1)), { ukuran: 8.7, sesudah: 0 });
  });
}

/** Kotak berlatar (catatan, batasan tanggung jawab, syarat). */
function kotak_(body, judul, isi, latar, garis, kecil) {
  var tb = body.appendTable([[t_(judul || isi[0] || ' ')]]);
  tb.setBorderColor(garis || '#E4E2F0').setBorderWidth(0.75);
  var sel = tb.getCell(0, 0).setBackgroundColor(latar || '#F7F6FC');
  padSel_(sel, 9, 9, 12);
  var p0 = parSel_(sel);
  gaya_(p0, { ukuran: kecil ? 7.8 : 9.5, tebal: !!judul, warna: kecil ? '#4A4868' : '#1C1B33', sesudah: 3 });
  (judul ? isi : isi.slice(1)).forEach(function (x) { par_(sel, x, { ukuran: kecil ? 7.8 : 9.5, warna: kecil ? '#4A4868' : '#1C1B33', sesudah: 3 }); });
  return sel;
}

function daftarBernomor_(wadah, item) {
  item.forEach(function (x, i) { par_(wadah, (i + 1) + '.  ' + x, { sesudah: 3 }).setIndentStart(14).setIndentFirstLine(0); });
}

function kotakKesimpulan_(body, label, alasan, pilihan, aktif, aksen) {
  var tb = tabelPolos_(body, [['KESIMPULAN', alasan]]);
  tb.setColumnWidth(0, 165);
  var a = tb.getCell(0, 0), b = tb.getCell(0, 1);
  a.setBackgroundColor(aksen); b.setBackgroundColor(aksen);
  a.setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER); b.setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER);
  padSel_(a, 14, 12, 8, 16); padSel_(b, 14, 12, 16, 4);
  gaya_(parSel_(a), { ukuran: 6.6, tebal: true, warna: '#3A3956', sesudah: 2 });
  par_(a, String(label).toUpperCase(), { ukuran: 17, tebal: true, warna: GELAP, sesudah: 8, baris: 1 });
  var teks = pilihan.map(function (o) { return ' ' + o.toUpperCase() + ' '; }).join('  ');
  var p = par_(a, teks, { ukuran: 6.8, tebal: true, warna: '#5E5C78', sesudah: 0 });
  var pos = 0;
  pilihan.forEach(function (o) {
    var seg = ' ' + o.toUpperCase() + ' ';
    if (o === aktif) sorot_(p, pos, pos + seg.length - 1, '#FFFFFF', GELAP, true);
    pos += seg.length + 2;
  });
  gaya_(parSel_(b), { ukuran: 9.6, warna: '#14132B', sesudah: 0, baris: 1.3 });
}

function tandaTangan_(body, kiri, kanan) {
  par_(body, ' ', { sesudah: 6 });
  var tb = tabelPolos_(body, [[kiri[0], ' ', kanan[0]]]);
  tb.setColumnWidth(1, 60);
  [[0, kiri], [2, kanan]].forEach(function (x) {
    var sel = tb.getCell(0, x[0]);
    padSel_(sel, 0, 0, 0);
    gaya_(parSel_(sel), { ukuran: 7.8, warna: '#6B6890', sesudah: 34 });
    par_(sel, '_______________________________', { ukuran: 8.8, warna: '#1C1B33', sesudah: 2 });
    par_(sel, x[1][1], { ukuran: 8.8, tebal: true, sesudah: 0 });
    par_(sel, x[1][2], { ukuran: 7.8, warna: '#6B6890', sesudah: 0 });
  });
}

/** Foto lapangan (folder kasus, bukan subfolder), urut nama, paling banyak 8. */
function fotoLaporan_(folder) {
  var foto = [], it = folder.getFiles();
  while (it.hasNext()) { var f = it.next(); if (/^image\//.test(f.getMimeType())) foto.push(f); }
  foto.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'id', { numeric: true }); });
  return foto.slice(0, 8).map(function (f) {
    var m = f.getName().replace(/\.[^.]+$/, '').match(/^(F\d+)\s*(.*)$/);
    return { berkas: f, kode: m ? m[1] : '', ket: m ? m[2] : f.getName() };
  });
}

function galeri_(body, foto) {
  if (!foto.length) { par_(body, 'Foto belum diunggah ke folder kasus.', { ukuran: 7.8, warna: '#6B6890' }); return; }
  var baris = [];
  for (var i = 0; i < foto.length; i += 4) {
    baris.push([0, 1, 2, 3].map(function (j) { var f = foto[i + j]; return f ? f.kode + ' ' + f.ket : ' '; }));
  }
  var tb = body.appendTable(baris.map(function (r) { return r.map(t_); }));
  tb.setBorderColor('#E4E2F0').setBorderWidth(0.75);
  foto.forEach(function (f, k) {
    var sel = tb.getCell(Math.floor(k / 4), k % 4);
    padSel_(sel, 3, 4, 3);
    var cap = parSel_(sel);
    gaya_(cap, { ukuran: 7.2, sesudah: 0 });
    if (f.kode) sorot_(cap, 0, f.kode.length - 1, null, null, true);
    try {
      var p = sel.insertParagraph(0, ' ');
      gaya_(p, { ukuran: 2, sesudah: 2 });
      var img = p.appendInlineImage(f.berkas.getBlob());
      var w = img.getWidth(), h = img.getHeight(), lebar = 116;
      img.setWidth(lebar); img.setHeight(Math.round(h * lebar / w));
    } catch (e) { /* foto rusak: keterangan saja */ }
  });
}

function kop_(body, o) {
  var hero = tabelPolos_(body, [[' ']]);
  var sel = hero.getCell(0, 0).setBackgroundColor(GELAP);
  padSel_(sel, 18, 16, 20);
  // Baris logo + nama usaha + label paket
  var p0 = parSel_(sel);
  var atas = sel.appendTable([[' ', NAMA_USAHA.toUpperCase(), o.pill]]);
  atas.setBorderWidth(0).setColumnWidth(0, 34).setColumnWidth(2, 150);
  for (var c = 0; c < 3; c++) {
    atas.getCell(0, c).setBackgroundColor(GELAP).setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER);
    padSel_(atas.getCell(0, c), 0, 0, 0);
  }
  var pl = parSel_(atas.getCell(0, 0)); gaya_(pl, { sesudah: 0 });
  try { pl.appendInlineImage(Utilities.newBlob(Utilities.base64Decode(LOGO_K_PNG), 'image/png', 'logo.png')).setWidth(30).setHeight(34); } catch (e) {}
  gaya_(parSel_(atas.getCell(0, 1)), { ukuran: 13, tebal: true, warna: '#FFFFFF', sesudah: 0, baris: 1 });
  par_(atas.getCell(0, 1), 'PENDAMPING PEMBELI TANAH  ·  HUMBAHAS', { ukuran: 6.3, warna: '#9C9AB8', sesudah: 0 });
  var pp = parSel_(atas.getCell(0, 2));
  pp.setText(' ' + o.pill + ' ');
  gaya_(pp, { ukuran: 7.2, tebal: true, warna: GELAP, rata: DocumentApp.HorizontalAlignment.RIGHT, sesudah: 0 });
  sorot_(pp, 0, o.pill.length + 1, GELAP, o.aksen, true);
  // Judul
  var pj = par_(sel, o.judul1 + (o.judul2 ? ' ' + o.judul2 : ''), { ukuran: 24, tebal: true, warna: '#FFFFFF', sebelum: 22, sesudah: 0, baris: 1 });
  pj.editAsText().setItalic(0, o.judul1.length - 1, true).setBold(0, o.judul1.length - 1, false);
  par_(sel, o.judul3, { ukuran: 24, tebal: true, warna: '#FFFFFF', sesudah: 6, baris: 1 });
  par_(sel, o.lead, { ukuran: 10, warna: '#C9C7DE', sesudah: 12 });
  // Chip data laporan
  var chip = sel.appendTable([o.chips.map(function (x) { return t_(x[0]); })]);
  chip.setBorderColor(GELAP).setBorderWidth(3);
  o.chips.forEach(function (x, i) {
    var cs = chip.getCell(0, i).setBackgroundColor('#23213F');
    padSel_(cs, 5, 5, 7);
    gaya_(parSel_(cs), { ukuran: 6.8, warna: '#A9A7C6', sesudah: 1 });
    par_(cs, x[1], { ukuran: 8.4, tebal: true, warna: '#FFFFFF', sesudah: 0 });
  });
  par_(sel, 'Kabupaten Humbang Hasundutan  ·  WA ' + o.wa, { ukuran: 7.2, warna: '#8E8CAB', sebelum: 10, sesudah: 0 });
  // Paragraf kosong pertama di sel dibuang bila bisa
  try { if (sel.getNumChildren() > 1) p0.removeFromParent(); } catch (e) {}
}

// ------------------------------------------------------------------ Isi laporan
/**
 * d: { jenis, nomor, namaFile, s (isian survei), klien, penjual, desa, kecamatan, luas, harga, surat, pemeriksa, wa, tglLaporan, foto }
 * Menyusun laporan di body Google Docs.
 */
function susunLaporan_(body, d) {
  var s = d.s || {}, jenis = d.jenis, aksen = AKSEN[jenis];
  var noLap = d.nomor + '/' + KODE_LAP[jenis];
  var objek = 'Tanah' + (d.luas && d.luas !== '-' ? ' ±' + d.luas + ' m²' : '') + ', Desa ' + (d.desa || '-') + ', Kec. ' + (d.kecamatan || '-') + ', Kab. Humbang Hasundutan';
  var tglSurvei = s['Tanggal survei'] ? formatTanggalForm_(s['Tanggal survei']) : '-';
  var paketNama = { CEK: 'Cek Cepat', UJI: 'Uji Tuntas Lengkap', KAWAL: 'Kawal Sampai Balik Nama' }[jenis];
  var chips = [['No. laporan', noLap], ['Tanggal', d.tglLaporan], ['Klien', d.klien], ['Paket', paketNama], ['Pemeriksaan', tglSurvei]];
  var n = 0;
  var bagian = function (t) { judulBagian_(body, ++n, t, aksen); };

  if (jenis === 'KAWAL') {
    kop_(body, { aksen: aksen, pill: 'PATOK 03 · KAWAL', judul1: 'Laporan Akhir', judul2: '', judul3: 'Kawal Sampai Balik Nama',
      lead: 'Kronologi dan serah terima dokumen pendampingan pembelian ' + objek + '.', wa: d.wa, chips: chips });
    bagian('Ringkasan eksekutif');
    kotakKesimpulan_(body, 'Selesai', 'Pendampingan pembelian ' + objek + ' telah selesai sampai pendaftaran peralihan hak atas nama ' + d.klien +
      '. Dokumen asli diserahkan kepada pembeli dengan berita acara di bawah.', ['Berjalan', 'Tertunda', 'Selesai'], 'Selesai', aksen);
    bagian('Ringkasan transaksi');
    tabelKv_(body, [['Pembeli (klien)', d.klien], ['Penjual', d.penjual], ['Objek', objek], ['Alas hak awal', d.surat], ['Harga', d.harga]]);
    bagian('Kronologi pendampingan');
    tabelData_(body, ['Tanggal', 'Kegiatan', 'Bukti'], [
      [tglSurvei, 'Pemeriksaan lapangan dan uji tuntas; kesimpulan: ' + (s['Kesimpulan Uji Tuntas'] || s['Kesimpulan Cek Cepat'] || '-'), { kecil: 'Laporan ' + d.nomor }],
      [s.TGL_AJB || '-', 'Akta jual beli ditandatangani di hadapan PPAT', { kecil: 'Salinan akta jual beli' }],
      [s.TGL_PAJAK || '-', 'BPHTB dibayar pembeli dan PPh dibayar penjual', { kecil: 'SSPD BPHTB, bukti setor PPh' }],
      [s.TGL_BALIK_NAMA || '-', 'Pendaftaran peralihan hak (balik nama) di kantor pertanahan selesai', { kecil: 'Sertipikat atas nama pembeli' }]
    ], [95, 0, 140]);
    bagian('Dokumen yang diserahkan');
    tabelData_(body, ['No', 'Dokumen', 'Bentuk', 'Diterima'], [
      ['1', 'Sertipikat atas nama pembeli', 'Asli', ' '],
      ['2', 'Salinan akta jual beli', 'Salinan resmi PPAT', ' '],
      ['3', 'SSPD BPHTB tervalidasi dan bukti setor PPh penjual', 'Asli dan salinan', ' '],
      ['4', 'Laporan pemeriksaan ' + d.nomor + ' beserta foto patok', 'Cetak dan PDF', ' ']
    ], [30, 0, 120, 70]);
    bagian('Tindak lanjut oleh pemilik baru');
    daftarBernomor_(body, ['Ajukan perubahan nama wajib pajak PBB ke Bapenda Kabupaten Humbang Hasundutan agar SPPT berikutnya terbit atas nama Anda.',
      'Simpan sertipikat asli di tempat aman dan simpan salinan digitalnya.', 'Pelihara patok batas; pemegang hak wajib memelihara tanda batas tanahnya.']);
    bagian('Dasar hukum');
    daftarBernomor_(body, ['Peraturan Pemerintah Nomor 24 Tahun 1997 tentang Pendaftaran Tanah, Pasal 17, 37, dan 40.',
      'Undang-Undang Nomor 1 Tahun 2022 tentang Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah (BPHTB).',
      'Peraturan Pemerintah Nomor 34 Tahun 2016 tentang PPh atas Penghasilan dari Pengalihan Hak atas Tanah dan/atau Bangunan.']);
    par_(body, ' ', { sesudah: 4 });
    kotak_(body, '', ['Batasan tanggung jawab. Pendampingan mencakup tahap-tahap pada Bagian 3. Lamanya proses di kantor pertanahan dan PPAT di luar kendali kami. Laporan ini bukan pendapat hukum advokat.'], '#F4F3FB', '#E4E2F0', true);
    subjudul_(body, 'Berita acara serah terima');
    par_(body, 'Pada tanggal ______________, dokumen pada Bagian 4 telah diserahkan oleh ' + NAMA_USAHA + ' dan diterima dalam keadaan lengkap oleh pembeli.');
    tandaTangan_(body, ['Yang menyerahkan', 'Direktur', NAMA_USAHA], ['Yang menerima', d.klien, 'Pembeli']);
    return { noLap: noLap, jenisDok: 'LAPORAN AKHIR PENDAMPINGAN' };
  }

  if (jenis === 'UJI') return susunUji_(body, d, { aksen: aksen, noLap: noLap, objek: objek, tglSurvei: tglSurvei, chips: chips, bagian: bagian });
  var cek = jenis === 'CEK';
  var k = cek ? s['Kesimpulan Cek Cepat'] : s['Kesimpulan Uji Tuntas'];
  var alasan = cek ? s['Alasan kesimpulan (Cek Cepat)'] : s['Alasan kesimpulan (Uji Tuntas)'];
  var catatan = cek ? s['Catatan pemeriksa (Cek Cepat)'] : s['Catatan pemeriksa (Uji Tuntas)'];

  kop_(body, { aksen: aksen, pill: cek ? 'PATOK 01 · CEK CEPAT' : 'PATOK 02 · UJI TUNTAS',
    judul1: cek ? 'Catatan' : 'Laporan', judul2: cek ? 'Cek Cepat' : 'Uji Tuntas', judul3: 'Tanah di Desa ' + (d.desa || '-'),
    lead: cek ? 'Pemeriksaan awal kondisi tanah, patok, kelengkapan surat, dan PBB sebelum transaksi.'
      : 'Pemeriksaan menyeluruh atas fisik, batas, surat, riwayat, tanah adat, dan kawasan hutan sebelum transaksi.',
    wa: d.wa, chips: chips });

  // Ringkasan
  bagian('Ringkasan eksekutif');
  kotakKesimpulan_(body, k || '-', alasan || '-', cek ? PILIHAN['Kesimpulan Cek Cepat'] : PILIHAN['Kesimpulan Uji Tuntas'], k, aksen);
  subjudul_(body, 'Temuan utama');
  var temuan = temuanUtama_(s, jenis);
  if (temuan.length) tabelData_(body, ['No', 'Temuan', 'Tingkat risiko'], temuan.map(function (t, i) { return [String(i + 1), t[0], { badge: t[1] }]; }), [30, 0, 95]);
  else par_(body, 'Tidak ditemukan tanda bahaya utama pada hal-hal yang diperiksa.');

  // Ruang lingkup
  bagian('Ruang lingkup dan metode');
  tabelData_(body, ['Termasuk dalam ' + (cek ? 'Cek Cepat' : 'Uji Tuntas'), 'Tidak termasuk'], cek ? [
    ['Kunjungan ke lokasi tanah satu kali', 'Penelusuran riwayat tanah dan ahli waris'],
    ['Pemeriksaan keberadaan dan posisi patok', 'Pemeriksaan tanah adat, kawasan hutan, dan tata ruang'],
    ['Pemeriksaan kelengkapan surat yang diperlihatkan', 'Penelusuran perkara di pengadilan'],
    ['Pemeriksaan SPPT dan tunggakan PBB', 'Pengukuran resmi bidang tanah'],
    ['Catatan risiko (pertimbangan hukum sederhana)', ' ']
  ] : [
    ['Kunjungan lapangan, patok, dan titik GPS setiap sudut', 'Pengukuran resmi bidang tanah'],
    ['Pengakuan batas oleh pemilik tanah yang berbatasan', 'Pendapat hukum advokat'],
    ['Kelengkapan surat dan PBB', 'Hal yang tidak diungkapkan para pihak'],
    ['Riwayat tanah, ahli waris, dan keterangan kepala desa', ' '],
    ['Tanah adat atau marga dan kawasan hutan', ' ']
  ], [257, 0]);
  par_(body, 'Pemeriksaan dilakukan pada ' + tglSurvei + ' dengan mendatangi lokasi' + (s['Hadir saat survei'] ? ' bersama ' + s['Hadir saat survei'] : '') +
    ', mengambil foto setiap sudut, dan mencocokkan surat yang diperlihatkan.', { sebelum: 4 });

  // Data
  bagian('Data permohonan dan objek');
  tabelKv_(body, [['Pembeli (klien)', d.klien], ['Penjual', d.penjual], ['Objek', objek], ['Surat menurut penjual', d.surat], ['Harga yang ditawarkan', d.harga]]);

  // Tanah dan patok
  bagian('Hasil pemeriksaan tanah dan patok');
  galeri_(body, d.foto || []);
  if (d.foto && d.foto.length) par_(body, 'Gambar 1. Foto lapangan, ' + tglSurvei + '. Foto diberi cap waktu dan titik GPS oleh aplikasi.', { ukuran: 7.6, warna: '#6B6890', sebelum: 3, sesudah: 6 });
  var titik = s['Titik patok'] || [];
  if (titik.length) {
    tabelData_(body, ['Patok', 'Keberadaan', 'Titik GPS', 'Catatan'], titik.map(function (t) {
      var stt = t.status === 'Ada' ? ['Ada', 'ok'] : /tidak/i.test(t.status || '') ? [t.status, 'bad'] : [t.status || 'Belum dicek', 'warn'];
      var g = typeof t.lat === 'number' ? t.lat.toFixed(6) + ', ' + t.lng.toFixed(6) + (t.akurasi ? ' (±' + Math.round(t.akurasi) + ' m)' : '') : 'tanpa GPS';
      return [t.sudut, { badge: stt }, { kecil: g }, t.catatan || ' '];
    }), [80, 80, 150, 0]);
    var luas = luasGps_(titik);
    if (luas) par_(body, 'Perkiraan luas dari titik GPS: sekitar ' + angka_(luas) + ' m²' + (d.luas && d.luas !== '-' ? ' (menurut penjual ' + d.luas + ' m²)' : '') +
      '. Ini perkiraan kasar dari GPS ponsel, bukan hasil ukur resmi.', { ukuran: 7.8, warna: '#6B6890', sebelum: 3, sesudah: 6 });
  }
  tabelData_(body, ['Hal yang diperiksa', 'Hasil', 'Keterangan'], ['Patok batas', 'Batas dibanding keterangan penjual', 'Pengakuan tetangga batas', 'Penguasaan tanah sekarang'].map(function (j) {
    return [j, { badge: statusJawaban_(j, s[j]) }, s[j] || '-'];
  }), [165, 95, 0]);

  // Surat dan PBB
  bagian('Hasil pemeriksaan kelengkapan surat dan PBB');
  tabelData_(body, ['Dokumen', 'Status', 'Catatan'], [
    ['Surat tanah', { badge: statusJawaban_('Kondisi surat tanah', s['Kondisi surat tanah']) }, s['Kondisi surat tanah'] || '-'],
    ['SPPT dan bukti bayar PBB', { badge: statusJawaban_('PBB', s['PBB']) }, s['PBB'] || '-']
  ], [165, 95, 0]);

  // Riwayat (Uji Tuntas)
  if (!cek) {
    bagian('Riwayat dan status tanah');
    if (s['Riwayat tanah']) par_(body, s['Riwayat tanah'], { sesudah: 6 });
    tabelData_(body, ['Aspek', 'Hasil', 'Keterangan'], ['Keterangan kepala desa', 'Kawasan hutan', 'Tanah adat atau marga', 'Ahli waris dan suami/istri penjual'].map(function (j) {
      return [j, { badge: statusJawaban_(j, s[j]) }, s[j] || '-'];
    }), [165, 95, 0]);
  }

  // Catatan risiko
  var dipilih = [].concat(s['Pertimbangan hukum sederhana'] || []).filter(String);
  var risiko = dipilih.filter(function (x) { return x !== NASIHAT_BAYAR; });
  bagian('Catatan risiko (pertimbangan hukum sederhana)');
  if (risiko.length) {
    tabelData_(body, ['No', 'Temuan', 'Pertimbangan', 'Dasar hukum', 'Tingkat'], risiko.map(function (x, i) {
      var r = RISIKO_BAKU[x] || [x, x, '–', 'Sedang'];
      return [String(i + 1), r[0], r[1], { kecil: r[2] }, { badge: [r[3], r[3] === 'Tinggi' ? 'bad' : r[3] === 'Aman' ? 'ok' : 'warn'] }];
    }), [30, 95, 0, 92, 60]);
  } else {
    par_(body, 'Tidak ada catatan risiko khusus dari hal-hal yang diperiksa.');
  }

  // Rekomendasi
  bagian('Rekomendasi');
  var syarat = String(s['Syarat sebelum membeli'] || '').split('\n').map(function (x) { return x.trim(); }).filter(String);
  if (!cek && syarat.length) {
    kotak_(body, 'Syarat sebelum pembayaran', syarat.map(function (x, i) { return (i + 1) + '.  ' + x; }), '#FFF3EE', '#FFD6C8');
    par_(body, ' ', { sesudah: 2 });
  }
  var saran = [saran_(k)];
  if (dipilih.indexOf(NASIHAT_BAYAR) >= 0) saran.unshift('Jangan membayar uang muka sebelum hal-hal pada catatan risiko diselesaikan.');
  daftarBernomor_(body, saran);
  if (catatan) { par_(body, ' ', { sesudah: 2 }); kotak_(body, 'Catatan pemeriksa', [catatan]); }

  // Batasan dan tanda tangan
  par_(body, ' ', { sesudah: 4 });
  kotak_(body, '', ['Batasan tanggung jawab. ' + (cek
    ? 'Catatan ini didasarkan pada pemeriksaan lapangan dan dokumen yang diperlihatkan pada tanggal pemeriksaan. Catatan ini bukan hasil pengukuran, bukan pendapat hukum advokat, dan tidak mencakup hal yang tidak diungkapkan para pihak. Tanah adat, kawasan hutan, dan perkara di pengadilan tidak diperiksa dalam paket ini.'
    : 'Laporan ini didasarkan pada pemeriksaan lapangan, dokumen yang diperlihatkan, dan keterangan para pihak pada tanggal pemeriksaan. Titik koordinat diambil dengan GPS ponsel dan bukan hasil pengukuran resmi. Laporan ini bukan pendapat hukum advokat dan tidak menjamin hal yang tidak diungkapkan para pihak.')],
    '#F4F3FB', '#E4E2F0', true);
  tandaTangan_(body, ['Diperiksa oleh', d.pemeriksa, NAMA_USAHA], ['Disetujui oleh', 'Direktur', NAMA_USAHA]);
  return { noLap: noLap, jenisDok: cek ? 'CATATAN CEK CEPAT' : 'LAPORAN UJI TUNTAS' };
}

/** Riwayat per baris -> teks ringkas (sama dengan ringkasRiwayat di aplikasi). */
function ringkasRiwayat_(rows) {
  return [].concat(rows || []).filter(function (r) { return r && String(r.peristiwa || '').trim(); }).map(function (r) {
    return [String(r.tahun || '').trim(), String(r.peristiwa).trim(), r.bukti && String(r.bukti).trim() ? '(' + String(r.bukti).trim() + ')' : '']
      .filter(String).join(' ');
  }).join('\n');
}

/** Paragraf berisi badge lalu keterangan. */
function parBadge_(body, st, teks) {
  var awal = ' ● ' + st[0] + ' ';
  var p = par_(body, awal + '  ' + (teks || ''), { sesudah: 4 });
  sorot_(p, 0, awal.length - 1, WARNA_ST[st[1]][0], WARNA_ST[st[1]][1], true);
  return p;
}

/** Laporan Uji Tuntas Lengkap: 12 bagian, mengikuti contoh laporan yang disepakati. */
function susunUji_(body, d, o) {
  var s = d.s || {};
  var bagian = o.bagian;
  var kunjungan2 = s['Tanggal kunjungan kedua'] ? formatTanggalForm_(s['Tanggal kunjungan kedua']) : '';
  var chips = o.chips.slice();
  if (kunjungan2) chips[4] = ['Pemeriksaan', o.tglSurvei + ' dan ' + kunjungan2];
  var k = s['Kesimpulan Uji Tuntas'];
  var titik = s['Titik patok'] || [];
  var luas = titik.length && typeof luasGps_ === 'function' ? luasGps_(titik) : 0;
  var klaim = Number(String(d.luas || '').replace(/[^0-9,]/g, '').replace(',', '.'));
  var batas = [].concat(s['Batas per sisi'] || []).filter(function (b) { return b && (b.dengan || b.hadir || b.sikap); });
  var dok = [].concat(s['Dokumen diperiksa'] || []).filter(function (x) { return x && x.status; });
  var riwayat = [].concat(s['Riwayat (urutan)'] || []).filter(function (r) { return r && String(r.peristiwa || '').trim(); });

  kop_(body, { aksen: o.aksen, pill: 'PATOK 02 · UJI TUNTAS', judul1: 'Laporan', judul2: 'Uji Tuntas', judul3: 'Tanah di Desa ' + (d.desa || '-'),
    lead: 'Pemeriksaan menyeluruh atas fisik, batas, dokumen, riwayat, tanah adat, kawasan hutan, dan perkara sebelum transaksi.', wa: d.wa, chips: chips });

  // 1. Ringkasan
  bagian('Ringkasan eksekutif');
  kotakKesimpulan_(body, k || '-', s['Alasan kesimpulan (Uji Tuntas)'] || '-', PILIHAN['Kesimpulan Uji Tuntas'], k, o.aksen);
  subjudul_(body, 'Ringkasan temuan');
  var kurangDok = dok.filter(function (x) { return x.status === 'Belum ada'; }).length;
  var stSurat = statusJawaban_('Kondisi surat tanah', s['Kondisi surat tanah']);
  if (kurangDok && stSurat[1] === 'ok') stSurat = [kurangDok + ' kurang', 'warn'];
  var ringkas = [
    ['Fisik tanah dan patok', { badge: statusJawaban_('Patok batas', s['Patok batas']) }, s['Patok batas'] || '-'],
    ['Batas dengan tetangga', { badge: statusJawaban_('Pengakuan tetangga batas', s['Pengakuan tetangga batas']) }, s['Pengakuan tetangga batas'] || '-']
  ];
  if (luas && klaim) {
    var sel = Math.abs(luas - klaim) / klaim;
    ringkas.push(['Luas', { badge: sel <= 0.05 ? ['Sesuai', 'ok'] : ['Selisih', 'warn'] }, 'GPS ±' + angka_(luas) + ' m² dibanding ' + angka_(klaim) + ' m² (' + (Math.round(sel * 1000) / 10).toString().replace('.', ',') + '%)']);
  }
  ringkas = ringkas.concat([
    ['Kelengkapan surat', { badge: stSurat }, (s['Kondisi surat tanah'] || '-') + (kurangDok ? '; ' + kurangDok + ' dokumen belum ada' : '')],
    ['Riwayat dan ahli waris', { badge: statusJawaban_('Ahli waris dan suami/istri penjual', s['Ahli waris dan suami/istri penjual']) }, s['Ahli waris dan suami/istri penjual'] || '-'],
    ['PBB', { badge: statusJawaban_('PBB', s['PBB']) }, s['PBB'] || '-'],
    ['Keterangan kepala desa', { badge: statusJawaban_('Keterangan kepala desa', s['Keterangan kepala desa']) }, s['Keterangan kepala desa'] || '-'],
    ['Tanah adat atau marga', { badge: statusJawaban_('Tanah adat atau marga', s['Tanah adat atau marga']) }, s['Tanah adat atau marga'] || '-'],
    ['Kawasan hutan dan tata ruang', { badge: statusJawaban_('Kawasan hutan', s['Kawasan hutan']) }, s['Kawasan hutan'] || '-'],
    ['Perkara di pengadilan', { badge: statusJawaban_('Perkara di pengadilan', s['Perkara di pengadilan']) }, s['Keterangan perkara'] || s['Perkara di pengadilan'] || '-']
  ]);
  tabelData_(body, ['Aspek', 'Hasil', 'Keterangan'], ringkas, [150, 95, 0]);

  // 2. Ruang lingkup
  bagian('Ruang lingkup dan metode');
  var kunj = kunjungan2 ? 'Dua kunjungan lapangan (' + o.tglSurvei + ' dan ' + kunjungan2 + ')' : 'Kunjungan lapangan ' + o.tglSurvei;
  tabelData_(body, ['Aspek', 'Metode', 'Sumber'], [
    ['Fisik, patok, dan batas', kunj + '; foto dan titik GPS setiap sudut; pertemuan dengan pemilik tanah yang berbatasan', { kecil: 'Lapangan' }],
    ['Kelengkapan surat', 'Pencocokan dokumen asli dengan salinan dan identitas para pihak', { kecil: 'Dokumen dari penjual' }],
    ['Riwayat dan ahli waris', 'Penelusuran dokumen peralihan dan wawancara keluarga', { kecil: 'Dokumen keluarga, kantor desa' }],
    ['Tanah adat', 'Wawancara tetua kampung dan kepala desa', { kecil: 'Keterangan lisan, dicatat' }],
    ['Kawasan hutan dan tata ruang', 'Pencocokan titik koordinat dengan peta kawasan hutan dan peta tata ruang', { kecil: 'Peta resmi yang dapat diakses publik' }],
    ['Perkara', 'Penelusuran nama para pihak', { kecil: 'SIPP pengadilan negeri' }]
  ], [130, 0, 130]);

  // 3. Data
  bagian('Data objek dan para pihak');
  tabelKv_(body, [['Pembeli (klien)', d.klien], ['Penjual', d.penjual], ['Objek', o.objek], ['Alas hak', d.surat], ['Harga yang ditawarkan', d.harga]]);

  // 4. Fisik, patok, batas
  bagian('Fisik tanah, patok, dan batas');
  galeri_(body, d.foto || []);
  if (d.foto && d.foto.length) par_(body, 'Gambar 1. Foto lapangan. Foto diberi cap waktu dan titik GPS oleh aplikasi.', { ukuran: 7.6, warna: '#6B6890', sebelum: 3, sesudah: 6 });
  if (titik.length) {
    tabelData_(body, ['Titik', 'Keberadaan', 'Titik GPS', 'Catatan'], titik.map(function (t) {
      var stt = t.status === 'Ada' ? ['Ada', 'ok'] : /tidak/i.test(t.status || '') ? [t.status, 'bad'] : [t.status || 'Belum dicek', 'warn'];
      var g = typeof t.lat === 'number' ? t.lat.toFixed(6) + ', ' + t.lng.toFixed(6) + (t.akurasi ? ' (±' + Math.round(t.akurasi) + ' m)' : '') : 'tanpa GPS';
      return [t.sudut, { badge: stt }, { kecil: g }, t.catatan || ' '];
    }), [80, 80, 150, 0]);
    if (luas) par_(body, 'Perkiraan luas dari titik GPS: sekitar ' + angka_(luas) + ' m²' + (klaim ? ' (menurut penjual ' + angka_(klaim) + ' m²)' : '') +
      '. Ini perkiraan kasar dari GPS ponsel, bukan hasil ukur resmi.', { ukuran: 7.8, warna: '#6B6890', sebelum: 3, sesudah: 6 });
  }
  if (batas.length) {
    subjudul_(body, 'Pengakuan pemilik tanah yang berbatasan' + (kunjungan2 ? ' (' + kunjungan2 + ')' : ''));
    tabelData_(body, ['Sisi', 'Berbatasan dengan', 'Hadir', 'Sikap'], batas.map(function (b) {
      return [b.sisi, b.dengan || '-', b.hadir || '-', { badge: b.sikap === 'Setuju' ? ['Setuju', 'ok'] : b.sikap === 'Keberatan' ? ['Keberatan', 'bad'] : [b.sikap || 'Belum ditanya', 'warn'] }];
    }), [60, 0, 130, 85]);
  }
  tabelData_(body, ['Hal yang diperiksa', 'Hasil', 'Keterangan'], ['Batas dibanding keterangan penjual', 'Pengakuan tetangga batas', 'Penguasaan tanah sekarang'].map(function (j) {
    return [j, { badge: statusJawaban_(j, s[j]) }, s[j] || '-'];
  }), [165, 95, 0]);

  // 5. Kelengkapan surat
  bagian('Kelengkapan surat');
  var barisDok = [['Kondisi surat tanah', { badge: statusJawaban_('Kondisi surat tanah', s['Kondisi surat tanah']) }, s['Kondisi surat tanah'] || '-'],
    ['PBB', { badge: statusJawaban_('PBB', s['PBB']) }, s['PBB'] || '-']];
  dok.forEach(function (x) {
    barisDok.push([x.dok, { badge: x.status === 'Ada' ? ['Ada', 'ok'] : x.status === 'Belum ada' ? ['Belum ada', 'bad'] : ['Tidak berlaku', 'ok'] }, x.catatan || ' ']);
  });
  tabelData_(body, ['Dokumen', 'Status', 'Catatan'], barisDok, [185, 85, 0]);

  // 6. Riwayat
  bagian('Riwayat tanah');
  if (riwayat.length) tabelData_(body, ['Tahun', 'Peristiwa', 'Bukti'], riwayat.map(function (r) { return [r.tahun || '-', r.peristiwa, { kecil: r.bukti || ' ' }]; }), [55, 0, 150]);
  if (s['Riwayat tanah'] && s['Riwayat tanah'] !== ringkasRiwayat_(riwayat)) par_(body, s['Riwayat tanah'], { sebelum: 4 });
  tabelData_(body, ['Aspek', 'Hasil', 'Keterangan'], ['Keterangan kepala desa', 'Ahli waris dan suami/istri penjual'].map(function (j) {
    return [j, { badge: statusJawaban_(j, s[j]) }, s[j] || '-'];
  }), [165, 95, 0]);

  // 7-9
  bagian('Tanah adat atau marga');
  parBadge_(body, statusJawaban_('Tanah adat atau marga', s['Tanah adat atau marga']), s['Tanah adat atau marga'] || '-');
  if (s['Keterangan tanah adat']) par_(body, s['Keterangan tanah adat']);
  bagian('Kawasan hutan dan tata ruang');
  parBadge_(body, statusJawaban_('Kawasan hutan', s['Kawasan hutan']), s['Kawasan hutan'] || '-');
  if (s['Keterangan kawasan hutan dan tata ruang']) par_(body, s['Keterangan kawasan hutan dan tata ruang']);
  bagian('Perkara di pengadilan');
  parBadge_(body, statusJawaban_('Perkara di pengadilan', s['Perkara di pengadilan']), s['Perkara di pengadilan'] || 'Belum diisi');
  if (s['Keterangan perkara']) par_(body, s['Keterangan perkara']);

  // 10. Analisis risiko
  var dipilih = [].concat(s['Pertimbangan hukum sederhana'] || []).filter(String);
  var risiko = dipilih.filter(function (x) { return x !== NASIHAT_BAYAR; });
  bagian('Analisis risiko');
  if (risiko.length) {
    tabelData_(body, ['No', 'Risiko', 'Pertimbangan', 'Dasar hukum', 'Tingkat'], risiko.map(function (x, i) {
      var r = RISIKO_BAKU[x] || [x, x, '–', 'Sedang'];
      return [String(i + 1), r[0], r[1], { kecil: r[2] }, { badge: [r[3], r[3] === 'Tinggi' ? 'bad' : r[3] === 'Aman' ? 'ok' : 'warn'] }];
    }), [30, 95, 0, 92, 60]);
  } else par_(body, 'Tidak ada risiko khusus dari hal-hal yang diperiksa.');

  // 11. Syarat dan negosiasi
  bagian('Syarat sebelum pembayaran dan poin negosiasi');
  var syarat = String(s['Syarat sebelum membeli'] || '').split('\n').map(function (x) { return x.trim(); }).filter(String);
  if (dipilih.indexOf(NASIHAT_BAYAR) >= 0) syarat.push('Jangan membayar uang muka sebelum hal-hal pada analisis risiko diselesaikan.');
  if (syarat.length) { kotak_(body, 'Syarat sebelum pembayaran', syarat.map(function (x, i) { return (i + 1) + '.  ' + x; }), '#FFF3EE', '#FFD6C8'); par_(body, ' ', { sesudah: 2 }); }
  var nego = String(s['Poin negosiasi'] || '').split('\n').map(function (x) { return x.trim(); }).filter(String);
  if (nego.length) { kotak_(body, 'Poin negosiasi', nego.map(function (x) { return '•  ' + x; }), '#F4F3FB', '#E4E2F0'); par_(body, ' ', { sesudah: 2 }); }
  daftarBernomor_(body, [saran_(k)]);
  if (s['Catatan pemeriksa (Uji Tuntas)']) { par_(body, ' ', { sesudah: 2 }); kotak_(body, 'Catatan pemeriksa', [s['Catatan pemeriksa (Uji Tuntas)']]); }

  // 12. Dasar hukum
  bagian('Dasar hukum');
  daftarBernomor_(body, ['Undang-Undang Nomor 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria.',
    'Undang-Undang Nomor 1 Tahun 1974 tentang Perkawinan, Pasal 35 dan 36.',
    'Undang-Undang Nomor 41 Tahun 1999 tentang Kehutanan.',
    'Peraturan Pemerintah Nomor 24 Tahun 1997 tentang Pendaftaran Tanah, Pasal 17, 18, 37, dan 39.',
    'Peraturan Pemerintah Nomor 18 Tahun 2021 tentang Hak Pengelolaan, Hak Atas Tanah, Satuan Rumah Susun, dan Pendaftaran Tanah.']);
  par_(body, 'Lampiran disimpan di folder kasus: foto lapangan, foto dokumen, dan titik koordinat patok.', { ukuran: 7.8, warna: '#6B6890', sebelum: 4 });

  par_(body, ' ', { sesudah: 4 });
  kotak_(body, '', ['Batasan tanggung jawab. Laporan ini didasarkan pada pemeriksaan lapangan, dokumen yang diperlihatkan, keterangan para pihak, dan sumber terbuka pada tanggal pemeriksaan. Titik koordinat diambil dengan GPS ponsel dan bukan hasil pengukuran resmi. Laporan ini bukan pendapat hukum advokat dan tidak menjamin hal yang tidak diungkapkan para pihak.'],
    '#F4F3FB', '#E4E2F0', true);
  tandaTangan_(body, ['Diperiksa oleh', d.pemeriksa, NAMA_USAHA], ['Disetujui oleh', 'Direktur', NAMA_USAHA]);
  return { noLap: o.noLap, jenisDok: 'LAPORAN UJI TUNTAS' };
}

/** Susun laporan di Google Docs sementara, ekspor ke PDF, lalu buang Docs-nya. Mengembalikan blob PDF. */
function pdfLaporan_(d, folder) {
  d.foto = fotoLaporan_(folder);
  var doc = DocumentApp.create(d.namaFile);
  var berkasDoc = DriveApp.getFileById(doc.getId());
  try {
    berkasDoc.moveTo(folder);
    var body = doc.getBody();
    body.setPageWidth(595.28).setPageHeight(841.89).setMarginTop(34).setMarginBottom(34).setMarginLeft(40).setMarginRight(40);
    var awal = body.getParagraphs()[0];
    var info = susunLaporan_(body, d);
    try { awal.removeFromParent(); } catch (e) { /* paragraf terakhir tidak bisa dibuang */ }
    try {
      var kaki = doc.addFooter();
      var pk = kaki.getParagraphs().length ? kaki.getParagraphs()[0] : kaki.appendParagraph(' ');
      pk.setText(NAMA_USAHA + '  ·  ' + info.jenisDok + '  ·  ' + info.noLap + '        Rahasia. Hanya untuk klien yang namanya tercantum.');
      gaya_(pk, { ukuran: 7, warna: '#8A8AA0', sesudah: 0 });
    } catch (e) {}
    doc.saveAndClose();
    return berkasDoc.getAs('application/pdf').setName(d.namaFile + '.pdf');
  } finally {
    berkasDoc.setTrashed(true);
  }
}

/** Untuk editor: buat ulang PDF kasus terbaru yang sudah punya laporan (misalnya sesudah tampilan laporan diubah). */
function buatUlangPdfTerbaru() {
  hanyaDariEditor_();
  var sh = sheetKasus_(), c = kolom_(sh), v = sh.getDataRange().getValues();
  for (var i = v.length - 1; i >= 1; i--) {
    if (v[i][c['Laporan PDF']]) {
      aksiBuatUlangPdf_(i + 1);
      Logger.log('PDF dibuat ulang untuk ' + v[i][c['Nomor kasus']] + ': ' + sh.getRange(i + 1, c['Laporan PDF'] + 1).getValue());
      return;
    }
  }
  Logger.log('Belum ada kasus yang punya laporan.');
}
