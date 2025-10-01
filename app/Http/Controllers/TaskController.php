<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Service\TaskService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
  public function __construct(private TaskService $taskService)
  {
    $this->taskService = $taskService;
  }
  public function index(Request $request)
  {
    $tasks = $this->taskService->getTasks($request);
    return Inertia::render('Task/Index', compact('tasks'));
  }

  public function store(Request $request)
  {
    $validated = $request->validate([
      'title' => 'required|string|max:255|min:3',
      'description' => 'required|string|min:3',
      'priority' => 'required|in:Rendah,Sedang,Tinggi',
      'due_date' => 'required|date|after_or_equal:today',
    ]);
    $this->taskService->createTask($validated);
  }

  public function doneTask(Task $task)
  {
    $this->taskService->doneTask($task);
  }

  public function tasksReminder()
  {
    $tasks = $this->taskService->getTasksRemider();
    return response()->json([
      'status' => 200,
      'message' => 'Get data task reminder success!',
      'data' => $tasks
    ], 200);
  }
}
