import { notesLoginPage, notesRegisterPage } from '../../pages/notes/notes.page';
import { deleteAccountViaApi, newNotesUser, registerViaApi } from '../../support/notes-api';

describe('Notes App - authentication', () => {
  describe('registration', () => {
    const user = newNotesUser();

    beforeEach(() => {
      cy.intercept('POST', '**/notes/api/users/register').as('register');
      notesRegisterPage.visit();
    });

    after(() => deleteAccountViaApi(user));

    it('registers a new account through the UI', () => {
      notesRegisterPage.fill(user);
      notesRegisterPage.submit().click();

      cy.wait('@register').its('response.statusCode').should('eq', 201);
      cy.contains(/success|created|login/i).should('be.visible');
    });

    it('does not call the API when the passwords do not match', () => {
      const other = newNotesUser();
      notesRegisterPage.fill(other, `${other.password}-different`);
      notesRegisterPage.submit().click();

      cy.get('@register.all').should('have.length', 0);
      cy.location('pathname').should('include', '/register');
    });
  });

  describe('login', () => {
    const user = newNotesUser();

    before(() => registerViaApi(user).should('eq', 201));
    after(() => deleteAccountViaApi(user));

    beforeEach(() => {
      cy.intercept('POST', '**/notes/api/users/login').as('login');
      notesLoginPage.visit();
    });

    it('logs in with valid credentials', () => {
      notesLoginPage.submitCredentials(user.email, user.password);

      cy.wait('@login').its('response.statusCode').should('eq', 200);
      notesLoginPage.logoutButton().should('be.visible');
      cy.location('pathname').should('not.include', '/login');
    });

    it('rejects a wrong password', () => {
      notesLoginPage.submitCredentials(user.email, 'Wrong-Password-1');

      cy.wait('@login').its('response.statusCode').should('eq', 401);
      notesLoginPage.alert().should('contain.text', 'Incorrect');
      notesLoginPage.logoutButton().should('not.exist');
    });

    it('rejects an unknown email', () => {
      notesLoginPage.submitCredentials(newNotesUser().email, 'Whatever-123');

      cy.wait('@login').its('response.statusCode').should('eq', 401);
      notesLoginPage.logoutButton().should('not.exist');
    });
  });
});
