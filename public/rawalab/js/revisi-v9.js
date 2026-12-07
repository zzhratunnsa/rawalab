
/* RAWALAB V9: fokus siswa SMP VII-IX; layar Mulai singkat;
   halaman Sumber terpisah; tingkat soal otomatis dari Pre-test;
   materi berbentuk kartu.
*/

(function () {

    const g = k => localStorage.getItem(k);
    const SL = ['bukuSumber', 'glosarium', 'referensi'];

    // Penyesuaian halaman awal
    document.querySelector('.heroStats')?.remove();
    $('stageMulai').querySelector('.howto')?.remove();

    const t = 'Untuk siswa SMP kelas VII–IX. Soal menyesuaikan kemampuanmu.';
    document.querySelector('.targetNote').textContent = t;

    $('stageMulai').querySelector('.sectionHead h2').textContent =
        'Mulai dari namamu';

    $('stageMulai').querySelector('.eyebrow').textContent =
        'SELAMAT DATANG';

    $('stageMulai').querySelector('.sectionHead p').textContent =
        'Isi namamu, simpan, lalu tekan “Lanjut ke Pre-test”.';

    // Menu navigasi: Sumber + Keluar
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';

    document.querySelector('header nav').innerHTML =
        '<a href="#" id="navSrc">📖 Sumber</a>' +
        '<form method="POST" action="/logout" style="display:inline">' +
        '<input type="hidden" name="_token" value="' + csrfToken + '">' +
        '<button type="submit" class="navbtn">Keluar</button>' +
        '</form>';

    localStorage.removeItem('rawalab_guru');

    // Halaman sumber
    function showSrc() {
        document.querySelectorAll('main > section').forEach(s => {
            s.style.display = SL.includes(s.id) ? '' : 'none';
        });

        $('stageNext').style.display = 'none';

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Navigasi belajar
    const go0 = window.rwGo;

    window.rwGo = function (i) {
        $('stageNext').style.display = '';
        go0(i);
    };

    $('navSrc').onclick = e => {
        e.preventDefault();
        showSrc();
    };

    // Tombol kembali dari sumber
    $('bukuSumber').insertAdjacentHTML(
        'afterbegin',
        '<button type="button" class="primary" onclick="rwGo(+localStorage.getItem(\'rawalab_stage\')||0)">← Kembali belajar</button>'
    );

    // Penyesuaian tingkat soal berdasarkan Pre-test
    const ee = evalEnd;

    evalEnd = function () {
        ee();

        if (E.mode !== 'Pre-test') return;

        const h = JSON.parse(
            g('rawalab_learning_history') || '[]'
        )
        .filter(x => x.details && x.details.mode === 'Pre-test')
        .pop();

        const s = h ? h.score : 0;

        const n = s >= 76
            ? 'Lanjut'
            : s >= 50
                ? 'Menengah'
                : 'Dasar';

        localStorage.setItem(
            'rawalab_level',
            s >= 76 ? 'IX' : s >= 50 ? 'VIII' : 'VII'
        );

        const c = $('evalCard').querySelector('.result');

        if (c) {
            c.insertAdjacentHTML(
                'beforeend',
                `<div class="feedback">
                    <strong>Tingkat soalmu: ${n}</strong>
                    Soal Post-test akan menyesuaikan dengan hasil ini.
                </div>`
            );
        }
    };

    // Materi berbentuk kartu dan penjelasan lengkap
    const lr = lessonRender;

    lessonRender = function () {

        lr();

        const P = $('lessonPanel');
        const k = P && P.querySelector('.lpKey');

        if (!k || P.querySelector('details.more')) return;

        const m = document.createElement('details');

        m.className = 'more';
        m.innerHTML =
            '<summary>📖 Baca penjelasan lengkap</summary>';

        ['.lpPts', '.lpFact'].forEach(q => {
            const e = P.querySelector(q);
            if (e) m.appendChild(e);
        });

        P.querySelectorAll('.deep').forEach(e => {
            m.appendChild(e);
        });

        k.after(m);

        // GAMBAR OTOMATIS UNTUK 7 MATERI
        const c = cur;
        const fotoUrl = `/rawalab/images/foto-${c}.jpg`;

        // Hapus foto materi sebelumnya
        P.querySelector('figure.foto')?.remove();

        const intro = P.querySelector('.lpIntro');

        if (!intro || !LESSONS[c]) return;

        const figure = document.createElement('figure');
        figure.className = 'foto';

        figure.style.width = '100%';
        figure.style.maxWidth = '100%';
        figure.style.margin = '16px 0';
        figure.style.padding = '0';
        figure.style.overflow = 'visible';

        const img = document.createElement('img');

        img.src = fotoUrl;
        img.alt = LESSONS[c].t;

        img.style.display = 'block';
        img.style.width = '100%';
        img.style.height = 'auto';
        img.style.maxHeight = 'none';
        img.style.objectFit = 'contain';
        img.style.objectPosition = 'center';
        img.style.borderRadius = '12px';

        const caption = document.createElement('figcaption');

        caption.textContent = LESSONS[c].t;
        caption.style.textAlign = 'center';
        caption.style.marginTop = '8px';

        figure.appendChild(img);
        figure.appendChild(caption);

        intro.before(figure);

        // Jika foto gagal dimuat, sembunyikan tempat foto
        img.onerror = function () {
            figure.remove();
            console.info(`Foto materi ${c} belum tersedia.`);
        };
    };

    // Jalankan tampilan materi
    lessonRender();

    // Kembalikan pengguna ke tahap belajar terakhir
    rwGo(+g('rawalab_stage') || 0);

})();
