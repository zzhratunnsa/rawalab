<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LearningProgress extends Model
{
    protected $fillable = [
        'user_id',
        'seen_lessons',
        'mission_progress',
        'mission_done',
    ];

    protected $casts = [
        'seen_lessons' => 'array',
        'mission_progress' => 'integer',
        'mission_done' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
