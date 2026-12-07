<?php
namespace App\Http\Controllers;
use App\Models\LearningResult;
use Illuminate\Http\Request;
class ResultController extends Controller {
 public function index(Request $r){return response()->json(LearningResult::where('user_id',$r->user()->id)->latest()->limit(50)->get());}
 public function store(Request $r){$data=$r->validate(['type'=>'required|in:Simulasi,Evaluasi','score'=>'required|integer|min:0|max:100','correct'=>'required|integer|min:0','total'=>'required|integer|min:1','details'=>'nullable|array','completed_at'=>'nullable|date']);$data['user_id']=$r->user()->id;$data['completed_at']=$data['completed_at']??now();$result=LearningResult::create($data);return response()->json(['message'=>'Hasil tersimpan','result'=>$result],201);}
 public function destroy(Request $r){LearningResult::where('user_id',$r->user()->id)->delete();return response()->json(['message'=>'Riwayat dihapus']);}
 public function profile(Request $r){$data=$r->validate(['name'=>'required|string|max:100','class_name'=>'nullable|string|max:30']);$r->user()->update($data);return response()->json(['message'=>'Profil diperbarui']);}
 public function pdf(Request $r){$rows=LearningResult::where('user_id',$r->user()->id)->oldest()->get();$user=$r->user();$pdf=app('dompdf.wrapper')->loadView('reports.pdf',['rows'=>$rows,'user'=>$user])->setPaper('a4','portrait');return $pdf->download('Laporan-RAWALAB-'.$user->id.'.pdf');}
}
