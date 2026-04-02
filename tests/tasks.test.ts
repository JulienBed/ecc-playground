// Couverture partielle intentionnelle — cible pour /tdd
// Tests présents: createTask, getTaskById, getAllTasks
// Tests MANQUANTS: updateTask, deleteTask, getTasksByUser, cas limites

import {
  createTask,
  getTaskById,
  getAllTasks,
  clearAllTasks,
} from '../src/services/task.service';

beforeEach(() => {
  clearAllTasks();
});

describe('createTask', () => {
  it('creates a task with required fields', () => {
    const task = createTask({ title: 'Fix bug', userId: 'user-1' });

    expect(task.id).toBeDefined();
    expect(task.title).toBe('Fix bug');
    expect(task.status).toBe('todo');
    expect(task.priority).toBe('medium');
    expect(task.userId).toBe('user-1');
  });

  it('throws when title is empty', () => {
    expect(() => createTask({ title: '', userId: 'user-1' })).toThrow('Task title is required');
  });

  it('throws when userId is missing', () => {
    expect(() => createTask({ title: 'Task', userId: '' })).toThrow('User ID is required');
  });

  it('respects custom priority', () => {
    const task = createTask({ title: 'Urgent task', userId: 'user-1', priority: 'high' });
    expect(task.priority).toBe('high');
  });
});

describe('getTaskById', () => {
  it('returns the task when found', () => {
    const created = createTask({ title: 'My task', userId: 'user-1' });
    const found = getTaskById(created.id);
    expect(found).toBeDefined();
    expect(found?.title).toBe('My task');
  });

  it('returns undefined when not found', () => {
    const found = getTaskById('non-existent');
    expect(found).toBeUndefined();
  });
});

describe('getAllTasks', () => {
  it('returns all tasks', () => {
    createTask({ title: 'Task 1', userId: 'user-1' });
    createTask({ title: 'Task 2', userId: 'user-2' });

    const all = getAllTasks();
    expect(all).toHaveLength(2);
  });

  it('returns empty array when no tasks', () => {
    expect(getAllTasks()).toHaveLength(0);
  });
});

// TODO: Tests manquants à implémenter avec /tdd :
// - updateTask (happy path + error cases)
// - deleteTask (happy path + not found)
// - getTasksByUser (filter par userId)
// - createTask avec dueDate
// - updateTask with undefined fields (should not change them)
