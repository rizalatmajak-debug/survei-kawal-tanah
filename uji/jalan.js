const m=require('./mock.js');const vm=require('vm');
const ctx=vm.createContext(m.ctx);vm.runInContext(m.src,ctx);
const ok=(c,msg)=>{console.log((c?'LULUS ':'GAGAL ')+msg);if(!c)process.exitCode=1};
ctx.pasang();
ok(m.triggers.length===5,'pemicu dibuat: '+m.triggers.join(','));
// navigasi form survei
const items=m.fSurvei.items;const paket=items.find(i=>i.title==='Paket kasus ini');
ok(paket.choices.length===3 && paket.choices[0].p.title==='Kesimpulan Cek Cepat' && paket.choices[1].p.title.startsWith('Uji Tuntas'),'cabang paket benar');
ok(items.find(i=>i.title.startsWith('Uji Tuntas:')).goto==='SUBMIT','halaman Cek Cepat langsung kirim');
const intake=(nama,kec,paketTxt,rencana)=>({'Nama lengkap (sesuai KTP)':nama,'Nomor WhatsApp':'0812 3456 7890','Tinggal di kota/kabupaten mana sekarang?':'Medan',
 'Apakah Anda bisa datang sendiri ke lokasi tanah?':'Tidak bisa (saya di perantauan)','Kecamatan letak tanah':kec,'Nama desa / kelurahan':'Sihite',
 'Perkiraan luas tanah (meter persegi)':'400','Harga yang ditawarkan penjual (Rp)':'150.000.000','Tanah ini mau dipakai untuk apa?':'Rumah',
 'Menurut penjual, surat tanahnya apa?':'Sudah ada sertipikat','Nama penjual':'Op. Tua','Dokumen yang sudah ada':['Foto KTP penjual'],
 'Apakah sudah membayar uang muka atau tanda jadi ke penjual?':'Belum','Kapan rencana transaksinya?':rencana,'Paket yang Anda minati':paketTxt,
 'Apa yang paling Anda khawatirkan tentang tanah ini?':'Batas tidak jelas'});
