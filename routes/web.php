<?php

use App\Http\Controllers\TaskController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::controller(UserController::class)->group(function () {
  Route::middleware('guest')->group(function () {
    Route::get('/login', 'login')->name('login');
    Route::post('/login', 'authenticate')->name('authenticate');
  });
  Route::post('/logout', 'logout')->name('logout')->middleware('auth');
});

Route::middleware('auth')->group(function () {
  Route::controller(TaskController::class)->prefix('tasks')->group(function () {
    Route::get('/', 'index')->name('tasks.index');
    Route::put('/{task:id}/selesaikan', 'doneTask')->name('task.done');
    Route::post('/', 'store')->name('task.store');
  });
  Route::get('/dashboard', function () {
    return Inertia::render('Dashboard/Index');
  })->name('dashboard.index');
  Route::get('/', function () {
    return redirect()->route('dashboard.index');
  });
});

