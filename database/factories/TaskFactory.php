<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Task>
 */
class TaskFactory extends Factory
{
  /**
   * Define the model's default state.
   *
   * @return array<string, mixed>
   */
  public function definition(): array
  {
    return [
      //Task::factory()->count(50)->create([
      'title' => fake()->sentence(3),
      'description' => fake()->paragraph(),
      'priority' => fake()->randomElement(['Rendah', 'Sedang', 'Tinggi']),
      'due_date' => Carbon::now()->addDays(rand(1, 30)),
      'is_done' => fake()->boolean(30), // 30% chance to be
      'user_id' => rand(1, 2), // Assuming you have 10 users
      'created_at' => now(),
      'updated_at' => now(),
    ];
  }
}
