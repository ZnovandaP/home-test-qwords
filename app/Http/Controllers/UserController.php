<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Service\UserService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
  public function __construct(private UserService $userService)
  {
    $this->userService = $userService;
  }

  public function login()
  {
    return Inertia::render('Auth/Login');
  }

  public function authenticate(Request $request)
  {
    // dd($request->all());request->all()
    $credentials = $request->validate([
      'email' => 'required|email|exists:users,email',
      'password' => 'required|string|min:6',
    ]);
    return $this->userService->authenticate($credentials, $request);
  }


  public function logout(Request $request)
  {
    return $this->userService->logout($request);
  }

  public function authenticateWithTokens(Request $request)
  {
    // dd($request->all());request->all()
    $credentials = $request->validate([
      'email' => 'required|email|exists:users,email',
      'password' => 'required|string|min:6',
    ]);
    return $this->userService->authenticateWithTokens($credentials);
  }
}
