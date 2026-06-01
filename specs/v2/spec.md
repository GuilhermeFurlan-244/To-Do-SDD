# Especificação v2 — To-Do (evolução)

> Especificação detalhada para evolução do sistema após a v1, seguindo **Spec Driven Development (SDD)**.

## Visão geral

Evoluir a aplicação To-Do com operações completas de CRUD, priorização, filtros, validação e persistência local (`localStorage`).

## Requisitos funcionais

| ID | Requisito |
|----|-----------|
| RF-04 | O usuário pode **editar** o título e a prioridade de uma tarefa existente. |
| RF-05 | O usuário pode **excluir** uma tarefa. |
| RF-06 | O usuário pode definir **prioridade** (`baixa`, `media`, `alta`) ao criar ou editar. |
| RF-07 | O usuário pode **filtrar** tarefas por status: todas, pendentes ou concluídas. |
| RF-08 | O sistema deve **validar** campos obrigatórios antes de salvar. |
| RF-09 | Os dados devem ser **persistidos** localmente e restaurados ao recarregar a página. |

## Regras de negócio

| ID | Regra |
|----|-------|
| RN-04 | O título é obrigatório; espaços em branco não são aceitos. |
| RN-05 | Título com no máximo 200 caracteres. |
| RN-06 | Prioridade padrão ao criar: `media`. |
| RN-07 | Filtro *pendentes* exibe apenas `completed = false`. |
| RN-08 | Filtro *concluídas* exibe apenas `completed = true`. |
| RN-09 | Filtro *todas* exibe a lista completa (respeitando ordenação). |
| RN-10 | Ordenação de exibição: prioridade `alta` → `media` → `baixa`. |
| RN-11 | Persistência via chave `todo-sdd-tasks` no `localStorage`. |
| RN-12 | JSON corrompido ou ausente é tratado como lista vazia (sem quebrar a app). |

## Modelo de dados

```ts
interface Task {
  id: string;           // UUID
  title: string;
  completed: boolean;
  priority: 'baixa' | 'media' | 'alta';
  createdAt: string;    // ISO 8601
}
```

## Critérios de aceite

- **CA-04**: Tentativa de salvar título vazio exibe mensagem de erro e não altera a lista.
- **CA-05**: Após editar, o novo título e prioridade aparecem na lista.
- **CA-06**: Após excluir, a tarefa não aparece em nenhum filtro.
- **CA-07**: Filtro *pendentes* oculta tarefas concluídas e vice-versa.
- **CA-08**: Após recarregar o navegador, as tarefas permanecem.
- **CA-09**: Tarefas de prioridade alta aparecem antes das demais na listagem.

## Cenários de uso

### Cenário 3 — Editar tarefa

1. Usuário clica em **Editar** em uma tarefa.
2. Altera título e/ou prioridade.
3. Clica em **Salvar**.
4. A lista reflete as alterações.

### Cenário 4 — Excluir tarefa

1. Usuário clica em **Excluir**.
2. A tarefa é removida imediatamente da interface e do armazenamento.

### Cenário 5 — Filtrar por status

1. Usuário possui tarefas pendentes e concluídas.
2. Seleciona filtro **Pendentes**.
3. Apenas tarefas não concluídas são exibidas.

### Cenário 6 — Validação

1. Usuário tenta adicionar tarefa sem título.
2. Sistema exibe: *"O título da tarefa é obrigatório."*
3. Nenhuma tarefa é criada.

### Cenário 7 — Persistência

1. Usuário cadastra tarefas.
2. Recarrega a página (F5).
3. As tarefas são carregadas automaticamente.

## Contratos de API interna (domínio)

| Função | Entrada | Saída / efeito |
|--------|---------|----------------|
| `createTask` | `{ title, priority? }` | `Task` ou `Error` |
| `updateTask` | `Task`, `UpdateTaskInput` | `Task` ou `Error` |
| `filterTasksByStatus` | `Task[]`, `StatusFilter` | `Task[]` filtrado |
| `sortTasksByPriority` | `Task[]` | `Task[]` ordenado |
| `loadTasks` / `saveTasks` | — | leitura/escrita `localStorage` |

## Rastreabilidade

| Requisito | Implementação | Teste unitário | Teste E2E |
|-----------|---------------|----------------|-----------|
| RF-04 | `updateTask`, `TaskItem` | `todoService.test.ts` | `todo.cy.ts` |
| RF-05 | `useTodos.removeTask` | — | `todo.cy.ts` |
| RF-06 | `TaskForm`, `createTask` | `todoService.test.ts` | `todo.cy.ts` |
| RF-07 | `filterTasksByStatus` | `todoService.test.ts` | `todo.cy.ts` |
| RF-08 | `validateTitle` | `todoService.test.ts` | `todo.cy.ts` |
| RF-09 | `todoRepository` | `todoRepository.test.ts` | `todo.cy.ts` |

## Delta em relação à v1

| Item | v1 | v2 |
|------|----|----|
| Editar / excluir | Não | Sim |
| Prioridade | Não | Sim |
| Filtros | Não | Sim |
| Validação | Mínima | Completa |
| Persistência | Memória (sessão) | `localStorage` |
