import { loginViaApiStatus, type NotesUser } from './notes-api';
import { notesLoginPage } from '../pages/notes/notes.page';

declare global {
  namespace Cypress {
    interface Chainable {
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      getByLabelText(label: string | RegExp): Chainable<JQuery<HTMLElement>>;
      loginToNotes(user: NotesUser): Chainable<void>;
    }
  }
}

Cypress.Commands.add('getByTestId', (testId: string) => cy.get(`[data-testid="${testId}"]`));

Cypress.Commands.add('getByLabelText', (label: string | RegExp) =>
  cy.contains('label', label).then(($label): Cypress.Chainable<JQuery<HTMLElement>> => {
    const forId = $label.attr('for');
    if (forId) return cy.get(`[id="${forId}"]`);
    const nested = $label.find('input, select, textarea');
    const control = (
      nested.length ? nested.first() : $label.parent().find('input, select, textarea').first()
    ) as JQuery<HTMLElement>;
    return cy.wrap(control);
  }),
);

Cypress.Commands.add('loginToNotes', (user: NotesUser) => {
  cy.session(
    ['notes', user.email],
    () => {
      notesLoginPage.visit();
      notesLoginPage.submitCredentials(user.email, user.password);
      notesLoginPage.logoutButton().should('be.visible');
    },
    {
      validate() {
        loginViaApiStatus(user).should('eq', 200);
      },
    },
  );
});

export {};
