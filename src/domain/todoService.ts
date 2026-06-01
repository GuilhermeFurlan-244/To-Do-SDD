import type {
  CreateTaskInput,
  Priority,
  StatusFilter,
  Task,
  UpdateTaskInput,
} from './types';

export const TITLE_REQUIRED_ERROR = 'O título da tarefa é obrigatório.';
export const TITLE_MAX_LENGTH = 200;

export function validateTitle(title: string): string | null {
  const trimmed = title.trim();
  if (!trimmed) {
    return TITLE_REQUIRED_ERROR;
  }
  if (trimmed.length > TITLE_MAX_LENGTH) {
    return `O título deve ter no máximo ${TITLE_MAX_LENGTH} caracteres.`;
  }
  return null;
}

export function createTask(input: CreateTaskInput, id: string = crypto.randomUUID()): Task {
  const error = validateTitle(input.title);
  if (error) {
    throw new Error(error);
  }

  return {
    id,
    title: input.title.trim(),
    completed: false,
    priority: input.priority ?? 'media',
    createdAt: new Date().toISOString(),
  };
}

export function updateTask(task: Task, input: UpdateTaskInput): Task {
  if (input.title !== undefined) {
    const error = validateTitle(input.title);
    if (error) {
      throw new Error(error);
    }
  }

  return {
    ...task,
    ...(input.title !== undefined && { title: input.title.trim() }),
    ...(input.completed !== undefined && { completed: input.completed }),
    ...(input.priority !== undefined && { priority: input.priority }),
  };
}

export function toggleTaskCompleted(task: Task): Task {
  return { ...task, completed: !task.completed };
}

export function filterTasksByStatus(tasks: Task[], filter: StatusFilter): Task[] {
  switch (filter) {
    case 'pendentes':
      return tasks.filter((t) => !t.completed);
    case 'concluidas':
      return tasks.filter((t) => t.completed);
    default:
      return tasks;
  }
}

export function sortTasksByPriority(tasks: Task[]): Task[] {
  const order: Record<Priority, number> = { alta: 0, media: 1, baixa: 2 };
  return [...tasks].sort((a, b) => order[a.priority] - order[b.priority]);
}

export const STORAGE_KEY = 'todo-sdd-tasks';
