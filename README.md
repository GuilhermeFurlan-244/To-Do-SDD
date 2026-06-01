# To-Do SDD — TDE04 / P2

Aplicação de lista de tarefas desenvolvida com **Spec Driven Development (SDD)**, evoluindo de uma especificação simples (v1) para uma especificação detalhada (v2).

## Estrutura do projeto

```
tde04/
├── specs/
│   ├── v1/spec.md      # Especificação inicial (Etapa 1)
│   └── v2/spec.md      # Especificação evoluída (Etapa 2)
├── src/
│   ├── domain/         # Regras de negócio (testáveis)
│   ├── components/     # Interface React
│   └── hooks/          # Estado e persistência
├── cypress/e2e/        # Testes de comportamento (E2E)
└── README.md
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm

## Como executar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:5173

## Testes

### Testes unitários (Vitest)

Validam as regras de negócio em `src/domain/`:

```bash
npm test
```

### Testes E2E (Cypress)

Com o servidor rodando em outro terminal:

```bash
npm run dev
```

Em outro terminal:

```bash
npm run test:e2e
```

Interface interativa do Cypress:

```bash
npm run test:e2e:open
```

## Funcionalidades

### Etapa 1 (spec v1)

- Cadastrar tarefas
- Listar tarefas
- Marcar como concluídas

### Etapa 2 (spec v2)

- Editar tarefas (título e prioridade)
- Excluir tarefas
- Prioridade: baixa, média, alta
- Filtrar por status (todas / pendentes / concluídas)
- Validação de campos obrigatórios
- Persistência em `localStorage`

## Uso de IA no desenvolvimento

Este projeto foi estruturado para ser desenvolvido com apoio de IA (ex.: Cursor, GitHub Copilot, ChatGPT), seguindo SDD:

1. **Refinamento da especificação** — documentos em `specs/v1` e `specs/v2` com requisitos, regras de negócio e critérios de aceite rastreáveis.
2. **Geração de código** — a camada `domain/` foi especificada primeiro; a UI consome funções puras testáveis.
3. **Criação de testes** — cenários da spec v2 mapeados em `todoService.test.ts` e `todo.cy.ts`.
4. **Validação de cenários** — critérios de aceite (CA-01 a CA-09) cobertos por testes automatizados.

**Prompt sugerido para IA (exemplo):**

> Implemente `createTask` conforme specs/v2/spec.md — RN-04, RN-05, RN-06. Retorne testes Vitest para CA-04 e CA-09.

## Reflexão: impacto da evolução da especificação

### Spec v1 (simples)

Com requisitos genéricos (“cadastrar”, “listar”, “concluir”), a implementação foi rápida, mas deixou decisões implícitas: onde validar, como identificar tarefas, se há persistência. Os testes cobriam apenas o “caminho feliz”.

### Spec v2 (detalhada)

A especificação v2 trouxe **regras de negócio numeradas**, **modelo de dados**, **critérios de aceite** e **cenários de uso**. Isso permitiu:

- Implementar validação e persistência sem ambiguidade.
- Escrever testes unitários alinhados a cada RN/CA.
- Usar IA de forma mais eficiente: prompts referenciando IDs (`RN-04`, `CA-08`) geraram código e testes mais precisos, com menos retrabalho.

### Resultado com IA

| Aspecto | Spec v1 | Spec v2 |
|---------|---------|---------|
| Clareza para a IA | Baixa — muitas suposições | Alta — contratos explícitos |
| Qualidade dos testes | Superficial | Cobertura por regra de negócio |
| Retrabalho | Refatoração ao evoluir | Extensão incremental (`domain/`) |

**Conclusão:** quanto mais completa e rastreável a especificação, melhor a IA (e qualquer desenvolvedor) converte requisitos em código e testes corretos na primeira iteração. O SDD não substitui o pensamento crítico, mas reduz ruído entre intenção e implementação.

## Documentação das especificações

- [Especificação v1](specs/v1/spec.md)
- [Especificação v2](specs/v2/spec.md)

## Build de produção

```bash
npm run build
npm run preview
```

## Entrega individual

Cada aluno pode fazer fork ou clone deste repositório, personalizar (nome no README, reflexão própria) e publicar no GitHub para entrega individual, mesmo trabalhando em grupo na elaboração.

## Autor

Substitua pelo seu nome, matrícula e link do repositório público no GitHub.
