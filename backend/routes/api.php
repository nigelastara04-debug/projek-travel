<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BookingController;

Route::post('/logout', function () {
    return response()->json([
        'message' => 'Logout berhasil'
    ]);
});

Route::post('/booking', [BookingController::class, 'store']);
