/**
 * LAPORAN PDF – KAWAL TANAH
 *
 * Laporan dibuat dari HTML (bukan dari Google Docs) supaya tampilannya sama dengan
 * contoh laporan yang disepakati: kop ungu gelap berlogo K, nomor laporan, ringkasan,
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
    'Ahli waris dan suami/istri penjual': { 'Semua setuju dan bersedia tanda tangan': ['Setuju', 'ok'], 'Sebagian belum setuju': ['Belum semua', 'bad'], 'Tidak berlaku': ['Tidak berlaku', 'ok'] }
  };
  var p = (peta[judul] || {})[nilai];
  return p || [nilai ? 'Lihat catatan' : 'Belum diisi', 'warn'];
}

/** Temuan utama yang tidak "ok", untuk ringkasan. */
function temuanUtama_(s, jenis) {
  var judul = ['Patok batas', 'Batas dibanding keterangan penjual', 'Pengakuan tetangga batas', 'Penguasaan tanah sekarang', 'Kondisi surat tanah', 'PBB'];
  if (jenis !== 'CEK') judul = judul.concat(['Keterangan kepala desa', 'Kawasan hutan', 'Tanah adat atau marga', 'Ahli waris dan suami/istri penjual']);
  var nama = { 'Patok batas': 'Patok batas', 'Batas dibanding keterangan penjual': 'Batas dibanding keterangan penjual', 'Pengakuan tetangga batas': 'Pengakuan tetangga batas',
    'Penguasaan tanah sekarang': 'Penguasaan tanah', 'Kondisi surat tanah': 'Surat tanah', 'PBB': 'PBB', 'Keterangan kepala desa': 'Keterangan kepala desa',
    'Kawasan hutan': 'Kawasan hutan', 'Tanah adat atau marga': 'Tanah adat atau marga', 'Ahli waris dan suami/istri penjual': 'Ahli waris dan suami/istri penjual' };
  var out = [];
  judul.forEach(function (j) {
    var st = statusJawaban_(j, s[j]);
    if (st[1] !== 'ok') out.push([nama[j] + ': ' + (s[j] || 'belum diisi'), st[1] === 'bad' ? ['Tinggi', 'bad'] : ['Sedang', 'warn']]);
  });
  out.sort(function (a, b) { return (a[1][1] === 'bad' ? 0 : 1) - (b[1][1] === 'bad' ? 0 : 1); });
  return out;
}

