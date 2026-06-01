export type Priority = 'baixa' | 'media' | 'alta';

export type TaskStatus = 'pendente' | 'concluida';

export type StatusFilter = 'todas' | 'pendentes' | 'concluidas';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: string;
}

export interface CreateTaskInput {
  title: string;
  priority?: Priority;
}

export interface UpdateTaskInput {
  title?: string;
  completed?: boolean;
  priority?: Priority;
}
