
const g = id => document.getElementById(id);

const sh = a => a
    .map(x => [Math.random(), x])
    .sort((p, q) => p[0] - q[0])
    .map(x => x[1]);

const LESSONS = [
{
    i:'🌊',t:'Konsep & Jenis',tag:'DASAR',
    intro:'Lahan basah adalah wilayah yang tergenang atau jenuh air, permanen maupun musiman, sehingga membentuk tanah, tumbuhan, dan satwa yang khas. Konvensi Ramsar (1971) mengakui rawa, gambut, danau, sungai, mangrove, hingga sawah sebagai lahan basah.',
    pts:[
        ['Rawa pasang surut','Dipengaruhi pasang-surut sungai/laut. Banyak ditemui di dataran rendah Kalimantan dan Sumatra dan sering dimanfaatkan untuk padi.'],
        ['Rawa lebak','Tergenang karena luapan sungai atau hujan, tanpa pengaruh pasang-surut langsung. Genangan tinggi saat hujan dan surut saat kemarau.'],
        ['Gambut','Tanah dari timbunan sisa tumbuhan yang tidak terurai sempurna karena jenuh air. Di Indonesia disebut gambut bila tebalnya sekitar ≥ 50 cm.'],
        ['Mangrove & pesisir','Hutan di zona pasang-surut air payau; menahan abrasi dan menjadi tempat asuhan ikan dan udang.'],
        ['Buatan manusia','Sawah, tambak, dan waduk juga termasuk lahan basah, sehingga pengelolaannya ikut menentukan kesehatan ekosistem.']
    ],
    fact:'Banjarmasin dijuluki Kota Seribu Sungai. Hari Lahan Basah Sedunia diperingati setiap 2 Februari.',
    key:'Ciri lahan basah ditentukan oleh air: berapa lama tergenang, dari mana sumbernya, dan bagaimana kualitasnya.'
},
{
    i:'💧',t:'Fungsi & Manfaat',tag:'JASA EKOSISTEM',
    intro:'Lahan basah memberi manfaat yang sering tidak terlihat sampai ekosistemnya rusak. Manfaat ini disebut jasa ekosistem.',
    pts:[
        ['Pengatur air','Bekerja seperti spons: menyerap air saat hujan dan melepasnya perlahan saat kemarau, sehingga mengurangi risiko banjir dan kekeringan.'],
        ['Penyaring alami','Vegetasi dan tanah menahan sedimen serta menyerap sebagian nutrien. Kemampuannya terbatas bila beban pencemar terlalu besar.'],
        ['Penyimpan karbon','Gambut menyimpan karbon dalam jumlah besar. Bila dikeringkan atau terbakar, karbon dilepas sebagai CO₂ dan memperparah perubahan iklim.'],
        ['Habitat','Tempat mencari makan, berlindung, dan berkembang biak bagi ikan, burung air, dan primata.'],
        ['Penghidupan','Sumber ikan gabus dan betok, purun untuk anyaman, padi, serta jalur transportasi dan budaya masyarakat.']
    ],
    fact:'Gambut hanya menutupi sekitar 3% daratan dunia, tetapi menyimpan karbon lebih banyak daripada seluruh hutan dunia digabungkan.',
    key:'Merusak lahan basah berarti kehilangan banyak fungsi sekaligus: air, iklim, pangan, dan keanekaragaman hayati.'
},
{
    i:'🔥',t:'Gambut & Kebakaran',tag:'ANCAMAN',
    intro:'Kebakaran gambut berbeda dari kebakaran hutan biasa. Api dapat membara di bawah permukaan, sulit dipadamkan, dan menghasilkan asap pekat selama berhari-hari hingga berminggu-minggu.',
    pts:[
        ['Penyebab','Kanal yang mengeringkan gambut, pembukaan lahan dengan membakar, dan kemarau panjang (misalnya saat El Niño). Sebagian besar kebakaran dipicu aktivitas manusia.'],
        ['Dampak','Gangguan pernapasan (ISPA), jarak pandang turun, emisi karbon besar, habitat hilang, dan kerugian ekonomi.'],
        ['Pencegahan','Jaga gambut tetap basah (muka air lebih dalam dari 40 cm di bawah permukaan dianggap rusak), sekat kanal, patroli, dan pelaporan dini.'],
        ['Respons warga','Laporkan lokasi, jauhi area berbahaya, ikuti arahan petugas, dan jangan memadamkan api besar sendirian. Gunakan masker saat berasap.']
    ],
    fact:'Kebakaran lahan 2015 menjadi salah satu episode asap terparah di Asia Tenggara dan mendorong dibentuknya Badan Restorasi Gambut (BRG) pada 2016.',
    key:'Mencegah lebih murah dan lebih aman daripada memadamkan. Kunci pencegahannya adalah menjaga gambut tetap basah.'
},
{
    i:'🧪',t:'Air & Pencemaran',tag:'KUALITAS AIR',
    intro:'Air adalah penentu utama kesehatan lahan basah. Pencemaran mengubah kualitas air dan dampaknya merambat ke seluruh rantai makanan.',
    pts:[
        ['Sumber pencemar','Sampah plastik dan rumah tangga, limbah cair domestik/industri, pupuk dan pestisida, serta tumpahan minyak dari perahu atau kapal.'],
        ['Eutrofikasi (ledakan alga)','Nutrien berlebih memicu ledakan alga dan gulma air. Saat membusuk, oksigen terlarut turun dan ikan dapat mati.'],
        ['Indikator sederhana','Kekeruhan, warna, bau, pH, oksigen terlarut (DO), dan keberadaan ikan atau serangga air sebagai bioindikator.'],
        ['Penanganan','Kurangi dari sumber, pilah sampah, olah limbah, dokumentasikan dengan aman, lalu laporkan. Bersih-bersih saja tidak cukup bila sumbernya masih ada.']
    ],
    fact:'Di rawa pasang surut, pengeringan berlebihan dapat membuka lapisan pirit tanah sulfat masam. Pirit teroksidasi dan membuat air menjadi sangat asam.',
    key:'Pembersihan mengobati gejala, penelusuran sumber pencemar mengobati penyebab. Keduanya perlu dilakukan.'
},
{
    i:'🦜',t:'Biodiversitas & Satwa',tag:'KEANEKARAGAMAN',
    intro:'Flora dan fauna lahan basah saling bergantung. Hilangnya satu unsur, misalnya vegetasi tepi sungai, dapat mengurangi pakan dan tempat berlindung banyak spesies.',
    pts:[
        ['Flora khas','Galam, purun, bakung, dan vegetasi riparian yang menahan tanah serta menjadi pakan dan tempat berlindung satwa.'],
        ['Fauna khas','Bekantan, ikan gabus, betok, dan sepat rawa, serta burung air seperti bangau yang mencari makan di perairan dangkal.'],
        ['Saling bergantung','Vegetasi menjadi pakan dan naungan, ikan menjadi pakan burung, dan satwa membantu penyebaran biji. Rantai ini rapuh bila habitat terfragmentasi.'],
        ['Satwa dekat permukiman','Biasanya tanda habitat menyusut. Jaga jarak, jangan memberi makan, jangan mengepung, dan hubungi BKSDA atau penyelamat satwa.']
    ],
    fact:'Bekantan (Nasalis larvatus) adalah primata endemik Kalimantan berstatus Endangered (IUCN) dan menjadi fauna identitas Kalimantan Selatan.',
    key:'Melindungi satwa berarti melindungi habitatnya, bukan hanya memindahkan individu satwa.'
},
{
    i:'🌱',t:'Pemulihan & Peran Warga',tag:'SOLUSI',
    intro:'Memulihkan lahan basah bukan sekadar menanam pohon. Prosesnya harus memperbaiki kondisi air, memilih vegetasi yang sesuai, dan melibatkan warga.',
    pts:[
        ['Pendekatan 3R','Rewetting (pembasahan, misalnya sekat kanal), Revegetasi (tanam jenis lokal), dan Revitalisasi mata pencaharian warga.'],
        ['Paludikultur (bertani di gambut tanpa mengeringkannya)','Budidaya tanaman yang toleran air tanpa mengeringkan gambut, agar warga tetap memperoleh penghasilan.'],
        ['Langkah berurutan','Kenali penyebab kerusakan, pulihkan air, pilih vegetasi lokal, lalu rawat dan pantau.'],
        ['Indikator berhasil','Muka air, tutupan vegetasi, tingkat hidup tanaman, jumlah titik api, kualitas air, dan kesejahteraan warga.'],
        ['Kesalahan umum','Menanam monokultur tanpa memperbaiki air, atau menanam lalu meninggalkannya tanpa perawatan.']
    ],
    fact:'Masyarakat Peduli Api (MPA) adalah kelompok warga terlatih yang membantu pencegahan serta penanganan awal kebakaran.',
    key:'Pemulihan yang berhasil memadukan sains (air dan vegetasi) dengan kesepakatan warga.'
}
];

