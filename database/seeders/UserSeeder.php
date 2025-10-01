<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
  /**
   * Run the database seeds.
   */
  public function run(): void
  {
    User::insert([
      [
        'name' => 'Zidane Novanda Putra',
        'email' => 'admin@taskhub.com',
        'password' => bcrypt('password'),
      ],
      [
        'name' => 'Amba',
        'email' => 'amba@taskhub.com',
        'password' => bcrypt('password'),
      ],

    ]);
  }
}
