<?php
namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
class AuthController extends Controller {
 public function showLogin(){return view('auth.login');}
 public function showRegister(){return view('auth.register');}
 public function register(Request $r){$data=$r->validate(['name'=>'required|string|max:100','class_name'=>'nullable|string|max:30','email'=>'required|email|max:150|unique:users,email','password'=>['required','confirmed',Password::min(8)]]);$u=User::create(['name'=>$data['name'],'class_name'=>$data['class_name']??null,'email'=>$data['email'],'password'=>Hash::make($data['password'])]);Auth::login($u);$r->session()->regenerate();return redirect()->route('home');}
 public function login(Request $r){$credentials=$r->validate(['email'=>'required|email','password'=>'required|string']);if(!Auth::attempt($credentials,$r->boolean('remember'))){return back()->withErrors(['email'=>'Email atau kata sandi tidak sesuai.'])->onlyInput('email');}$r->session()->regenerate();return redirect()->intended(route('home'));}
 public function logout(Request $r){Auth::logout();$r->session()->invalidate();$r->session()->regenerateToken();return redirect()->route('login');}
}
