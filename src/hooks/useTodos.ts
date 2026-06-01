import { useCallback, useEffect, useState } from 'react';
import type { CreateTaskInput, Priority, StatusFilter, Task } from '@/domain/types';
import { loadTasks, saveTasks } from '@/domain/todoRepository';
import {
  createTask,
  filterTasksByStatus,
  sortTasksByPriority,
  toggleTaskCompleted,
  updateTask,
} from '@/domain/todoService';

export function useTodos() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todas');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  const persist = useCallback((next: Task[]) => {
    setTasks(next);
    saveTasks(next);
  }, []);

  const addTask = useCallback(
    (input: CreateTaskInput) => {
      try {
        const task = createTask(input);
        persist([task, ...tasks]);
        setValidationError(null);
        return true;
      } catch (e) {
        setValidationError(e instanceof Error ? e.message : 'Erro ao criar tarefa.');
        return false;
      }
    },
    [tasks, persist],
  );

  const editTask = useCallback(
    (id: string, title: string, priority: Priority) => {
      const task = tasks.find((t) => t.id === id);
      if (!task) return false;
      try {
        const updated = updateTask(task, { title, priority });
        persist(tasks.map((t) => (t.id === id ? updated : t)));
        setValidationError(null);
        return true;
      } catch (e) {
        setValidationError(e instanceof Error ? e.message : 'Erro ao editar tarefa.');
        return false;
      }
    },
    [tasks, persist],
  );

  const removeTask = useCallback(
    (id: string) => {
      persist(tasks.filter((t) => t.id !== id));
    },
    [tasks, persist],
  );

  const toggleComplete = useCallback(
    (id: string) => {
      persist(tasks.map((t) => (t.id === id ? toggleTaskCompleted(t) : t)));
    },
    [tasks, persist],
  );

  const visibleTasks = sortTasksByPriority(filterTasksByStatus(tasks, statusFilter));

  return {
    tasks: visibleTasks,
    allTasks: tasks,
    statusFilter,
    setStatusFilter,
    validationError,
    clearValidationError: () => setValidationError(null),
    addTask,
    editTask,
    removeTask,
    toggleComplete,
  };
}
