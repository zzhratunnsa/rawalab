<?php

namespace App\Http\Controllers;

use App\Models\LearningProgress;
use Illuminate\Http\Request;

class ProgressController extends Controller
{
    /**
     * Mengambil progres belajar milik akun yang sedang login.
     */
    public function show(Request $request)
    {
        $progress = LearningProgress::firstOrCreate(
            ['user_id' => $request->user()->id],
            [
                'seen_lessons' => [],
                'mission_progress' => 0,
                'mission_done' => false,
            ]
        );

        return response()->json($progress);
    }

    /**
     * Menyimpan progres belajar ke database.
     */
    public function update(Request $request)
    {
        $data = $request->validate([
            'seen_lessons' => 'sometimes|array',
            'seen_lessons.*' => 'integer|min:0|max:6',

            'mission_progress' => 'sometimes|integer|min:0|max:10',

            'mission_done' => 'sometimes|boolean',
        ]);

        $progress = LearningProgress::firstOrCreate(
            ['user_id' => $request->user()->id],
            [
                'seen_lessons' => [],
                'mission_progress' => 0,
                'mission_done' => false,
            ]
        );

        $progress->update($data);

        return response()->json([
            'message' => 'Progres berhasil disimpan.',
            'progress' => $progress->fresh(),
        ]);
    }
}
