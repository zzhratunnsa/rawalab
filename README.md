# RAWALAB — Laravel 12 (Paket Lengkap)

Media pembelajaran interaktif ekosistem lahan basah dengan 10 misi, pre-test/post-test, akun siswa, penyimpanan hasil di MySQL, dan laporan PDF server-side.

## Persyaratan
- PHP 8.2 atau lebih baru; ekstensi `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `xml`, `curl`, `zip`.
- Composer 2.
- MySQL/MariaDB (XAMPP).
- Node.js tidak wajib untuk menjalankan versi ini.

## Instalasi di Windows + XAMPP
1. Ekstrak folder `RAWALAB_LARAVEL12` ke `C:\xampp\htdocs\rawalab`.
2. Jalankan Apache dan MySQL dari XAMPP.
3. Buka phpMyAdmin, buat database bernama `rawalab` dengan collation `utf8mb4_unicode_ci`.
4. Buka terminal VS Code pada folder proyek.
5. Jalankan `composer install`.
6. Salin `.env.example` menjadi `.env`.
7. Jalankan `php artisan key:generate`.
8. Pastikan pengaturan DB di `.env`: DB_DATABASE=rawalab, DB_USERNAME=root, DB_PASSWORD= (kosong untuk XAMPP standar).
9. Jalankan `php artisan migrate`.
10. Jalankan `php artisan serve` lalu buka `http://127.0.0.1:8000`.
11. Buat akun melalui menu Daftar Siswa.

## Fitur
- 10 misi simulasi, masing-masing opsi A–D.
- Feedback jawaban dan penjelasan jawaban yang lebih tepat.
- Nilai misi = (jumlah benar / 10) x 100; indikator air, habitat, lingkungan, dan masyarakat berdiri terpisah.
- Evaluasi pre-test dan post-test dengan nilai berdasarkan jumlah jawaban benar.
- Registrasi, login, logout, dan profil siswa berbasis Laravel. Password di-hash.
- Hasil simulasi dan evaluasi disimpan ke database per akun. Session menggunakan file agar instalasi awal tidak membutuhkan tabel tambahan.
- Laporan PDF dibuat di server melalui DomPDF (bukan CSV).
- Tombol riwayat lokal tetap tersedia sebagai cache browser; data server tetap milik akun.
- Sumber rujukan PDF resmi Ramsar yang tautannya telah dibuka dan diperiksa.

## Catatan referensi
Tautan PDF Ramsar disediakan sebagai sumber pengantar dan pengelolaan lahan basah. Untuk materi khusus rawa lebak Kalimantan Selatan, tambahkan modul/publikasi lokal yang benar-benar dipakai dan cocokkan kutipan dengan isi sumber. Jangan mengutip nomor halaman yang belum diperiksa.

## Catatan teknis
- Versi ini memakai Laravel 12 dan PHP 8.2+. Dependensi (Laravel dan DomPDF) diunduh oleh Composer saat `composer install`.
- CDN jsPDF lama dipertahankan sebagai opsi cetak sisi browser; unduhan PDF utama memakai endpoint `/laporan/pdf` dan membutuhkan paket DomPDF.
- Jika proyek dipasang pada hosting, arahkan document root ke folder `public`, aktifkan HTTPS, dan jangan publikasikan file `.env`.
