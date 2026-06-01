import { describe, it, expect, beforeEach } from 'vitest';
import { loadTasks, saveTasks } from './todoRepository';
import { STORAGE_KEY } from './todoService';
import type { Task } from './types';

const sample: Task[] = [
  {
    id: 'a',
    title: 'Persistir dados',
    completed: false,
    priority: 'media',
    createdAt: '2026-06-01T10:00:00.000Z',
  },
];

describe('todoRepository', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('retorna lista vazia quando não há dados', () => {
    expect(loadTasks()).toEqual([]);
  });

  it('salva e carrega tarefas do localStorage', () => {
    saveTasks(sample);
    expect(localStorage.getItem(STORAGE_KEY)).toBeTruthy();
    expect(loadTasks()).toEqual(sample);
  });

  it('retorna lista vazia para JSON inválido', () => {
    localStorage.setItem(STORAGE_KEY, 'invalid');
    expect(loadTasks()).toEqual([]);
  });
});