let cur = 0;

let seen = new Set(
    JSON.parse(localStorage.getItem('rawalab_seen_lessons') || '[]')
);

// Menyimpan progres materi ke Laravel
function saveLessonProgress() {
    localStorage.setItem(
        'rawalab_seen_lessons',
        JSON.stringify([...seen])
    );

    if (typeof window.saveRawalabProgress === 'function') {
        window.saveRawalabProgress();
    }

    if (typeof window.refreshLearningDashboard === 'function') {
        window.refreshLearningDashboard();
    }
}

// Menerima progres materi dari database Laravel
window.applyServerProgress = function(data) {
    if (!data) return;

    seen = new Set(data.seen_lessons || []);

    localStorage.setItem(
        'rawalab_seen_lessons',
        JSON.stringify([...seen])
    );

    lessonRender();

    if (typeof window.refreshLearningDashboard === 'function') {
        window.refreshLearningDashboard();
    }
};

// Navigasi materi
function openLesson(i, scroll) {
    if (i < 0 || i >= LESSONS.length) return;

    cur = i;
    lessonRender();

    if (scroll) {
        g('lessonTabs').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Render materi
function lessonRender() {
    if (!seen.has(cur)) {
        const c = cur;

        clearTimeout(window._lt);

        window._lt = setTimeout(() => {
            if (cur !== c || seen.has(c)) return;

            seen.add(c);

            saveLessonProgress();
            lessonRender();

        }, 8000);
    }

    if (typeof refreshLearningDashboard === 'function') {
        refreshLearningDashboard();
    }

    const l = LESSONS[cur];
    const last = cur === LESSONS.length - 1;

    g('lessonTabs').innerHTML = LESSONS.map((x, i) => `
        <button class="ltab${i === cur ? ' on' : ''}" onclick="openLesson(${i})">
            <span>${x.i}</span>
            <b>${i + 1}. ${x.t}</b>
            ${seen.has(i) && i !== cur ? '<em>✓</em>' : ''}
        </button>
    `).join('');

    g('lessonProg').innerHTML = `
        <span>${seen.size} dari ${LESSONS.length} topik dibaca</span>
        <div class="progressTrack">
            <i style="width:${seen.size / LESSONS.length * 100}%"></i>
        </div>
    `;

    g('lessonPanel').innerHTML = `
        <div class="lpHead">
            <div class="lessonIcon">${l.i}</div>
            <div>
                <span class="eyebrow">TOPIK ${cur + 1} • ${l.tag}</span>
                <h3>${l.t}</h3>
            </div>
        </div>

        <p class="lpIntro">${l.intro}</p>

        <div class="lpPts">
            ${l.pts.map(p => `
                <div>
                    <b>${p[0]}</b>
                    <p>${p[1]}</p>
                </div>
            `).join('')}
        </div>

        <div class="lpFact">
            <b>💡 Tahukah kamu?</b> ${l.fact}
        </div>

        <div class="lpKey">
            <b>Poin yang perlu diingat:</b> ${l.key}
        </div>

        <div class="lpNav">
            <button class="ghost" ${cur ? '' : 'disabled'}
                onclick="openLesson(${cur - 1},1)">
                ← Sebelumnya
            </button>

            ${last
                ? `<button class="primary"
                    onclick="g('game').scrollIntoView({behavior:'smooth'})">
                    Saya siap menjalankan misi →
                   </button>`
                : `<button class="primary"
                    onclick="openLesson(${cur + 1},1)">
                    Topik berikutnya →
                   </button>`
            }
        </div>
    `;
}

// Mulai tampilkan materi
lessonRender();
