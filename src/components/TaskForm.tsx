import { FormEvent, useState } from 'react';
import type { CreateTaskInput, Priority } from '@/domain/types';

interface TaskFormProps {
  onSubmit: (input: CreateTaskInput) => boolean;
  onClearError: () => void;
}

export function TaskForm({ onSubmit, onClearError }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('media');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = onSubmit({ title, priority });
    if (ok) {
      setTitle('');
      setPriority('media');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} data-testid="task-form">
      <div className="task-form__row">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            onClearError();
          }}
          placeholder="Nova tarefa..."
          aria-label="Título da tarefa"
          data-testid="task-title-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          aria-label="Prioridade"
          data-testid="task-priority-select"
        >
          <option value="baixa">Baixa</option>
          <option value="media">Média</option>
          <option value="alta">Alta</option>
        </select>
        <button type="submit" data-testid="task-add-button">
          Adicionar
        </button>
      </div>
    </form>
  );
}
