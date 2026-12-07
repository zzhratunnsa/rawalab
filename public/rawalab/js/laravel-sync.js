
(() => {
    const csrf = document.querySelector('meta[name="csrf-token"]')?.content || '';

    const read = (key, fallback) => {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    };

    // Simpan progres ke database sesuai akun yang sedang login
    window.saveRawalabProgress = async () => {
        const data = {
            seen_lessons: read('rawalab_seen_lessons', []),
            mission_progress: Number(localStorage.getItem('rawalab_mission_prog')) || 0,
            mission_done: localStorage.getItem('rawalab_misi_done') === '1'
        };

        try {
            const response = await fetch('/api/progres', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf,
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                console.error('Gagal menyimpan progres:', await response.text());
                return false;
            }

            return true;
        } catch (error) {
            console.error('Kesalahan menyimpan progres:', error);
            return false;
        }
    };

    // Ambil progres milik akun yang sedang login
    async function loadProgress() {
        try {
            const response = await fetch('/api/progres', {
                headers: { 'Accept': 'application/json' }
            });

            if (!response.ok) return;

            const data = await response.json();

            localStorage.setItem(
                'rawalab_seen_lessons',
                JSON.stringify(data.seen_lessons || [])
            );

            localStorage.setItem(
                'rawalab_mission_prog',
                String(data.mission_progress || 0)
            );

            if (data.mission_done) {
                localStorage.setItem('rawalab_misi_done', '1');
            } else {
                localStorage.removeItem('rawalab_misi_done');
            }

            if (window.applyServerProgress) {
                window.applyServerProgress(data);
            }

            if (window.refreshLearningDashboard) {
                window.refreshLearningDashboard();
            }

        } catch (error) {
            console.error('Gagal mengambil progres:', error);
        }
    }

    // Sinkronkan riwayat hasil belajar dari database
    async function loadHistory() {
        try {
            const response = await fetch('/api/hasil');

            if (!response.ok) return;

            const rows = await response.json();

            const mapped = rows.map(item => ({
                type: item.type,
                date: item.completed_at || item.created_at,
                score: item.score,
                correct: item.correct,
                total: item.total,
                details: item.details || {}
            }));

            localStorage.setItem(
                'rawalab_learning_history',
                JSON.stringify(mapped)
            );

            if (window.refreshLearningDashboard) {
                window.refreshLearningDashboard();
            }
        } catch (error) {
            console.error('Gagal mengambil riwayat:', error);
        }
    }

    // Tambahkan tombol unduh PDF dari server
    function addPdfButton() {
        const head = document.querySelector('.historyHead');

        if (!head || head.querySelector('[data-server-pdf]')) return;

        const link = document.createElement('a');
        link.href = '/laporan/pdf';
        link.textContent = '⬇ Unduh PDF';
        link.className = 'primary';
        link.dataset.serverPdf = '1';

        link.style.cssText =
            'display:inline-block;text-decoration:none;padding:12px 18px;border-radius:10px';

        head.appendChild(link);
    }

    loadProgress();
    loadHistory();
    addPdfButton();
})();
