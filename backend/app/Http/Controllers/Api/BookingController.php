<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'package' => 'required|string',
            'guest' => 'required|integer|min:1',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
            'total_price' => 'required|integer',
        ]);

        Booking::create([
            'package' => $request->package,
            'guest' => $request->guest,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'total_price' => $request->total_price,
        ]);

        return response()->json([
            'message' => 'Booking berhasil disimpan 🎉'
        ], 201);
    }
}
