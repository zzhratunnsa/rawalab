
<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="google-site-verification" content="fR0vPu-plycI8yRxM9VWDbQe1Z09q1ZtTXTs5KA7oMo" />
    <title>Masuk • RAWALAB</title>
    <link rel="stylesheet" href="{{ asset('rawalab/css/auth.css') }}">
</head>
<body class="auth">
    <main class="auth-card">
        <div class="auth-brand">
            🌿 RAWALAB
            <span>Ruang belajar penjaga lahan basah</span>
        </div>

        <h1>Selamat datang kembali</h1>
        <p>Masuk untuk melanjutkan materi, misi, dan melihat riwayat hasil belajarmu.</p>

        @if($errors->any())
            <div class="error">{{ $errors->first() }}</div>
        @endif

        <form method="POST" action="{{ route('login.post') }}">
            @csrf
            <label>Email</label>
            <input type="email" name="email" value="{{ old('email') }}" required autofocus>

            <label>Kata sandi</label>
            <input type="password" name="password" required>

            <label style="font-weight:500">
                <input type="checkbox" name="remember" value="1" style="width:auto">
                Ingat saya
            </label>

            <button type="submit">Masuk ke RAWALAB</button>
        </form>

        <a class="auth-link" href="{{ route('register') }}">Belum punya akun? Daftar siswa</a>
    </main>
</body>
</html>
