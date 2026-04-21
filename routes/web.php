<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CharterController;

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

Route::get('/', [CharterController::class, 'index'])->name('charter.index');
Route::get('/api/services', [CharterController::class, 'getServices'])->name('charter.services');
Route::get('/api/service/{id}', [CharterController::class, 'getService'])->name('charter.service');
Route::get('/api/mandate/{key}', [CharterController::class, 'getMandate'])->name('charter.mandate');