const sh=()=>m.sheet;const H=()=>sh().data[0];const col=n=>H().indexOf(n);const v=(r,n)=>sh().data[r-1][col(n)];
ctx.agenIntake({response:m.resp(intake('Budi','Doloksanggul','Cek Cepat (Rp500–750 ribu): x','1 sampai 4 minggu lagi'))});
ctx.agenIntake({response:m.resp(intake('Sari','Doloksanggul','Kawal Sampai Balik Nama (1%...)','1 sampai 4 minggu lagi'))});
ctx.agenIntake({response:m.resp(intake('Tono','Doloksanggul','Uji Tuntas Lengkap (Rp1,5–2,5 juta): x','1 sampai 4 minggu lagi'))});
ctx.agenIntake({response:m.resp(intake('Lia','Pakkat','Uji Tuntas Lengkap: x','Kurang dari 1 minggu lagi'))});
ok(v(2,'Nomor kasus')==='KT-'+new Date().getFullYear()+'-001' && v(5,'Nomor kasus').endsWith('-004'),'nomor kasus urut');
ok(v(2,'Paket')==='Cek Cepat'&&v(3,'Paket')==='Kawal','paket terbaca');
ok(/Foto sertipikat/.test(v(2,'Dokumen kurang'))&&/PBB/.test(v(2,'Dokumen kurang'))&&!/KTP/.test(v(2,'Dokumen kurang')),'dokumen kurang: '+v(2,'Dokumen kurang').replace(/\n/g,'; '));
ok(/riwayat/i.test(v(3,'Dokumen kurang')),'Kawal butuh surat riwayat');
for(let r=2;r<=5;r++)console.log('   ',v(r,'Nama klien'),v(r,'Kecamatan'),ctx.formatTgl_(v(r,'Jadwal survei')),v(r,'Status'));
const tgl=r=>m.ctx.Utilities.formatDate(v(r,'Jadwal survei'),'','yyyy-MM-dd');
ok(tgl(2)===tgl(3)&&tgl(4)!==tgl(2),'maks 2 per hari, kecamatan sama dikumpulkan');
ok(tgl(5)<=tgl(2),'kasus mendesak dijadwalkan lebih cepat');
ok(new Set([2,3,4,5].map(r=>m.ctx.Utilities.formatDate(v(r,'Jadwal survei'),'','u'))).has('7')===false,'tidak ada hari Minggu');
ok(m.mails.length===4 && /\[MENDESAK\]/.test(m.mails[3].sub),'email ke mitra, kasus mendesak ditandai');
ok(/Horas Bapak\/Ibu Budi/.test(decodeURIComponent(v(2,'Pesan WA klien (awal)')))&&/wa\.me\/62812/.test(v(2,'Pesan WA klien (awal)')),'tautan WA awal');
ok(m.fSurvei.items.find(i=>i.title==='Nomor kasus').choices.length===4,'daftar kasus di form survei');
// geser jadwal di Calendar
const ev=m.events[v(2,'ID acara')];ev.setTime(new Date(ev.getStartTime().getTime()+86400000));ctx.sinkronJadwal();
ok(v(2,'Jadwal survei').getTime()===ev.getStartTime().getTime() && /digeser/.test(v(2,'Catatan sistem')),'sinkron Calendar ke Sheet');
// foto di folder kasus Budi
const folderBudi=m.files[ctx.idDariUrl_(v(2,'Folder kasus'))];
['F2 patok timur.jpg','F1 patok barat.jpg','F10 jalan.jpg'].forEach(n=>{const F=m.files[ctx.idDariUrl_(v(2,'Folder kasus'))];const f=Object.create(null);});
const mkFile=(n)=>new m.File(n,'image/jpeg',folderBudi);
['F2 patok timur.jpg','F1 patok barat.jpg','F10 jalan.jpg'].forEach(mkFile);
// survei: Cek Cepat bertentangan
const survei={'Nomor kasus':v(2,'Nomor kasus')+' · Budi · Sihite','Tanggal survei':'2026-12-18','Patok batas':'Tidak ada patok','Batas dibanding keterangan penjual':'Sesuai',
 'Pengakuan tetangga batas':'Semua tetangga mengakui batas','Penguasaan tanah sekarang':'Kosong atau dikuasai penjual','Kondisi surat tanah':'Sertipikat asli dilihat, nama dan data cocok dengan penjual',
 'PBB':'Ada tunggakan','Pertimbangan hukum sederhana':['Ada tunggakan PBB, sebaiknya dilunasi penjual sebelum transaksi'],'Paket kasus ini':'Cek Cepat','Kesimpulan Cek Cepat':'Lanjut','Alasan kesimpulan (Cek Cepat)':'Surat cocok.'};
