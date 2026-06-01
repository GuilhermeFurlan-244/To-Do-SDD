import { FormEvent, useState } from 'react';
import type { Priority, Task } from '@/domain/types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string, priority: Priority) => boolean;
  onDelete: (id: string) => void;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
};

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);
  function handleSave(e: FormEvent) {
    e.preventDefault();
    const ok = onEdit(task.id, title, priority);
    if (ok) setEditing(false);
  }

  function startEdit() {
    setTitle(task.title);
    setPriority(task.priority);
    setEditing(true);
  }

  if (editing) {
    return (
      <li className="task-item task-item--editing" data-testid={`task-item-${task.id}`}>
        <form onSubmit={handleSave} className="task-item__edit-form">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Editar título"
            data-testid={`task-edit-title-${task.id}`}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            data-testid={`task-edit-priority-${task.id}`}
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
          <button type="submit" data-testid={`task-save-${task.id}`}>
            Salvar
          </button>
          <button type="button" onClick={() => setEditing(false)}>
            Cancelar
          </button>
        </form>
      </li>
    );
  }

  return (
    <li
      className={`task-item ${task.completed ? 'task-item--completed' : ''}`}
      data-testid={`task-item-${task.id}`}
    >
      <label className="task-item__check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          data-testid={`task-checkbox-${task.id}`}
        />
        <span data-testid={`task-title-${task.id}`}>{task.title}</span>
      </label>
      <span
        className={`task-item__priority task-item__priority--${task.priority}`}
        data-testid={`task-priority-${task.id}`}
      >
        {PRIORITY_LABELS[task.priority]}
      </span>
      <div className="task-item__actions">
        <button type="button" onClick={startEdit} data-testid={`task-edit-${task.id}`}>
          Editar
        </button>
        <button type="button" onClick={() => onDelete(task.id)} data-testid={`task-delete-${task.id}`}>
          Excluir
        </button>
      </div>
    </li>
  );
}
