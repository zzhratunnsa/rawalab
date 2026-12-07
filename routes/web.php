<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ResultController;
use App\Http\Controllers\ProgressController;

Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])
        ->name('login');

    Route::post('/login', [AuthController::class, 'login'])
        ->name('login.post');

    Route::get('/register', [AuthController::class, 'showRegister'])
        ->name('register');

    Route::post('/register', [AuthController::class, 'register'])
        ->name('register.post');
});

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

Route::middleware('auth')->group(function () {

    // Halaman utama
    Route::get('/', fn () => view('home'))
        ->name('home');

    // Riwayat dan hasil belajar
    Route::get('/laporan/pdf', [ResultController::class, 'pdf'])
        ->name('reports.pdf');

    Route::get('/api/hasil', [ResultController::class, 'index'])
        ->name('results.index');

    Route::post('/api/hasil', [ResultController::class, 'store'])
        ->name('results.store');

    Route::delete('/api/hasil', [ResultController::class, 'destroy'])
        ->name('results.destroy');

    // Profil siswa
    Route::put('/api/profil', [ResultController::class, 'profile'])
        ->name('profile.update');

    // Progres belajar siswa
    Route::get('/api/progres', [ProgressController::class, 'show'])
        ->name('progress.show');

    Route::put('/api/progres', [ProgressController::class, 'update'])
        ->name('progress.update');
});
