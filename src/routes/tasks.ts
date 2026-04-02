// ⚠️  ERREUR TYPESCRIPT INTENTIONNELLE — cible pour /build-fix
// La ligne marquée "BUG" assigne un type incorrect (number au lieu de string).

import { Router, Response } from 'express';
import { AuthRequest, authMiddleware } from '../middleware/auth.middleware';
import {
  createTask,
  getTaskById,
  getAllTasks,
  updateTask,
  deleteTask,
  CreateTaskInput,
} from '../services/task.service';
import { validateTitle } from '../utils/validator';
import { logger } from '../utils/logger';

const router = Router();

// GET /tasks — list all tasks (admin) or user's tasks
router.get('/', authMiddleware, (req: AuthRequest, res: Response) => {
  const tasks = getAllTasks();
  res.json({ tasks, count: tasks.length });
});

// GET /tasks/:id
router.get('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const task = getTaskById(req.params.id);
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
});

// POST /tasks
router.post('/', authMiddleware, (req: AuthRequest, res: Response) => {
  const { title, description, priority, dueDate } = req.body as CreateTaskInput;

  const titleValidation = validateTitle(title);
  if (!titleValidation.valid) {
    res.status(400).json({ error: titleValidation.error });
    return;
  }

  // ❌ BUG INTENTIONNEL: userId devrait être string, pas number
  // À corriger avec /build-fix
  // TypeScript error: Type 'string | undefined' is not assignable to type 'number'
  const userId: number = req.user?.id;

  try {
    const task = createTask({ title, description, priority, userId: String(userId), dueDate });
    logger.info('Task created', { taskId: task.id, userId });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

// PATCH /tasks/:id
router.patch('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    const task = updateTask(req.params.id, req.body);
    res.json(task);
  } catch (err) {
    res.status(404).json({ error: (err as Error).message });
  }
});

// DELETE /tasks/:id
router.delete('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const deleted = deleteTask(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.status(204).send();
});

export default router;
