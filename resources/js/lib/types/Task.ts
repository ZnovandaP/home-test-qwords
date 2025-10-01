export type Task = {
  id: number;
  title: string;
  description: string;
  is_done: boolean;
  user_id: number;
  priority: string;
  due_date: string;
}