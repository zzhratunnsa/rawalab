
/* Referensi RAWALAB: daftar pustaka + sumber per topik materi,
   soal evaluasi, dan misi. */

(function () {

    const R = {
        ramsar: ['Ramsar (2016)', 'Ramsar Convention Secretariat. (2016). <i>An Introduction to the Convention on Wetlands</i>. Gland, Swiss: Ramsar Convention Secretariat.'],

        subagyo: ['Subagyo (2006)', 'Subagyo, H. (2006). Lahan rawa pasang surut dan Lahan rawa lebak. Dalam D.A. Suriadikarta dkk. (Eds.), <i>Karakteristik dan Pengelolaan Lahan Rawa</i>. Bogor: Balai Besar Litbang Sumberdaya Lahan Pertanian.'],

        noor07: ['Noor (2007)', 'Noor, M. (2007). <i>Rawa Lebak: Ekologi, Pemanfaatan, dan Pengembangannya</i>. Jakarta: RajaGrafindo Persada.'],

        noor04: ['Noor (2004)', 'Noor, M. (2004). <i>Lahan Rawa: Sifat dan Pengelolaan Tanah Bermasalah Sulfat Masam</i>. Jakarta: RajaGrafindo Persada.'],

        pp57: ['PP 57/2016', 'Peraturan Pemerintah RI Nomor 57 Tahun 2016 tentang Perubahan atas PP Nomor 71 Tahun 2014 tentang Perlindungan dan Pengelolaan Ekosistem Gambut (definisi gambut ≥ 50 cm; kriteria kerusakan: muka air tanah > 0,4 m di bawah permukaan gambut).'],

        unep: ['UNEP (2022)', 'UNEP. (2022). <i>Global Peatlands Assessment: The State of the World’s Peatlands</i>. Nairobi: United Nations Environment Programme.'],

        joosten: ['Joosten dkk. (2012)', 'Joosten, H., Tapio-Biström, M.-L., & Tol, S. (Eds.). (2012). <i>Peatlands – Guidance for Climate Change Mitigation through Conservation, Rehabilitation and Sustainable Use</i>. Roma: FAO & Wetlands International.'],

        pm32: ['Permen LHK P.32/2016', 'Peraturan Menteri LHK Nomor P.32/MENLHK/SETJEN/KUM.1/3/2016 tentang Pengendalian Kebakaran Hutan dan Lahan (cek pasal tentang Masyarakat Peduli Api).'],

        brg: ['Perpres 1/2016', 'Peraturan Presiden RI Nomor 1 Tahun 2016 tentang Badan Restorasi Gambut (kemudian diperbarui dengan Perpres 120/2020 tentang BRGM).'],

        effendi: ['Effendi (2003)', 'Effendi, H. (2003). <i>Telaah Kualitas Air bagi Pengelolaan Sumber Daya dan Lingkungan Perairan</i>. Yogyakarta: Kanisius.'],

        uu5: ['UU 5/1990 jo. UU 32/2024', 'Undang-Undang RI Nomor 5 Tahun 1990 tentang Konservasi Sumber Daya Alam Hayati dan Ekosistemnya, sebagaimana diubah dengan UU Nomor 32 Tahun 2024.'],

        ipa7: ['Ramsar Handbook 1 (2016)', 'Ramsar Convention Secretariat. (2016). <i>An Introduction to the Convention on Wetlands</i>. Ramsar Handbooks, 5th edition. <a href="https://www.ramsar.org/sites/default/files/documents/library/handbook1_5ed_introductiontoconvention_e.pdf" target="_blank" rel="noopener">Buka/unduh PDF resmi</a>.'],

        ipa9: ['Ramsar Handbook 17 (2010)', 'Ramsar Convention Secretariat. (2010). <i>Designating Ramsar Sites: Strategic Framework and Guidelines for the Future Development of the List of Wetlands of International Importance</i>. Ramsar Handbooks, 4th edition, volume 17. <a href="https://www.ramsar.org/sites/default/files/documents/pdf/lib/hbk4-17.pdf" target="_blank" rel="noopener">Buka/unduh PDF resmi</a>.'],

        iucn: ['IUCN Red List', 'IUCN. <i>The IUCN Red List of Threatened Species: Nasalis larvatus (bekantan)</i>. iucnredlist.org (cek status terbaru saat diakses).']
    };


    // Sumber untuk 7 materi
    const L = [
        ['ramsar', 'subagyo', 'noor07'],
        ['unep', 'joosten', 'ramsar'],
        ['pp57', 'pm32', 'brg', 'unep'],
        ['effendi', 'noor04'],
        ['uu5', 'iucn'],
        ['joosten', 'brg', 'pp57', 'pm32'],
        ['subagyo', 'noor07']
    ];


    // Sumber untuk misi
    const M = [
        ['pm32', 'pp57'],
        ['pm32', 'pp57'],
        ['effendi'],
        ['effendi'],
        ['uu5', 'iucn'],
        ['uu5', 'iucn'],
        ['joosten', 'brg', 'pp57'],
        ['joosten', 'brg'],
        ['noor04', 'pp57']
    ];


    // Mengambil sumber secara aman
    function getRefs(data) {
        if (Array.isArray(data)) {
            return data.filter(id => R[id]);
        }

        if (typeof data === 'string' && R[data]) {
            return [data];
        }

        return [];
    }


    // Membuat tampilan sumber
    function tag(ids0) {

        const ids = [...new Set([
            ...getRefs(ids0),
            'ipa9'
        ])];

        return `
            <div class="srcLine">
                📚 <b>Sumber:</b>
                ${ids.map(i => R[i][0]).join('; ')}
                <a href="#referensi">(daftar pustaka)</a>
            </div>
        `;
    }


    // Menambahkan sumber tanpa duplikasi
    function add(el, ids) {

        if (!el) return;

        if (el.querySelector('.srcLine')) return;

        el.insertAdjacentHTML('beforeend', tag(ids));
    }


    // Mengubah nama topik menjadi indeks materi
    function getLessonRefs(topic) {

        if (Number.isInteger(topic)) {
            return L[topic] || [];
        }

        if (typeof topic === 'string') {

            const found = typeof LESSONS !== 'undefined'
                ? LESSONS.findIndex(item => item.t === topic)
                : -1;

            if (found >= 0) {
                return L[found] || [];
            }
        }

        return [];
    }


    // Sumber pada materi
    if (typeof lessonRender === 'function') {

        const _lr = lessonRender;

        lessonRender = function () {

            _lr();

            const panel = document.getElementById('lessonPanel');

            add(panel, L[cur] || []);

        };

        lessonRender();
    }


    // Sumber pada pembahasan misi
    if (typeof choose === 'function') {

        const _ch = choose;

        choose = function (i) {

            _ch(i);

            // Periksa indeks misi sebelum mengambil sumber.
            const missionIndex =
                typeof index !== 'undefined' &&
                Number.isInteger(index)
                    ? index
                    : -1;

            add(
                document.getElementById('feedback'),
                M[missionIndex] || []
            );

        };
    }


    // Sumber pada pembahasan evaluasi
    if (typeof evalPick === 'function') {

        const _ep = evalPick;

        evalPick = function (i) {

            _ep(i);

            const question = E && E.l && E.l[E.i];

            add(
                document.getElementById('evalFb'),
                question ? getLessonRefs(question.t) : []
            );

        };
    }


    // Sumber pada daftar jawaban yang salah
    if (typeof evalEnd === 'function') {

        const _ee = evalEnd;

        evalEnd = function () {

            _ee();

            if (!E || !Array.isArray(E.l)) return;

            const wrong = E.l.filter(q => {
                return q.o && q.o[q.a] && !q.o[q.a][1];
            });

            document
                .querySelectorAll('.reviewList details')
                .forEach((d, k) => {

                    const question = wrong[k];

                    if (!question) return;

                    add(d, getLessonRefs(question.t));

                });

        };
    }


    // Membuat daftar pustaka
    const sec = document.createElement('section');

    sec.className = 'refSection';
    sec.id = 'referensi';

    sec.innerHTML = `
        <div class="sectionHead">
            <span class="eyebrow">DAFTAR PUSTAKA</span>

            <h2>Referensi materi, soal, dan misi.</h2>

            <p>
                Sumber berikut menjadi rujukan isi media ini.
                Pemetaan per topik tampil di bagian “Sumber” pada materi,
                pembahasan soal, dan umpan balik misi.
            </p>
        </div>

        <ol class="refList">
            ${Object.values(R).map(r => `<li>${r[1]}</li>`).join('')}
        </ol>

        <p class="refNote">
            Catatan: nilai indikator pada simulasi adalah ilustrasi
            pembelajaran, bukan data terukur, sehingga tidak bersumber
            dari referensi di atas.
        </p>
    `;


    // Memasukkan daftar pustaka ke halaman
    const closing = document.querySelector('section.closing');

    if (closing) {
        closing.before(sec);
    } else {
        document.querySelector('main')?.appendChild(sec);
    }


    // Menambahkan menu Referensi
    const nav = document.querySelector('header nav');

    if (nav && !document.getElementById('navReferensi')) {

        const a = document.createElement('a');

        a.href = '#referensi';
        a.id = 'navReferensi';
        a.textContent = 'Referensi';

        nav.insertBefore(a, nav.querySelector('.navbtn'));

    }

})();
