import { useTodos } from '@/hooks/useTodos';
import { TaskForm } from '@/components/TaskForm';
import { TaskFilters } from '@/components/TaskFilters';
import { TaskList } from '@/components/TaskList';
import './App.css';
import '@/components/components.css';

export default function App() {
  const {
    tasks,
    allTasks,
    statusFilter,
    setStatusFilter,
    validationError,
    clearValidationError,
    addTask,
    editTask,
    removeTask,
    toggleComplete,
  } = useTodos();

  return (
    <main className="app" data-testid="todo-app">
      <header className="app__header">
        <h1>To-Do SDD</h1>
      </header>

      {validationError && (
        <p className="app__error" role="alert" data-testid="validation-error">
          {validationError}
        </p>
      )}

      <TaskForm onSubmit={addTask} onClearError={clearValidationError} />

      <TaskFilters
        current={statusFilter}
        onChange={setStatusFilter}
        counts={{
          todas: allTasks.length,
          pendentes: allTasks.filter((t) => !t.completed).length,
          concluidas: allTasks.filter((t) => t.completed).length,
        }}
      />

      <TaskList
        tasks={tasks}
        onToggle={toggleComplete}
        onEdit={editTask}
        onDelete={removeTask}
      />
    </main>
  );
}
