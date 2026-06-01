import { describe, it, expect } from 'vitest';
import {
  createTask,
  filterTasksByStatus,
  sortTasksByPriority,
  toggleTaskCompleted,
  updateTask,
  validateTitle,
  TITLE_REQUIRED_ERROR,
} from './todoService';
import type { Task } from './types';

const baseTask: Task = {
  id: '1',
  title: 'Estudar SDD',
  completed: false,
  priority: 'media',
  createdAt: '2026-06-01T10:00:00.000Z',
};

describe('validateTitle', () => {
  it('rejeita título vazio', () => {
    expect(validateTitle('')).toBe(TITLE_REQUIRED_ERROR);
    expect(validateTitle('   ')).toBe(TITLE_REQUIRED_ERROR);
  });

  it('aceita título válido', () => {
    expect(validateTitle('Comprar leite')).toBeNull();
  });
});

describe('createTask', () => {
  it('cria tarefa pendente com prioridade padrão média', () => {
    const task = createTask({ title: '  Nova tarefa  ' }, 'id-fixo');
    expect(task.id).toBe('id-fixo');
    expect(task.title).toBe('Nova tarefa');
    expect(task.completed).toBe(false);
    expect(task.priority).toBe('media');
  });

  it('cria tarefa com prioridade informada', () => {
    const task = createTask({ title: 'Urgente', priority: 'alta' }, 'id-2');
    expect(task.priority).toBe('alta');
  });

  it('lança erro para título inválido', () => {
    expect(() => createTask({ title: '' })).toThrow(TITLE_REQUIRED_ERROR);
  });
});

describe('updateTask', () => {
  it('atualiza título e prioridade', () => {
    const updated = updateTask(baseTask, { title: 'Revisar spec', priority: 'alta' });
    expect(updated.title).toBe('Revisar spec');
    expect(updated.priority).toBe('alta');
  });

  it('marca como concluída', () => {
    const updated = updateTask(baseTask, { completed: true });
    expect(updated.completed).toBe(true);
  });

  it('rejeita título vazio na edição', () => {
    expect(() => updateTask(baseTask, { title: '  ' })).toThrow(TITLE_REQUIRED_ERROR);
  });
});

describe('toggleTaskCompleted', () => {
  it('alterna status de conclusão', () => {
    expect(toggleTaskCompleted(baseTask).completed).toBe(true);
    expect(toggleTaskCompleted({ ...baseTask, completed: true }).completed).toBe(false);
  });
});

describe('filterTasksByStatus', () => {
  const tasks: Task[] = [
    { ...baseTask, id: '1', completed: false },
    { ...baseTask, id: '2', title: 'Feita', completed: true },
  ];

  it('filtra pendentes', () => {
    expect(filterTasksByStatus(tasks, 'pendentes')).toHaveLength(1);
    expect(filterTasksByStatus(tasks, 'pendentes')[0].id).toBe('1');
  });

  it('filtra concluídas', () => {
    expect(filterTasksByStatus(tasks, 'concluidas')).toHaveLength(1);
    expect(filterTasksByStatus(tasks, 'concluidas')[0].id).toBe('2');
  });

  it('retorna todas sem filtro', () => {
    expect(filterTasksByStatus(tasks, 'todas')).toHaveLength(2);
  });
});

describe('sortTasksByPriority', () => {
  it('ordena alta antes de média e baixa', () => {
    const tasks: Task[] = [
      { ...baseTask, id: '1', priority: 'baixa' },
      { ...baseTask, id: '2', priority: 'alta' },
      { ...baseTask, id: '3', priority: 'media' },
    ];
    const sorted = sortTasksByPriority(tasks);
    expect(sorted.map((t) => t.priority)).toEqual(['alta', 'media', 'baixa']);
  });
});
