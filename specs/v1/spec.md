# Especificação v1 — To-Do (versão inicial)

> Formato inspirado em **OpenSpec / SDD**: requisitos declarativos que orientam implementação e testes.

## Visão geral

Aplicação web de lista de tarefas com funcionalidades mínimas para gerenciar atividades do dia a dia.

## Requisitos funcionais

| ID | Requisito |
|----|-----------|
| RF-01 | O usuário pode **cadastrar** uma tarefa informando um título. |
| RF-02 | O usuário pode **listar** todas as tarefas cadastradas. |
| RF-03 | O usuário pode **marcar** uma tarefa como concluída (e desmarcar). |

## Regras de negócio (v1)

- **RN-01**: Toda tarefa inicia com status *pendente* (`completed = false`).
- **RN-02**: O título é o único campo obrigatório no cadastro.
- **RN-03**: Alternar o checkbox inverte o status entre pendente e concluída.

## Critérios de aceite

- **CA-01**: Dado um título válido, ao adicionar a tarefa ela aparece na lista.
- **CA-02**: Dado uma tarefa na lista, ao marcar o checkbox ela é exibida como concluída.
- **CA-03**: Dado uma tarefa concluída, ao desmarcar o checkbox ela volta a pendente.

## Cenários de uso

### Cenário 1 — Cadastrar tarefa

1. Usuário abre a aplicação.
2. Digita o título no campo de entrada.
3. Clica em **Adicionar**.
4. A tarefa aparece na lista como pendente.

### Cenário 2 — Concluir tarefa

1. Usuário visualiza a lista de tarefas.
2. Marca o checkbox de uma tarefa.
3. O título é exibido com estilo de concluída (riscado).

## Fora do escopo (v1)

- Edição e exclusão de tarefas
- Prioridade e filtros
- Validação avançada
- Persistência em armazenamento local

## Rastreabilidade

| Requisito | Módulo | Teste |
|-----------|--------|-------|
| RF-01, RF-02 | `todoService.createTask` | `todoService.test.ts` |
| RF-03 | `todoService.toggleTaskCompleted` | `todoService.test.ts` |
| Fluxo UI | `App`, componentes | `cypress/e2e/todo.cy.ts` |