m.responses.survei.push(m.resp(survei));ctx.agenOlahData({response:m.resp(survei)});
ok(v(2,'Status')==='Perlu dicek ulang' && /Patok tidak ada/.test(v(2,'Catatan sistem')),'isian bertentangan terdeteksi');
survei['Kesimpulan Cek Cepat']='Hati-hati';survei['Alasan kesimpulan (Cek Cepat)']='Patok tidak ada dan PBB menunggak.';
m.responses.survei.push(m.resp(survei));ctx.agenOlahData({response:m.resp(survei)});
ok(v(2,'Status')==='Perlu diperiksa','isi ulang survei -> Perlu diperiksa');
const html1=m.laporanHtml(v(2,'Laporan PDF'));const isi=m.teksHtml(html1);
ok(!/\{\{/.test(isi),'semua isian templat terganti');
ok(/HATI-HATI/.test(isi)&&/Tunda uang muka/.test(isi)&&/Tunggakan PBB/.test(isi),'kesimpulan, saran, pertimbangan masuk');
const imgs=m.fotoHtml(html1);ok(imgs.length===3&&/F1 patok/.test(imgs[0])&&/F10/.test(imgs[2]),'foto urut F1, F2, F10');
ok(!/Riwayat dan status tanah/.test(isi),'templat Cek Cepat tanpa bagian Uji Tuntas');
const pdfs=folderBudi._files().filter(f=>f.mime==='application/pdf');ok(pdfs.length===1,'PDF lama dibuang, tinggal 1');
console.log('\n----- isi laporan Cek Cepat (mock) -----\n'+isi.split('\n').slice(0,40).join('\n')+'\n-----');
// Terkirim sebelum disetujui -> ditolak
const edit=(r,name,val)=>{sh().data[r-1][col(name)]=val;ctx.saatSheetDiedit({range:sh().getRange(r,col(name)+1)})};
edit(2,'Terkirim',true);ok(v(2,'Terkirim')===false,'Terkirim ditolak sebelum Disetujui');
edit(2,'Disetujui',true);ok(v(2,'Status')==='Siap dikirim'&&/Kirim laporan/.test(v(2,'Kirim WA'))&&!m.files[ctx.idDariUrl_(v(2,'Laporan PDF'))].shared&&!/drive/.test(decodeURIComponent(v(2,'Kirim WA'))),'Disetujui (bawaan Lampiran PDF) -> PDF TIDAK dibagikan, pesan tanpa tautan Drive');
ok(m.mails.some(x=>/siap diperiksa/.test(x.sub)),'email laporan ke mitra');
edit(2,'Terkirim',true);ok(v(2,'Status')==='Selesai','Cek Cepat selesai');
// Kawal (Sari, baris 3)
const s2=Object.assign({},survei,{'Nomor kasus':v(3,'Nomor kasus')+' · Sari','Patok batas':'Ada di semua sudut','PBB':'Atas nama penjual dan lunas','Paket kasus ini':'Kawal',
 'Riwayat tanah':'Warisan 1990','Keterangan kepala desa':'Tidak ada sengketa','Kawasan hutan':'Di dalam kawasan hutan','Tanah adat atau marga':'Bukan tanah adat/marga',
 'Ahli waris dan suami/istri penjual':'Tidak berlaku','Kesimpulan Uji Tuntas':'Aman','Alasan kesimpulan (Uji Tuntas)':'ok'});
m.responses.survei.push(m.resp(s2));ctx.agenOlahData({response:m.resp(s2)});
ok(v(3,'Status')==='Perlu dicek ulang'&&/kawasan hutan/.test(v(3,'Catatan sistem')),'Uji Tuntas: hutan + Aman ditandai');
s2['Kawasan hutan']='Di luar kawasan hutan';s2['Kesimpulan Uji Tuntas']='Aman dengan syarat';s2['Syarat sebelum membeli']='Ukur ulang\nPersetujuan istri';
m.responses.survei.push(m.resp(s2));ctx.agenOlahData({response:m.resp(s2)});
const isi2=m.teksHtml(m.laporanHtml(v(3,'Laporan PDF')));
ok(v(3,'Status')==='Perlu diperiksa'&&/Riwayat tanah/.test(isi2)&&/Tanah adat/.test(isi2)&&/Dasar hukum/.test(isi2)&&/Warisan 1990/.test(isi2)&&/Syarat sebelum pembayaran.*Ukur ulang.*Persetujuan istri/.test(isi2),'laporan Uji Tuntas untuk Kawal');
edit(3,'Disetujui',true);const nEv=Object.keys(m.events).length;edit(3,'Terkirim',true);
ok(v(3,'Status')==='Kawal berjalan'&&Object.keys(m.events).length===nEv+3,'Kawal: 3 tahap masuk Calendar');
edit(3,'Kawal: pajak',true);edit(3,'Kawal: akta PPAT',true);edit(3,'Kawal: balik nama',true);
const isi3=m.teksHtml(m.laporanHtml(v(3,'Laporan PDF')));
ok(v(3,'Status')==='Perlu diperiksa'&&v(3,'Jenis laporan')==='Akhir'&&/Laporan Akhir/.test(isi3)&&!/(^|\n)- \|/.test(isi3.split('Kronologi pendampingan')[1].split('Dokumen yang diserahkan')[0]),'laporan akhir Kawal dengan tanggal tahap');
edit(3,'Disetujui',true);ok(/laporan akhir/.test(decodeURIComponent(v(3,'Kirim WA'))),'pesan WA laporan akhir');
edit(3,'Terkirim',true);ok(v(3,'Status')==='Selesai','Kawal selesai');
// Aksi
edit(4,'Aksi','Jadwalkan ulang survei');ok(v(4,'Aksi')===''&&/Dijadwalkan ulang/.test(v(4,'Catatan sistem')),'Aksi jadwal ulang');
ctx.kirimJadwalHarian();console.log('email terakhir:',m.mails.at(-1).sub);
