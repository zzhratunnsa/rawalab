<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class LearningResult extends Model {protected $fillable=['user_id','type','score','correct','total','details','completed_at'];protected $casts=['details'=>'array','completed_at'=>'datetime'];public function user(){return $this->belongsTo(User::class);}}
