/* RAWALAB V11: fokus SMP kelas IX (Fase D); rujukan Buku IPA Kelas IX Bab 7 dan Bab 5.B; komposisi soal untuk kelas IX. */
(function(){
const BK='https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/';
const P=(n,l)=>sh(QS.filter(q=>q.lv===l)).slice(0,n);
window.pick12=()=>{const l=localStorage.getItem('rawalab_level')||'';return l==='VII'?P(5,1).concat(P(7,2)):l==='IX'?P(5,2).concat(P(7,3)):P(2,1).concat(P(5,2),P(5,3))};
const BP=['Buku IPA Kelas VII, bab ekosistem (pengingat), dan Buku IPA Kelas IX Bab 7 hlm. 159 (pengantar isu lingkungan)','Bab 7.B Pemanasan Global, hlm. 166–169','Bab 7.B Pemanasan Global, hlm. 166–169 (dampak: Gambar 7.4, hlm. 168)','Bab 7.A Kesehatan Lingkungan, hlm. 160–165 (air layak minum, sampah plastik) dan Bab 5.B Asam dan Basa, hlm. 120–129','Buku IPA Kelas VII, bab ekosistem (pengingat), dan Bab 7.A hlm. 160–165','Bab 7, Proyek Akhir Bab (kampanye), hlm. 179, dan Bab 7.B hlm. 166–169','Bab 5.B Asam dan Basa, hlm. 120–129 (penetralan tanah asam: Gambar 5.11, hlm. 123)'];
LESSONS.forEach(l=>{l.tag=String(l.tag).replace('PENGAYAAN • ','')});
const lr=lessonRender;lessonRender=function(){lr();const b=$('lessonPanel').querySelector('.bookLine');if(b)b.innerHTML=`📖 <b>Baca di Buku IPA Kelas IX:</b> ${BP[cur]}.`};
$('bukuSumber').innerHTML=`<div class="sectionHead"><span class="eyebrow">SUMBER TERBUKA</span><h2>Dokumen rujukan lahan basah.</h2><p>Materi RAWALAB merupakan ringkasan pembelajaran. Berikut dokumen PDF dari situs resmi Konvensi Ramsar yang tautannya sudah diperiksa dapat dibuka.</p></div><ul class="bookList"><li>📘 <b>An Introduction to the Convention on Wetlands</b> — Ramsar Handbooks edisi ke-5 (2016). <a class="dl" href="https://www.ramsar.org/sites/default/files/documents/library/handbook1_5ed_introductiontoconvention_e.pdf" target="_blank" rel="noopener">↗ Buka / unduh PDF</a></li><li>📙 <b>Designating Ramsar Sites</b> — Ramsar Handbooks edisi ke-4, Handbook 17 (2010). <a class="dl" href="https://www.ramsar.org/sites/default/files/documents/pdf/lib/hbk4-17.pdf" target="_blank" rel="noopener">↗ Buka / unduh PDF</a></li></ul><p class="bookLine">Dokumen ini merupakan rujukan umum lahan basah, bukan pengganti buku IPA kelas IX atau sumber khusus rawa lebak Kalimantan Selatan. Gunakan bersama bahan ajar lokal yang telah diverifikasi.</p>`;
const t='Untuk siswa SMP kelas IX (Fase D).';
document.querySelector('.targetNote').textContent=t;$('stageMulai').querySelector('.sectionHead p').textContent='Isi namamu, simpan, lalu tekan “Lanjut ke Pre-test”.';
lessonRender();
})();
