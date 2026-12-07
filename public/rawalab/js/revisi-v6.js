
/* RAWALAB V6 - Alur 6 tahap dengan Post-test */
(function(){

const ST=['Mulai','Pre-test','Materi','Misi','Post-test','Hasil'];
const IC=['🏁','📝','📖','🧭','✅','🏆'];

const rd=(k,d)=>{
    try{return JSON.parse(localStorage.getItem(k))??d}
    catch(e){return d}
};

const last=m=>rd('rawalab_learning_history',[])
    .filter(x=>x.details&&x.details.mode===m).pop();

// Enam tahapan utama, termasuk Post-test.
const C=()=>[
    !!rd('rawalab_student_profile',null),
    !!last('Pre-test'),
    rd('rawalab_seen_lessons',[]).length>=LESSONS.length,
    localStorage.getItem('rawalab_misi_done')==='1',
    !!last('Post-test')
];

const gm=()=>false;
const reach=i=>gm()||C().slice(0,i).every(Boolean);

const set=(el,h)=>{
    if(el&&el._h!==h){
        el.innerHTML=h;
        el._h=h;
    }
};

const SEL=[
    ['.hero','#stageMulai'],
    ['#evaluasi'],
    ['#about','#learning'],
    ['#missions','#game'],
    ['#evaluasi'],
    ['#studentPanel','.closing']
];

const ALW=[];
let sg=0;

const BK='https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/';

window.pick12=()=>{
    const I=[0,1,3,4,6];

    return sh(QS.filter(q=>I.includes(q[4]))).slice(0,8)
        .concat(sh(QS.filter(q=>!I.includes(q[4]))).slice(0,4));
};

function go(i,ns){
    if(!reach(i))return;

    sg=i;
    localStorage.setItem('rawalab_stage',i);

    const show=SEL[i].concat(ALW).flatMap(s=>
        [...document.querySelectorAll(s)]
    );

    document.querySelectorAll('main > section').forEach(s=>{
        s.style.display=show.includes(s)?'':'none';
    });

    if(i===1||i===4){
        intro(i===1?'Pre-test':'Post-test');
    }

    if(i===5)hasil();

    bar();

    if(!ns){
        window.scrollTo({top:0,behavior:'smooth'});
    }
}

function intro(m){
    const d=last(m);
    const h=document.querySelector('#evaluasi .sectionHead');
    const pre=m==='Pre-test';

    if(!h)return;

    h.querySelector('.eyebrow').textContent=m.toUpperCase();

    h.querySelector('h2').textContent=
        pre?'Cek pengetahuan awalmu':'Seberapa banyak kamu belajar?';

    h.querySelector('p').textContent=pre
        ?'Tenang, ini bukan ujian. Gunanya agar kamu tahu topik mana yang perlu diperhatikan (ditandai ⭐ di Materi).'
        :'Kerjakan lagi untuk melihat peningkatanmu.';

    if(E&&E.mode===m&&E.i<E.l.length&&!d)return;

    $('evalCard').innerHTML=d
        ?`<div class="result">
            <div class="scenarioIcon">✅</div>
            <h2>${m} selesai</h2>
            <div class="scoreCircle">
                <strong>${d.score}</strong>
                <small>${d.correct} dari ${d.total} benar</small>
            </div>
            <p>Lanjut lewat tombol di bagian bawah.</p>
          </div>`
        :`<div class="result">
            <div class="scenarioIcon">📝</div>
            <h2>${m}</h2>
            <p>15 soal: 12 pilihan ganda dan 3 isian singkat (satu kata). Setiap jawaban langsung dibahas.</p>
            <button class="primary" onclick="evalStart('${m}')">Mulai ${m} →</button>
          </div>`;
}

function hasil(){
    let b=$('cmpBox');

    if(!b){
        b=document.createElement('div');
        b.id='cmpBox';
        b.className='feedback';
        $('studentPanel').prepend(b);
    }

    const a=last('Pre-test');
    const z=last('Post-test');

    b.innerHTML=`<strong>🏆 Hasil belajarmu</strong>
    Pre-test: ${a?a.score:'—'} → Post-test: ${z?z.score:'—'}
    ${a&&z?` (${z.score-a.score>=0?'+':''}${z.score-a.score} poin)`:''}.
    Unduh laporan di bawah dan kirim ke gurumu.`;
}

function bar(){
    const c=C();
    const n=rd('rawalab_seen_lessons',[]).length;

    set($('stepper'),ST.map((s,i)=>
        `<button class="stp${i===sg?' on':''}${i<5&&c[i]?' ok':''}"
        ${reach(i)?'':'disabled'}
        onclick="rwGo(${i})">
        <span>${i<5&&c[i]&&i!==sg?'✓':IC[i]}</span>
        <b>${s}</b>
        </button>`
    ).join(''));

    if(sg>=5){
        set($('stageNext'),'');
        return;
    }

    const hint=[
        'Isi namamu lalu tekan Simpan profil.',
        'Selesaikan Pre-test dulu.',
        `Belum selesai: topik ${LESSONS.map((l,i)=>i+1)
            .filter(i=>!rd('rawalab_seen_lessons',[]).includes(i-1))
            .join(', ')}. Buka tiap topik lalu tekan tombol di bagian bawahnya. (${n}/${LESSONS.length})`,
        `Selesaikan ${missions.length} misi dulu.`,
        'Selesaikan Post-test dulu.'
    ][sg];

    set($('stageNext'),
        `<button class="primary" ${c[sg]||gm()?'':'disabled'}
        onclick="rwGo(${sg+1})">
        Lanjut ke ${ST[sg+1]} →
        </button>
        ${c[sg]?'':`<small>${hint}</small>`}`
    );
}

window.rwGo=go;

const mk=(t,id,cls,h)=>{
    const e=document.createElement(t);
    e.id=id;
    e.className=cls;
    e.innerHTML=h;
    return e;
};

document.querySelector('header').after(
    mk('div','stepper','stepper','')
);

document.querySelector('main').appendChild(
    mk('div','stageNext','stageNext','')
);

const sm=mk('section','stageMulai','refSection',
    '<div class="sectionHead">'+
    '<span class="eyebrow">CARA BELAJAR</span>'+
    '<h2>Enam tahap, satu per satu.</h2>'+
    '<p>Untuk siswa kelas VII SMP. Ikuti tahap bernomor di bagian atas dari kiri ke kanan.</p>'+
    '</div>'+
    '<ol class="howto">'+
    '<li><b>Kenalan dulu.</b> Isi namamu di bawah ini.</li>'+
    '<li><b>Cek, belajar, lalu jalani misi.</b> Pre-test → Materi → Misi.</li>'+
    '<li><b>Ukur hasil belajarmu.</b> Kerjakan Post-test, lalu unduh laporan.</li>'+
    '</ol>'+
    '<div id="profSlot"></div>'
);

document.querySelector('.hero').after(sm);

$('profSlot').appendChild($('profileForm'));

$('profileForm').addEventListener('submit',()=>{
    setTimeout(bar,50);
});

document.querySelector('.targetNote').textContent=
    'Untuk siswa kelas VII SMP (Fase D, Kurikulum Merdeka).';

document.querySelector('.heroBtns').innerHTML=
    '<button class="primary" onclick="document.getElementById(\'stageMulai\').scrollIntoView({behavior:\'smooth\'})">Mulai belajar ↓</button>';

// Navbar asli sengaja tidak diubah agar menu Laravel tetap tersedia.

const cl=document.querySelector('.closing a.linkButton');

if(cl){
    cl.href='#';
    cl.onclick=e=>{
        e.preventDefault();
        go(2);
    };
}

$('glosarium').before(mk('section','bukuSumber','refSection',
    `<div class="sectionHead">
        <span class="eyebrow">BACA DI BUKU</span>
        <h2>Ingin belajar lebih lengkap?</h2>
        <p>Materi di sini hanya ringkasan. Baca buku resmi Kemendikbudristek berikut (gratis). Nomor halaman bisa berbeda antar edisi.</p>
    </div>
    <ul class="bookList">
        <li>📘 <a href="${BK}IPA_BS_KLS_VII_Rev.pdf" target="_blank" rel="noopener">Buku Siswa IPA Kelas VII (edisi revisi)</a>: cari bab tentang ekosistem, subbab “Bagaimana Pengaruh Manusia terhadap Ekosistem?” (sekitar hlm. 177).</li>
        <li>📗 <a href="${BK}IPA-BS-KLS%20VII.pdf" target="_blank" rel="noopener">Buku Siswa IPA Kelas VII (edisi 2021)</a>: lihat daftar isi untuk ekosistem, pencemaran, dan pemanasan global.</li>
        <li>📙 <a href="${BK}IPA_BG_KLS_VII_Rev.pdf" target="_blank" rel="noopener">Buku Panduan Guru IPA Kelas VII</a>: untuk guru pendamping.</li>
    </ul>`
));

const e2=evalEnd;

evalEnd=function(){
    e2();

    document.querySelectorAll('#evalCard .weakBtns').forEach(w=>{
        w.outerHTML='<p>'+
            [...w.children].map(b=>b.textContent).join(', ')+
            '</p>';
    });

    document.querySelectorAll('#evalCard .result > button.primary').forEach(b=>{
        if(/Ulangi/.test(b.textContent))b.remove();
    });

    if(E.mode==='Pre-test'){
        const d=last('Pre-test');

        localStorage.setItem('rawalab_prio',
            JSON.stringify(
                ((d&&d.details.byTopic)||[])
                    .filter(t=>t.correct<t.total)
                    .map(t=>t.topic)
            )
        );
    }

    bar();
};

const EN=[
{
    p:'Apa bedanya sawah, rawa, dan sungai? Apa kesamaannya?',
    viz:'🌧️ hujan → 🌊 genangan → 🌾 tumbuhan khas → 🐟 hewan khas',
    c:['Ciri utama lahan basah ditentukan oleh…',
       ['Air yang menggenangi atau membasahi tanah','Banyaknya gedung','Jenis batu'],
       0,'Air membuat tanah, tumbuhan, dan hewannya khas.']
},
{
    p:'Bayangkan spons dapur. Apa yang terjadi saat basah dan saat diperas?',
    viz:'☔ hujan → 🧽 rawa menyerap → 💧 dilepas pelan saat kemarau',
    c:['Rawa disebut seperti spons karena…',
       ['Menyerap air saat hujan dan melepasnya saat kemarau','Mengubah air menjadi tanah','Menolak air hujan'],
       0,'Itu sebabnya rawa mengurangi banjir dan kekeringan.']
},
{
    p:'Mengapa api di gambut bisa terus menyala walau permukaannya tampak padam?',
    viz:'🏜️ gambut kering → 🔥 api bawah tanah → 🌫️ asap → 😷 sulit bernapas',
    c:['Cara paling mendasar mencegah kebakaran gambut…',
       ['Menjaga gambut tetap basah','Membakar sedikit-sedikit','Menunggu api besar'],
       0,'Gambut yang basah sulit terbakar.']
},
{
    p:'Ikan mati mendadak di sungai. Kira-kira apa penyebabnya?',
    viz:'🗑️ sampah/limbah → 🟢 alga meledak → 🫧 oksigen turun → 🐟 ikan mati',
    c:['Sungai sudah dibersihkan, tetapi air keruh lagi. Langkah tepat?',
       ['Cari dan laporkan sumber pencemarnya','Bersihkan terus tanpa cari sebab','Tutup dengan tanaman'],
       0,'Bersih-bersih mengobati gejala; sumber pencemar harus ditangani.']
},
{
    p:'Apa yang terjadi pada bekantan jika pohon di tepi sungai ditebang?',
    viz:'🌿 vegetasi → 🐒 bekantan → 🐟 ikan → 🦢 burung air',
    c:['Cara terbaik melindungi satwa liar…',
       ['Menjaga habitatnya','Memberinya makanan manusia','Memindahkannya sendiri'],
       0,'Habitat adalah rumah sekaligus sumber pakan satwa.']
},
{
    p:'Kalau kamu menanam 100 pohon di lahan kering lalu pergi, apakah pasti tumbuh?',
    viz:'💧 pulihkan air → 🌱 tanam jenis lokal → 🧹 rawat → 📊 pantau',
    c:['Langkah awal pemulihan lahan basah yang benar…',
       ['Memulihkan kondisi air','Menanam apa saja secepatnya','Meninggalkan lahan setelah menanam'],
       0,'Air dipulihkan dulu, lalu vegetasi, lalu dirawat.']
},
{
    p:'Apa yang ada di sekitar rumahmu yang berhubungan dengan sungai atau rawa?',
    viz:'🛶 sungai → 🌾 padi rawa → 🧺 purun → 🐒 bekantan',
    c:['Purun dimanfaatkan warga sebagai…',
       ['Bahan anyaman','Bahan semen','Pupuk kimia'],
       0,'Purun menjadi penghasilan tanpa mengeringkan lahan.']
}
];

window.mini=(t,k)=>{
    const c=EN[t].c;

    document.querySelectorAll('.miniOpt').forEach(b=>{
        b.disabled=true;

        if(+b.dataset.o===c[2]){
            b.classList.add('correctChoice');
        }else if(+b.dataset.o===k){
            b.classList.add('wrongChoice');
        }
    });

    $('miniFb').textContent=
        (k===c[2]?'✅ Tepat! ':'💡 Belum tepat. ')+c[3];
};

const lr=lessonRender;

lessonRender=function(){
    lr();

    const e=EN[cur];
    const P=$('lessonPanel');

    if(!e)return;

    P.querySelector('.lpIntro').insertAdjacentHTML(
        'beforebegin',
        `<div class="pemantik">🤔 <b>Pikirkan dulu:</b> ${e.p}</div>`
    );

    P.querySelector('.lpIntro').insertAdjacentHTML(
        'afterend',
        `<div class="viz">${e.viz}</div>`
    );

    P.querySelector('.lpKey').insertAdjacentHTML(
        'afterend',
        `<div class="miniQ">
            <b>🎯 Cek cepat:</b> ${e.c[0]}
            <div class="choices">
                ${sh(e.c[1].map((o,j)=>[o,j])).map((x,i)=>
                    `<button class="choice miniOpt" data-o="${x[1]}" onclick="mini(${cur},${x[1]})">
                        <span class="choiceNum">${'ABC'[i]}</span>${x[0]}
                    </button>`
                ).join('')}
            </div>
            <div id="miniFb" class="miniFb"></div>
        </div>`
    );

    P.querySelector('.lpNav').insertAdjacentHTML(
        'beforebegin',
        `<div class="bookLine">📖 Baca juga di <a href="${BK}IPA_BS_KLS_VII_Rev.pdf" target="_blank" rel="noopener">Buku IPA Kelas VII</a> (lihat bab ekosistem pada daftar isi).</div>`
    );

    const pr=rd('rawalab_prio',[]);

    document.querySelectorAll('#lessonTabs .ltab').forEach((b,i)=>{
        if(pr.includes(LESSONS[i].t)){
            b.insertAdjacentHTML('beforeend','<em>⭐</em>');
        }
    });

    const bt=[...P.querySelectorAll('.lpNav .primary')]
        .find(b=>/siap/.test(b.textContent));

    if(bt){
        bt.onclick=()=>{
            if(reach(3)){
                go(3);
            }else{
                bt.textContent='Baca semua topik dulu ya 🙂';
            }
        };
    }
};

lessonRender();

let s=C().findIndex(x=>!x);
if(s<0)s=5;

go(s,true);

setInterval(bar,1000);

})();