// ------------------------------------------------------------------ HTML pembantu
function esc_(x) {
  return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function br_(x) { return esc_(x).replace(/\n/g, '<br>'); }
function badge_(st) { return '<span class="st ' + st[1] + '">&#9679; ' + esc_(st[0]) + '</span>'; }
function h2_(n, t) {
  return '<table class="h2"><tr><td class="n">' + n + '</td><td class="t">' + esc_(t) + '</td></tr></table>';
}
function tabel_html_(kepala, baris, lebar) {
  var h = '<table class="tb"><tr>' + kepala.map(function (k, i) {
    return '<th' + (lebar && lebar[i] ? ' style="width:' + lebar[i] + '"' : '') + '>' + esc_(k) + '</th>';
  }).join('') + '</tr>';
  baris.forEach(function (r) { h += '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; });
  return h + '</table>';
}
function kv_(baris) {
  return '<table class="tb kv">' + baris.map(function (r) {
    return '<tr><td class="k">' + esc_(r[0]) + '</td><td>' + r[1] + '</td></tr>';
  }).join('') + '</table>';
}
function verdict_(label, alasan, pilihan, aktif, aksen) {
  var skala = pilihan.map(function (o) {
    return '<td class="' + (o === aktif ? 'on' : 'off') + '">' + esc_(o.toUpperCase()) + '</td><td class="gap"></td>';
  }).join('');
  return '<table class="verdict" bgcolor="' + aksen + '" style="background:' + aksen + '"><tr>' +
    '<td class="lab"><div class="kecil">KESIMPULAN</div><div class="besar">' + esc_(label.toUpperCase()) + '</div></td>' +
    '<td class="txt">' + br_(alasan) + '</td></tr>' +
    '<tr><td colspan="2" class="skala"><table><tr>' + skala + '</tr></table></td></tr></table>';
}
function ttd_(kiri, kanan) {
  var sel = function (x) {
    return '<td class="ttd"><div class="kecil2">' + esc_(x[0]) + '</div><div class="garis"></div><b>' + esc_(x[1]) + '</b><br><span class="kecil2">' + esc_(x[2]) + '</span></td>';
  };
  return '<table class="ttdt"><tr>' + sel(kiri) + '<td style="width:14%"></td>' + sel(kanan) + '</tr></table>';
}

/** Foto lapangan (folder kasus, bukan subfolder) sebagai data URI. kecil=true memakai thumbnail Drive. */
function fotoLaporan_(folder, kecil) {
  var foto = [], it = folder.getFiles();
  while (it.hasNext()) { var f = it.next(); if (/^image\//.test(f.getMimeType())) foto.push(f); }
  foto.sort(function (a, b) { return a.getName().localeCompare(b.getName(), 'id', { numeric: true }); });
  return foto.slice(0, 8).map(function (f) {
    var blob = kecil ? f.getThumbnail() : f.getBlob();
    var m = f.getName().replace(/\.[^.]+$/, '').match(/^(F\d+)\s*(.*)$/);
    return {
      src: 'data:' + (blob.getContentType() || 'image/jpeg') + ';base64,' + Utilities.base64Encode(blob.getBytes()),
      kode: m ? m[1] : '', ket: m ? m[2] : f.getName()
    };
  });
}

function galeri_(foto) {
  if (!foto.length) return '<p class="kecil2">Foto belum diunggah ke folder kasus.</p>';
  var h = '<table class="foto">';
  for (var i = 0; i < foto.length; i += 4) {
    h += '<tr>';
    for (var j = i; j < i + 4; j++) {
      var f = foto[j];
      h += f ? '<td><img src="' + f.src + '" width="150"><div class="cap"><b>' + esc_(f.kode) + '</b> ' + esc_(f.ket) + '</div></td>' : '<td style="border:0"></td>';
    }
    h += '</tr>';
  }
  return h + '</table>';
}

// ------------------------------------------------------------------ CSS (hanya fitur yang didukung konverter PDF Google)
function cssLaporan_(aksen) {
  return 'body{font-family:Arial,Helvetica,sans-serif;font-size:9.5pt;line-height:1.5;color:#1C1B33;margin:0}' +
    '.hero{width:100%;border-collapse:collapse;background:' + GELAP + ';color:#fff}' +
    '.hero td{padding:0;vertical-align:top}.hero .pad{padding:22px 26px 22px 26px}' +
    '.nm{font-weight:bold;font-size:13pt;letter-spacing:1px;color:#fff}.sub{font-size:6.5pt;letter-spacing:3px;color:#9C9AB8}' +
    '.pill{background:' + aksen + ';color:' + GELAP + ';font-size:7.5pt;font-weight:bold;padding:5px 12px;letter-spacing:1px}' +
    '.judul{font-size:24pt;line-height:1.1;font-weight:bold;color:#fff;margin-top:26px}.judul i{font-weight:normal}' +
    '.lead{font-size:10pt;color:#C9C7DE;margin-top:8px}' +
    '.chips{border-collapse:separate;border-spacing:6px 0;margin:16px 0 0 -6px}.chips td{background:#23213F;border:1px solid #3A3860;padding:6px 10px;font-size:7pt;color:#A9A7C6}' +
    '.chips b{display:block;color:#fff;font-size:8.5pt}' +
    '.kontak{font-size:7.2pt;color:#8E8CAB;margin-top:14px}' +
    '.h2{border-collapse:collapse;margin:24px 0 8px 0}.h2 td{vertical-align:middle}.h2 .n{background:' + aksen + ';color:' + GELAP + ';font-weight:bold;font-size:8.5pt;width:22px;height:20px;text-align:center}' +
    '.h2 .t{font-size:13pt;font-weight:bold;color:' + GELAP + ';padding-left:9px}' +
    'h3{font-size:10pt;font-weight:bold;margin:14px 0 6px 0;color:' + GELAP + '}p{margin:5px 0}' +
    '.tb{width:100%;border-collapse:collapse;margin:6px 0;font-size:8.7pt;border:1px solid #E4E2F0}' +
    '.tb th{text-align:left;font-size:6.9pt;letter-spacing:1px;text-transform:uppercase;color:#6B6890;background:#F4F3FB;font-weight:bold;padding:6px 8px;border-bottom:1px solid #E4E2F0}' +
    '.tb td{border-bottom:1px solid #EEEDF6;padding:6px 8px;vertical-align:top}' +
    '.kv .k{width:34%;color:#6B6890;font-weight:bold}' +
    '.verdict{width:100%;border-collapse:collapse;margin-top:14px}.verdict td{vertical-align:middle}' +
    '.verdict .lab{width:30%;padding:16px 16px 10px 18px;color:' + GELAP + '}.verdict .kecil{font-size:6.6pt;font-weight:bold;letter-spacing:2px;color:#3A3956}' +
    '.verdict .besar{font-size:17pt;font-weight:bold;line-height:1.05;margin-top:4px}' +
    '.verdict .txt{padding:14px 18px 10px 0;font-size:9.4pt;color:#14132B}' +
    '.verdict .skala{padding:0 18px 14px 18px}.verdict .skala table{border-collapse:collapse}' +
    '.verdict .on{background:' + GELAP + ';color:#fff;font-size:6.8pt;font-weight:bold;padding:4px 10px;letter-spacing:1px}' +
    '.verdict .off{border:1px solid #6E6C88;color:#4E4C68;font-size:6.8pt;font-weight:bold;padding:3px 9px;letter-spacing:1px}.verdict .gap{width:6px}' +
    '.st{font-size:7.4pt;font-weight:bold;padding:2px 7px;white-space:nowrap}' +
    '.ok{color:#137A35;background:#E3F8E9}.warn{color:#8A5A00;background:#FFF3D6}.bad{color:#B23A1F;background:#FFE6DF}' +
    '.foto{width:100%;border-collapse:separate;border-spacing:6px;margin:4px -6px}.foto td{width:25%;vertical-align:top;border:1px solid #E4E2F0;padding:0}' +
    '.foto img{width:100%;display:block}.cap{font-size:7.2pt;padding:4px 6px;line-height:1.3}' +
    '.box{border:1px solid #E4E2F0;background:#F7F6FC;padding:12px 15px;margin:8px 0}.box.red{background:#FFF3EE;border-color:#FFD6C8}' +
    'ol,ul{margin:5px 0 5px 18px;padding:0}li{margin:4px 0}.legal li{font-size:8.5pt}' +
    '.ttdt{width:100%;border-collapse:collapse;margin-top:24px;font-size:8.8pt}.ttd{width:43%;vertical-align:top}.garis{border-bottom:1px solid #1C1B33;height:60px;margin:4px 0}' +
    '.kecil2{font-size:7.8pt;color:#6B6890}.disc{font-size:7.6pt;color:#4A4868;line-height:1.5}' +
    '.kaki{margin-top:18px;border-top:1px solid #E2E0F0;padding-top:6px;font-size:7pt;color:#8A8AA0}';
}

function kop_(o) {
  var chips = o.chips.map(function (c) { return '<td>' + esc_(c[0]) + '<b>' + esc_(c[1]) + '</b></td>'; }).join('');
  return '<table class="hero" bgcolor="' + GELAP + '"><tr><td class="pad">' +
    '<table style="width:100%;border-collapse:collapse"><tr>' +
    '<td style="width:44px;vertical-align:middle"><img src="data:image/png;base64,' + LOGO_K_PNG + '" width="36" height="41"></td>' +
    '<td style="vertical-align:middle;padding-left:8px"><div class="nm">' + esc_(NAMA_USAHA.toUpperCase()) + '</div><div class="sub">PENDAMPING PEMBELI TANAH · HUMBAHAS</div></td>' +
    '<td style="text-align:right;vertical-align:middle"><span class="pill">' + esc_(o.pill) + '</span></td></tr></table>' +
    '<div class="judul">' + o.judul + '</div><div class="lead">' + esc_(o.lead) + '</div>' +
    '<table class="chips"><tr>' + chips + '</tr></table>' +
    '<div class="kontak">Kabupaten Humbang Hasundutan  ·  WA ' + esc_(o.wa) + '</div>' +
    '</td></tr></table>';
}

function dokumenHtml_(o, isi) {
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + esc_(o.namaFile) + '</title><style>' + cssLaporan_(o.aksen) + '</style></head><body>' +
    kop_(o) + isi +
    '<div class="kaki">' + esc_(NAMA_USAHA) + ' · ' + esc_(o.jenisDok) + ' · ' + esc_(o.noLap) + '<br>Rahasia. Hanya untuk klien yang namanya tercantum.</div>' +
    '</body></html>';
}

// ------------------------------------------------------------------ Isi laporan
/**
 * d: { jenis, nomor, klien, penjual, desa, kecamatan, luas, harga, surat, s (isian survei), pemeriksa, wa, foto, tglLaporan }
 * Mengembalikan HTML lengkap.
 */
function htmlLaporan_(d) {
  var s = d.s || {}, jenis = d.jenis, aksen = AKSEN[jenis];
  var noLap = d.nomor + '/' + KODE_LAP[jenis];
  var objek = 'Tanah' + (d.luas && d.luas !== '-' ? ' ±' + d.luas + ' m²' : '') + ', Desa ' + (d.desa || '-') + ', Kec. ' + (d.kecamatan || '-') + ', Kab. Humbang Hasundutan';
  var tglSurvei = s['Tanggal survei'] ? formatTanggalForm_(s['Tanggal survei']) : '-';
  var paketNama = { CEK: 'Cek Cepat', UJI: 'Uji Tuntas Lengkap', KAWAL: 'Kawal Sampai Balik Nama' }[jenis];
  var ttdPemeriksa = ttd_(['Diperiksa oleh', d.pemeriksa, NAMA_USAHA], ['Disetujui oleh', 'Direktur', NAMA_USAHA]);
  var isi = '';

  if (jenis === 'KAWAL') {
    var langkah = [
      [tglSurvei, 'Pemeriksaan lapangan dan uji tuntas; kesimpulan: ' + (s['Kesimpulan Uji Tuntas'] || s['Kesimpulan Cek Cepat'] || '-'), 'Laporan ' + d.nomor],
      [s.TGL_AJB || '-', 'Akta jual beli ditandatangani di hadapan PPAT', 'Salinan akta jual beli'],
      [s.TGL_PAJAK || '-', 'BPHTB dibayar pembeli dan PPh dibayar penjual', 'SSPD BPHTB, bukti setor PPh'],
      [s.TGL_BALIK_NAMA || '-', 'Pendaftaran peralihan hak (balik nama) di kantor pertanahan selesai', 'Sertipikat atas nama pembeli']
    ];
    isi += h2_(1, 'Ringkasan eksekutif') +
      verdict_('Selesai', 'Pendampingan pembelian ' + objek + ' telah selesai sampai pendaftaran peralihan hak atas nama ' + d.klien + '. Dokumen asli diserahkan kepada pembeli dengan berita acara di bawah.', ['Berjalan', 'Tertunda', 'Selesai'], 'Selesai', aksen) +
      h2_(2, 'Ringkasan transaksi') +
      kv_([['Pembeli (klien)', esc_(d.klien)], ['Penjual', esc_(d.penjual)], ['Objek', esc_(objek)], ['Alas hak awal', esc_(d.surat)], ['Harga', esc_(d.harga)]]) +
      h2_(3, 'Kronologi pendampingan') +
      tabel_html_(['Tanggal', 'Kegiatan', 'Bukti'], langkah.map(function (l) { return [esc_(l[0]), esc_(l[1]), '<span class="kecil2">' + esc_(l[2]) + '</span>']; }), ['18%', '', '30%']) +
      h2_(4, 'Dokumen yang diserahkan') +
      tabel_html_(['No', 'Dokumen', 'Bentuk', 'Diterima'], [
        ['1', 'Sertipikat atas nama pembeli', 'Asli', ''],
        ['2', 'Salinan akta jual beli', 'Salinan resmi PPAT', ''],
        ['3', 'SSPD BPHTB tervalidasi dan bukti setor PPh penjual', 'Asli dan salinan', ''],
        ['4', 'Laporan pemeriksaan ' + esc_(d.nomor) + ' beserta foto patok', 'Cetak dan PDF', '']
      ], ['6%', '', '24%', '14%']) +
      h2_(5, 'Tindak lanjut oleh pemilik baru') +
      '<ol><li>Ajukan perubahan nama wajib pajak PBB ke Bapenda Kabupaten Humbang Hasundutan agar SPPT berikutnya terbit atas nama Anda.</li>' +
      '<li>Simpan sertipikat asli di tempat aman dan simpan salinan digitalnya.</li>' +
      '<li>Pelihara patok batas; pemegang hak wajib memelihara tanda batas tanahnya.</li></ol>' +
      h2_(6, 'Dasar hukum') +
      '<ol class="legal"><li>Peraturan Pemerintah Nomor 24 Tahun 1997 tentang Pendaftaran Tanah, Pasal 17, 37, dan 40.</li>' +
      '<li>Undang-Undang Nomor 1 Tahun 2022 tentang Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah (BPHTB).</li>' +
      '<li>Peraturan Pemerintah Nomor 34 Tahun 2016 tentang PPh atas Penghasilan dari Pengalihan Hak atas Tanah dan/atau Bangunan.</li></ol>' +
      '<div class="box"><p class="disc"><b>Batasan tanggung jawab.</b> Pendampingan mencakup tahap-tahap pada Bagian 3. Lamanya proses di kantor pertanahan dan PPAT di luar kendali kami. Laporan ini bukan pendapat hukum advokat.</p></div>' +
      '<h3>Berita acara serah terima</h3><p>Pada tanggal ______________, dokumen pada Bagian 4 telah diserahkan oleh ' + esc_(NAMA_USAHA) + ' dan diterima dalam keadaan lengkap oleh pembeli.</p>' +
      ttd_(['Yang menyerahkan', 'Direktur', NAMA_USAHA], ['Yang menerima', d.klien, 'Pembeli']);
    return dokumenHtml_({ aksen: aksen, pill: 'PATOK 03 · KAWAL', judul: '<i>Laporan Akhir</i><br>Kawal Sampai Balik Nama',
      lead: 'Kronologi dan serah terima dokumen pendampingan pembelian ' + objek + '.', wa: d.wa, noLap: noLap,
      jenisDok: 'LAPORAN AKHIR PENDAMPINGAN', namaFile: d.namaFile,
      chips: [['No. laporan', noLap], ['Tanggal', d.tglLaporan], ['Klien', d.klien], ['Paket', paketNama], ['Pemeriksaan', tglSurvei]] }, isi);
  }

  var cek = jenis === 'CEK';
  var k = cek ? s['Kesimpulan Cek Cepat'] : s['Kesimpulan Uji Tuntas'];
  var alasan = cek ? s['Alasan kesimpulan (Cek Cepat)'] : s['Alasan kesimpulan (Uji Tuntas)'];
  var catatan = cek ? s['Catatan pemeriksa (Cek Cepat)'] : s['Catatan pemeriksa (Uji Tuntas)'];
  var temuan = temuanUtama_(s, jenis);
  var n = 0;

  // 1. Ringkasan
  isi += h2_(++n, 'Ringkasan eksekutif') +
    verdict_(k || '-', alasan || '-', cek ? PILIHAN['Kesimpulan Cek Cepat'] : PILIHAN['Kesimpulan Uji Tuntas'], k, aksen) +
    '<h3>Temuan utama</h3>' +
    (temuan.length ? tabel_html_(['No', 'Temuan', 'Tingkat risiko'], temuan.map(function (t, i) { return [String(i + 1), esc_(t[0]), badge_(t[1])]; }), ['7%', '', '20%'])
      : '<p>Tidak ditemukan tanda bahaya utama pada hal-hal yang diperiksa.</p>');

  // 2. Ruang lingkup
  var lingkup = cek ? [
    ['Kunjungan ke lokasi tanah satu kali', 'Penelusuran riwayat tanah dan ahli waris'],
    ['Pemeriksaan keberadaan dan posisi patok', 'Pemeriksaan tanah adat, kawasan hutan, dan tata ruang'],
    ['Pemeriksaan kelengkapan surat yang diperlihatkan', 'Penelusuran perkara di pengadilan'],
    ['Pemeriksaan SPPT dan tunggakan PBB', 'Pengukuran resmi bidang tanah'],
    ['Catatan risiko (pertimbangan hukum sederhana)', '']
  ] : [
    ['Kunjungan lapangan, patok, dan titik GPS setiap sudut', 'Pengukuran resmi bidang tanah'],
    ['Pengakuan batas oleh pemilik tanah yang berbatasan', 'Pendapat hukum advokat'],
    ['Kelengkapan surat dan PBB', 'Hal yang tidak diungkapkan para pihak'],
    ['Riwayat tanah, ahli waris, dan keterangan kepala desa', ''],
    ['Tanah adat atau marga dan kawasan hutan', '']
  ];
  isi += h2_(++n, 'Ruang lingkup dan metode') +
    tabel_html_(['Termasuk dalam ' + (cek ? 'Cek Cepat' : 'Uji Tuntas'), 'Tidak termasuk'], lingkup.map(function (r) { return [esc_(r[0]), esc_(r[1])]; }), ['50%', '']) +
    '<p>Pemeriksaan dilakukan pada ' + esc_(tglSurvei) + ' dengan mendatangi lokasi' + (s['Hadir saat survei'] ? ' bersama ' + esc_(s['Hadir saat survei']) : '') +
    ', mengambil foto setiap sudut, dan mencocokkan surat yang diperlihatkan.</p>';

  // 3. Data
  isi += h2_(++n, 'Data permohonan dan objek') +
    kv_([['Pembeli (klien)', esc_(d.klien)], ['Penjual', esc_(d.penjual)], ['Objek', esc_(objek)],
      ['Surat menurut penjual', esc_(d.surat)], ['Harga yang ditawarkan', esc_(d.harga)]]);

  // 4. Tanah dan patok
  var titik = s['Titik patok'] || [];
  isi += h2_(++n, 'Hasil pemeriksaan tanah dan patok') + galeri_(d.foto || []) +
    (d.foto && d.foto.length ? '<p class="kecil2">Gambar 1. Foto lapangan, ' + esc_(tglSurvei) + '. Foto diberi cap waktu dan titik GPS oleh aplikasi.</p>' : '');
  if (titik.length) {
    isi += tabel_html_(['Patok', 'Keberadaan', 'Titik GPS', 'Catatan'], titik.map(function (t) {
      var stt = t.status === 'Ada' ? ['Ada', 'ok'] : /tidak/i.test(t.status || '') ? [t.status, 'bad'] : [t.status || 'Belum dicek', 'warn'];
      var g = typeof t.lat === 'number' ? t.lat.toFixed(6) + ', ' + t.lng.toFixed(6) + (t.akurasi ? ' (±' + Math.round(t.akurasi) + ' m)' : '') : 'tanpa GPS';
      return [esc_(t.sudut), badge_(stt), '<span class="kecil2">' + esc_(g) + '</span>', esc_(t.catatan || '')];
    }), ['16%', '16%', '30%', '']);
    var luas = luasGps_(titik);
    if (luas) isi += '<p class="kecil2">Perkiraan luas dari titik GPS: sekitar ' + angka_(luas) + ' m²' + (d.luas && d.luas !== '-' ? ' (menurut penjual ' + esc_(d.luas) + ' m²)' : '') +
      '. Ini perkiraan kasar dari GPS ponsel, bukan hasil ukur resmi.</p>';
  }
  isi += tabel_html_(['Hal yang diperiksa', 'Hasil', 'Keterangan'],
    ['Patok batas', 'Batas dibanding keterangan penjual', 'Pengakuan tetangga batas', 'Penguasaan tanah sekarang'].map(function (j) {
      return [esc_(j), badge_(statusJawaban_(j, s[j])), esc_(s[j] || '-')];
    }), ['32%', '18%', '']);

  // 5. Surat dan PBB
  isi += h2_(++n, 'Hasil pemeriksaan kelengkapan surat dan PBB') +
    tabel_html_(['Dokumen', 'Status', 'Catatan'], [
      ['Surat tanah', badge_(statusJawaban_('Kondisi surat tanah', s['Kondisi surat tanah'])), esc_(s['Kondisi surat tanah'] || '-')],
      ['SPPT dan bukti bayar PBB', badge_(statusJawaban_('PBB', s['PBB'])), esc_(s['PBB'] || '-')]
    ], ['32%', '18%', '']);

  // 6. Riwayat (Uji Tuntas)
  if (!cek) {
    isi += h2_(++n, 'Riwayat dan status tanah') +
      (s['Riwayat tanah'] ? '<p>' + br_(s['Riwayat tanah']) + '</p>' : '') +
      tabel_html_(['Aspek', 'Hasil', 'Keterangan'], ['Keterangan kepala desa', 'Kawasan hutan', 'Tanah adat atau marga', 'Ahli waris dan suami/istri penjual'].map(function (j) {
        return [esc_(j), badge_(statusJawaban_(j, s[j])), esc_(s[j] || '-')];
      }), ['32%', '18%', '']);
  }

  // Catatan risiko (pertimbangan baku)
  var dipilih = [].concat(s['Pertimbangan hukum sederhana'] || []).filter(String);
  var risiko = dipilih.filter(function (x) { return x !== NASIHAT_BAYAR; });
  isi += h2_(++n, 'Catatan risiko (pertimbangan hukum sederhana)');
  if (risiko.length) {
    isi += tabel_html_(['No', 'Temuan', 'Pertimbangan', 'Dasar hukum', 'Tingkat'], risiko.map(function (x, i) {
      var r = RISIKO_BAKU[x] || [x, x, '–', 'Sedang'];
      var kls = r[3] === 'Tinggi' ? 'bad' : r[3] === 'Aman' ? 'ok' : 'warn';
      return [String(i + 1), esc_(r[0]), esc_(r[1]), '<span class="kecil2">' + esc_(r[2]) + '</span>', badge_([r[3], kls])];
    }), ['5%', '20%', '', '18%', '11%']);
  } else {
    isi += '<p>Tidak ada catatan risiko khusus dari hal-hal yang diperiksa.</p>';
  }

  // Rekomendasi
  var syarat = String(s['Syarat sebelum membeli'] || '').split('\n').map(function (x) { return x.trim(); }).filter(String);
  isi += h2_(++n, 'Rekomendasi');
  if (!cek && syarat.length) {
    isi += '<div class="box red"><b>Syarat sebelum pembayaran</b><ol>' + syarat.map(function (x) { return '<li>' + esc_(x) + '</li>'; }).join('') + '</ol></div>';
  }
  var saran = [saran_(k)];
  if (dipilih.indexOf(NASIHAT_BAYAR) >= 0) saran.unshift('Jangan membayar uang muka sebelum hal-hal pada catatan risiko diselesaikan.');
  isi += '<ol>' + saran.map(function (x) { return '<li>' + esc_(x) + '</li>'; }).join('') + '</ol>';
  if (catatan) isi += '<div class="box"><b>Catatan pemeriksa</b><p>' + br_(catatan) + '</p></div>';

  // Batasan dan tanda tangan
  isi += '<div class="box"><p class="disc"><b>Batasan tanggung jawab.</b> ' + (cek
    ? 'Catatan ini didasarkan pada pemeriksaan lapangan dan dokumen yang diperlihatkan pada tanggal pemeriksaan. Catatan ini bukan hasil pengukuran, bukan pendapat hukum advokat, dan tidak mencakup hal yang tidak diungkapkan para pihak. Tanah adat, kawasan hutan, dan perkara di pengadilan tidak diperiksa dalam paket ini.'
    : 'Laporan ini didasarkan pada pemeriksaan lapangan, dokumen yang diperlihatkan, dan keterangan para pihak pada tanggal pemeriksaan. Titik koordinat diambil dengan GPS ponsel dan bukan hasil pengukuran resmi. Laporan ini bukan pendapat hukum advokat dan tidak menjamin hal yang tidak diungkapkan para pihak.') +
    '</p></div>' + ttdPemeriksa;

  return dokumenHtml_({ aksen: aksen, pill: cek ? 'PATOK 01 · CEK CEPAT' : 'PATOK 02 · UJI TUNTAS',
    judul: (cek ? '<i>Catatan</i> Cek Cepat' : '<i>Laporan</i> Uji Tuntas') + '<br>Tanah di Desa ' + esc_(d.desa || '-'),
    lead: cek ? 'Pemeriksaan awal kondisi tanah, patok, kelengkapan surat, dan PBB sebelum transaksi.'
      : 'Pemeriksaan menyeluruh atas fisik, batas, surat, riwayat, tanah adat, dan kawasan hutan sebelum transaksi.',
    wa: d.wa, noLap: noLap, namaFile: d.namaFile, jenisDok: cek ? 'CATATAN CEK CEPAT' : 'LAPORAN UJI TUNTAS',
    chips: [['No. laporan', noLap], ['Tanggal', d.tglLaporan], ['Klien', d.klien], ['Paket', paketNama], ['Pemeriksaan', tglSurvei]] }, isi);
}

/** HTML -> PDF dengan konverter bawaan Google. Bila foto terlalu besar, ulangi dengan thumbnail. */
function pdfDariHtml_(d, folder) {
  var blob;
  try {
    d.foto = fotoLaporan_(folder, false);
    blob = Utilities.newBlob(htmlLaporan_(d), 'text/html', d.namaFile + '.html').getAs('application/pdf');
  } catch (e) {
    d.foto = fotoLaporan_(folder, true);
    blob = Utilities.newBlob(htmlLaporan_(d), 'text/html', d.namaFile + '.html').getAs('application/pdf');
  }
  return blob.setName(d.namaFile + '.pdf');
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
