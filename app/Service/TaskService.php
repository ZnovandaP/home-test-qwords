<?php

namespace App\Service;

use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class TaskService
{
  public function createTask(array $data): void
  {
    $data['title'] = auth()->user()->name . ' - ' . $data['title'];
    $data = array_merge($data, ['user_id' => auth()->id(), 'is_done' => false]);
    Task::create($data);
  }

  public function doneTask(Task $task): void
  {
    $task->is_done = true;
    $task->save();
  }

  public function getTasks(Request $request)
  {
    $deadline = $request->query('deadline', 'asc');
    $priority = $request->query('priority', []);

    $tasks = Task::where('user_id', auth()->id())
      ->when(!empty($priority), function ($query) use ($priority) {
        return $query->whereIn('priority', (array) $priority);
      })
      ->when(in_array($deadline, ['asc', 'desc']), function ($query) use ($deadline) {
        return $query->orderBy('due_date', $deadline);
      }, function ($query) {
        return $query->orderBy('due_date', 'asc');
      })
      ->orderBy('is_done', 'desc');

    if ($request->has('is_done')) {
      $isDone = $request->query('is_done');


      $tasks->whereIn('is_done', (array) $isDone);
    }

    return $tasks->get();
  }

  public function getTasksRemider()
  {
    $now = \Carbon\Carbon::now('Asia/Jakarta');
    $tomorrow = $now->copy()->addDay();

    $tasks = Task::where('user_id', auth()->id())
      ->where('is_done', false)
      ->whereBetween('due_date', [$now->startOfDay(), $tomorrow->endOfDay()])
      ->get();

    return $tasks;
  }
}