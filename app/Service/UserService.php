<?php
namespace App\Service;

use App\Models\User;
use Illuminate\Http\Request;

class UserService
{
  public function authenticate($credentials, Request $request)
  {
    if (!auth()->attempt($credentials)) {
      return back()->withErrors([
        'email' => 'The provided credentials do not match our records.',
      ])->onlyInput('email');
    }

    $request->session()->regenerate();
    return redirect()->intended(route('dashboard.index'));
  }

  public function authenticateWithTokens($credentials)
  {
    if (!auth()->attempt($credentials)) {
      return back()->withErrors([
        'email' => 'The provided credentials do not match our records.',
      ])->onlyInput('email');
    }

    $user = User::where('email', $credentials['email'])->firstOrFail();
    $token = $user->createToken('login-token')->plainTextToken;

    return response()->json([
      'user' => $user,
      'token' => $token,
    ]);
  }

  public function logout(Request $request)
  {
    auth()->logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect(route('login'))->with('success', 'You have been logged out.');
  }
}