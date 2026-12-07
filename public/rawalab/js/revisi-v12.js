
/* RAWALAB V12 - Laravel Sync Edition
   FIX:
   1. Semua misi memiliki 4 pilihan A-D.
   2. Menghapus tombol Post-test di samping Ulangi Simulasi.
   3. Tombol Ulangi Simulasi tetap tersedia.
   4. Navigasi Post-test di luar kartu hasil tetap dipertahankan.
*/

(function () {
    const $ = id => document.getElementById(id);

    // ==========================================
    // 1. OPSI JAWABAN SEIMBANG UNTUK EVALUASI
    // ==========================================

    const balanced = [
        ['Rawa yang sering tergenang air','Padang pasir yang sangat kering','Puncak gunung yang berbatu','Lapangan olahraga yang keras'],
        ['Banyak bangunan di sekitarnya','Air menggenangi atau menjenuhi tanah','Batuan gelap di bawah permukaan','Pepohonan tinggi di sepanjang tepi'],
        ['Menyerap hujan lalu melepasnya perlahan','Menolak air hujan masuk ke tanah','Menyimpan semua air hingga sungai kering','Mengubah air hujan menjadi batu'],
        ['Membakar sampah di dekat lahan gambut','Membuang puntung rokok sembarangan','Menggali kanal agar lahan cepat kering','Menjaga gambut tetap basah sepanjang waktu'],
        ['Tertelan ikan dan mencemari perairan','Membuat air sungai menjadi lebih jernih','Menjadi tambahan makanan bagi ikan','Menurunkan suhu air secara alami'],
        ['Padang pasir yang panas dan kering','Hutan tepi sungai, rawa, dan mangrove','Wilayah kutub yang tertutup salju','Laut dalam yang jauh dari daratan'],
        ['Mendapat lebih banyak makanan setiap hari','Memiliki tempat hidup yang lebih luas','Kehilangan sumber pakan dan tempat tinggal','Berpindah dan hidup di tengah laut'],
        ['Menanam semua jenis tanaman tanpa memilih','Membiarkan kawasan rawa semakin mengering','Membuat saluran baru untuk membuang air','Memulihkan tata air sebelum menanam vegetasi'],
        ['Selalu kering meskipun musim hujan tiba','Tergenang akibat luapan sungai dan hujan','Dipengaruhi naik-turunnya pasang air laut','Hanya ditemukan di pegunungan tinggi'],
        ['Rawa membuat jumlah air hujan bertambah','Air hujan langsung mengalir deras ke hilir','Air rawa bergerak naik menuju bukit','Sungai tidak menerima aliran air hujan'],
        ['Tempat pembuangan limbah dari pabrik','Lokasi pembangunan gedung bertingkat','Habitat ikan, burung air, dan tumbuhan rawa','Jalur kendaraan penghubung antarkota'],
        ['Sisa tumbuhan kering mudah terbakar','Gambut menyimpan air dalam jumlah banyak','Gambut tidak memiliki bahan organik','Permukaan gambut tertutup lapisan es'],
        ['Suhu air turun hingga seluruhnya membeku','Air laut masuk lalu mengubah rasa sungai','Ikan memakan alga dalam jumlah sedikit','Pupuk berlebih memicu ledakan pertumbuhan alga'],
        ['Menghentikan kegiatan membersihkan sungai','Mencari sumber pencemar dan melaporkannya','Menuangkan pewangi agar bau air menghilang','Menutup permukaan sungai dengan terpal'],
        ['Memberi makanan agar satwa tidak pergi','Menangkap satwa untuk dipelihara di rumah','Menjaga jarak dan menghubungi petugas','Mengusir satwa dengan melempar benda keras'],
        ['Jumlah burung bertambah sangat cepat','Burung kekurangan pakan dan populasinya menurun','Burung berubah menjadi pemakan batu','Jumlah ikan tidak memengaruhi burung'],
        ['Agar pemulihan dijaga dan dirawat bersama','Agar hasil pemulihan tidak perlu diperiksa','Karena semua warga memahami ilmu ekologi','Supaya penanaman selesai lebih cepat'],
        ['Kedua lokasi masih dalam kondisi baik','Hanya kawasan gambut A yang rusak','Kedua kawasan gambut telah rusak','Hanya kawasan gambut B yang rusak'],
        ['Saluran menambah air hingga terjadi banjir','Air gambut turun sehingga tanah makin kering','Saluran menghalangi seluruh gerak angin','Gambut berubah menjadi batu setelah digali'],
        ['Alga mati, pupuk muncul, lalu ikan bertambah','Oksigen turun, pupuk berkurang, alga menghilang','Pupuk berlebih, alga tumbuh, membusuk, oksigen turun','Ikan mati, alga tumbuh, pupuk terbentuk kembali'],
        ['Sampah plastik berubah menjadi gula di tanah','Air laut berubah menjadi air tawar mendadak','Pirit terkena udara lalu teroksidasi menjadi asam','Alga tumbuh karena suhu air terlalu dingin'],
        ['Menanam bibit lebih banyak tanpa perbaikan tata air','Mengganti semua bibit dengan jenis tanaman apa pun','Mengurangi perawatan agar biaya kegiatan hemat','Memulihkan tata air sebelum menanam kembali'],
        ['Tanah menjadi lebih subur dan stabil selamanya','Tanah menjadi masam sehingga tanaman mudah layu','Rawa berubah menjadi lautan yang sangat luas','Tanah berhenti menyerap air hujan dari sekitar'],
        ['Membakar rawa agar purun tumbuh serentak','Mengeringkan rawa agar panen lebih mudah','Mencabut seluruh rumpun purun hingga akarnya','Memanen secukupnya sambil menjaga kondisi rawa'],
        ['Bersifat asam dan dapat mengganggu tanaman','Bersifat basa dan baik untuk pertumbuhan padi','Bersifat netral sehingga aman langsung diminum','Bersifat asin sehingga mudah dijernihkan'],
        ['Gambut menyerap seluruh panas permukaan bumi','Karbon tersimpan dilepaskan ke atmosfer','Api gambut mengubah karbon dioksida menjadi oksigen','Abu gambut membuat hujan tidak dapat turun'],
        ['Menggunakan air keruh tanpa pengolahan','Menunggu bau air hilang dengan sendirinya','Menyaring lalu memasak air sebelum digunakan','Menambahkan sampah agar kotoran cepat mengendap'],
        ['Memajang gambar tanpa memberikan penjelasan','Menyalahkan satu kelompok warga atas kerusakan','Menggunakan data lokal dan mengajak aksi nyata','Menyebarkan informasi tanpa memeriksa kebenaran']
    ];

    const balancedCorrect = [
        0,1,0,3,0,1,2,3,1,1,2,0,3,1,
        2,1,0,3,1,2,2,3,1,3,0,1,2,2
    ];

    if (typeof BANK !== 'undefined') {
        BANK.forEach((q, i) => {
            if (balanced[i]) {
                q[1] = balanced[i].slice();
                q[2] = balancedCorrect[i];
            }
        });
    }

    // ==========================================
    // 2. PASTIKAN 10 MISI DAN 4 PILIHAN A-D
    // ==========================================

    if (typeof missions !== 'undefined') {

        if (missions.length > 10) {
            missions.splice(10);
        }

        const extra = [
            'Mengambil keputusan tanpa mempertimbangkan kondisi rawa dan dampaknya',
            'Membuka lahan baru tanpa memperhatikan kelestarian lingkungan',
            'Membuang sampah ke sungai agar terbawa arus',
            'Menutupi air keruh dengan pewarna agar tampak bersih',
            'Menebang pohon sekitar agar satwa mudah ditemukan',
            'Membawa satwa liar ke rumah untuk dipelihara',
            'Menanam bibit tanpa memeriksa kondisi air dan tanah',
            'Menentukan aturan tanpa mendengar kebutuhan warga',
            'Menambahkan kapur tanpa memeriksa kondisi tanah',
            'Menyetujui penimbunan tanpa kajian dampak banjir'
        ];

        missions.forEach((m, i) => {

            if (!Array.isArray(m.choices)) return;

            const right = m.choices[m.correct];

            while (m.choices.length < 4) {
                m.choices.push({
                    label: extra[i] || 'Mengambil keputusan tanpa memeriksa dampak bagi lingkungan',
                    delta: {
                        water: -5,
                        habitat: -5,
                        env: -5,
                        people: -4
                    },
                    feedback: 'Pilihan ini belum menyelesaikan penyebab masalah dan dapat menimbulkan dampak baru. Pertimbangkan kondisi ekosistem, keselamatan, serta keterlibatan masyarakat.'
                });
            }

            if (m.choices.length > 4) {
                const firstFour = m.choices.slice(0, 4);

                if (!firstFour.includes(right)) {
                    firstFour[3] = right;
                }

                m.choices = firstFour;
            }

            for (let j = m.choices.length - 1; j > 0; j--) {
                const k = Math.floor(Math.random() * (j + 1));
                [m.choices[j], m.choices[k]] =
                    [m.choices[k], m.choices[j]];
            }

            m.correct = m.choices.indexOf(right);
        });
    }

    // ==========================================
    // 3. SINKRONISASI PROGRES MISI
    // ==========================================

    window.saveMissionProgress = async function (completed, done) {

        localStorage.setItem(
            'rawalab_mission_prog',
            String(completed)
        );

        if (done) {
            localStorage.setItem('rawalab_misi_done', '1');
        }

        if (typeof window.saveRawalabProgress === 'function') {
            return await window.saveRawalabProgress();
        }

        return false;
    };

    // ==========================================
    // 4. LAPORAN PDF DARI SERVER LARAVEL
    // ==========================================

    const csv = $('expCsv');
    if (csv) csv.remove();

    const oldPrint = $('expPrint');
    if (oldPrint) oldPrint.remove();

    const head = document.querySelector('.historyHead');

    if (head) {
        const oldWrap = head.querySelector('.exportBtns');
        if (oldWrap) oldWrap.remove();

        const wrap = document.createElement('div');
        wrap.className = 'exportBtns';

        const button = document.createElement('a');
        button.id = 'expPdf';
        button.className = 'primary';
        button.href = '/laporan/pdf';
        button.textContent = '⬇ Unduh laporan PDF';
        button.style.textDecoration = 'none';

        wrap.appendChild(button);
        head.appendChild(wrap);
    }

    // ==========================================
    // 5. HASIL AKHIR SIMULASI
    // ==========================================

    window.showResults = function () {

        const total = missions.length;

        const accuracy = Math.round(score / total * 100);

        const avg = Math.round(
            (state.water + state.habitat + state.env + state.people) / 4
        );

        const title =
            accuracy >= 85 ? 'Penjaga Rawa Teladan' :
            accuracy >= 70 ? 'Penjaga Rawa Terampil' :
            accuracy >= 50 ? 'Penjaga Rawa Berkembang' :
            'Perlu Belajar Lagi';

        const msg =
            accuracy >= 85
                ? 'Sangat baik! Sebagian besar keputusanmu sudah tepat.'
                : accuracy >= 70
                ? 'Hasilmu baik. Pelajari kembali beberapa keputusan yang belum tepat.'
                : accuracy >= 50
                ? 'Kamu sudah memahami sebagian materi. Perhatikan kembali umpan balik setiap misi.'
                : 'Terus belajar dan coba lagi. Perhatikan alasan pada setiap pilihan.';

        if (typeof saveSimulationResult === 'function') {
            saveSimulationResult({
                score: accuracy,
                correct: score,
                total: total,
                indicatorAverage: avg,
                indicators: {
                    water: state.water,
                    habitat: state.habitat,
                    env: state.env,
                    people: state.people
                }
            });
        }

        localStorage.setItem('rawalab_misi_done', '1');
        localStorage.setItem('rawalab_mission_prog', String(total));

        if (typeof window.saveMissionProgress === 'function') {
            window.saveMissionProgress(total, true);
        }

        if (typeof refreshLearningDashboard === 'function') {
            refreshLearningDashboard();
        }

        $('gameTitle').textContent = 'Simulasi selesai!';

        $('gameCard').innerHTML = `
            <div class="result">

                <div class="scenarioIcon">
                    ${accuracy >= 85 ? '🏆' : accuracy >= 50 ? '🌿' : '📚'}
                </div>

                <span class="eyebrow">HASIL MISI</span>

                <h2>${title}</h2>

                <div class="scoreCircle">
                    <strong>${accuracy}</strong>
                    <small>nilai ketepatan jawaban</small>
                </div>

                <p>${msg}</p>

                <p>
                    <b>Jawaban benar:</b>
                    ${score} dari ${total} misi
                </p>

                <div class="resultStats">
                    ${[
                        ['💧 Kondisi air', state.water],
                        ['🌿 Habitat', state.habitat],
                        ['🌏 Lingkungan', state.env],
                        ['👥 Masyarakat', state.people]
                    ].map(([n, v]) => `
                        <div>
                            <span>${n}</span>
                            <b>${v}/100</b>
                            <div class="bar">
                                <i style="width:${v}%"></i>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="feedback">
                    <strong>Refleksi pembelajaran</strong>
                    Nilai dihitung berdasarkan jumlah jawaban benar.
                    Indikator air, habitat, lingkungan, dan masyarakat
                    ditampilkan terpisah sebagai gambaran dampak keputusan.
                </div>

                <!-- HANYA TOMBOL ULANGI SIMULASI -->
                <div class="resultBtns">

                    <button class="ghost" id="playAgain">
                        Ulangi simulasi ↻
                    </button>

                </div>

            </div>
        `;

        if ($('resetBtn')) {
            $('resetBtn').classList.add('hidden');
        }

        // Tombol ulangi simulasi tetap berfungsi
        $('playAgain').onclick = function () {
            reset();
        };

        // Tidak ada lagi tombol toPostTest di dalam hasil simulasi.
        // Navigasi Post-test di luar kartu hasil tetap dipertahankan.
    };

})();
