// Cible pour /tdd — couverture de tests partielle (voir tests/tasks.test.ts)
// Les fonctions updateTask, deleteTask et getTasksByUser ne sont pas testées.

export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  userId: string;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: TaskPriority;
  userId: string;
  dueDate?: Date;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date;
}

// In-memory store
const tasks: Task[] = [];
let nextId = 1;

export function createTask(input: CreateTaskInput): Task {
  if (!input.title || input.title.trim().length === 0) {
    throw new Error('Task title is required');
  }
  if (!input.userId) {
    throw new Error('User ID is required');
  }

  const task: Task = {
    id: String(nextId++),
    title: input.title.trim(),
    description: input.description,
    status: 'todo',
    priority: input.priority ?? 'medium',
    userId: input.userId,
    dueDate: input.dueDate,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  tasks.push(task);
  return task;
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find(t => t.id === id);
}

export function getAllTasks(): Task[] {
  return [...tasks];
}

export function getTasksByUser(userId: string): Task[] {
  return tasks.filter(t => t.userId === userId);
}

export function updateTask(id: string, input: UpdateTaskInput): Task {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    throw new Error(`Task ${id} not found`);
  }

  if (input.title !== undefined) task.title = input.title.trim();
  if (input.description !== undefined) task.description = input.description;
  if (input.status !== undefined) task.status = input.status;
  if (input.priority !== undefined) task.priority = input.priority;
  if (input.dueDate !== undefined) task.dueDate = input.dueDate;
  task.updatedAt = new Date();

  return task;
}

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

export function clearAllTasks(): void {
  tasks.length = 0;
  nextId = 1;
}
