describe('To-Do SDD — fluxo completo', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.window().then((win) => win.localStorage.clear());
    cy.reload();
  });

  it('cadastra, lista e marca tarefa como concluída (Etapa 1)', () => {
    cy.get('[data-testid="task-title-input"]').type('Estudar Spec Driven Development');
    cy.get('[data-testid="task-add-button"]').click();

    cy.get('[data-testid="task-list"]').should('exist');
    cy.contains('Estudar Spec Driven Development').should('be.visible');

    cy.get('[data-testid^="task-checkbox-"]').first().check();
    cy.get('[data-testid^="task-item-"]').first().should('have.class', 'task-item--completed');
  });

  it('valida campo obrigatório', () => {
    cy.get('[data-testid="task-add-button"]').click();
    cy.get('[data-testid="validation-error"]')
      .should('be.visible')
      .and('contain', 'obrigatório');
  });

  it('edita, exclui, filtra e persiste (Etapa 2)', () => {
    cy.get('[data-testid="task-title-input"]').type('Tarefa A');
    cy.get('[data-testid="task-priority-select"]').select('alta');
    cy.get('[data-testid="task-add-button"]').click();

    cy.get('[data-testid="task-title-input"]').type('Tarefa B');
    cy.get('[data-testid="task-add-button"]').click();

    cy.get('[data-testid="task-list"]').should('contain', 'Tarefa A').and('contain', 'Tarefa B');

    cy.contains('[data-testid^="task-title-"]', /^Tarefa A$/)
      .closest('[data-testid^="task-item-"]')
      .find('[data-testid^="task-edit-"]')
      .click();

    cy.get('[data-testid^="task-edit-title-"]').clear().type('Tarefa A editada');
    cy.get('[data-testid^="task-save-"]').click();
    cy.contains('Tarefa A editada').should('be.visible');

    cy.contains('[data-testid^="task-title-"]', /^Tarefa B$/)
      .closest('[data-testid^="task-item-"]')
      .find('[data-testid^="task-checkbox-"]')
      .check();

    cy.get('[data-testid="filter-pendentes"]').click();
    cy.contains('Tarefa A editada').should('be.visible');
    cy.contains('Tarefa B').should('not.exist');

    cy.get('[data-testid="filter-concluidas"]').click();
    cy.contains('Tarefa B').should('be.visible');

    cy.get('[data-testid="filter-todas"]').click();
    cy.contains('[data-testid^="task-title-"]', 'Tarefa A editada')
      .closest('[data-testid^="task-item-"]')
      .find('[data-testid^="task-delete-"]')
      .click();

    cy.contains('Tarefa A editada').should('not.exist');
    cy.contains('Tarefa B').should('be.visible');

    cy.reload();
    cy.contains('Tarefa B').should('be.visible');
    cy.contains('Tarefa A editada').should('not.exist');
  });
});
