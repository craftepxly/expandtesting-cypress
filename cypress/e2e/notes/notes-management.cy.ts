import { notesHomePage } from '../../pages/notes/notes.page';
import {
  createNoteViaApi,
  deleteAccountViaApi,
  deleteAllNotesViaApi,
  loginViaApi,
  newNotesUser,
  registerViaApi,
} from '../../support/notes-api';

describe('Notes App - notes management (authenticated)', () => {
  const user = newNotesUser();
  let token = '';

  before(() => {
    registerViaApi(user).should('eq', 201);
    loginViaApi(user).then((value) => {
      token = value;
    });
  });

  after(() => deleteAccountViaApi(user));

  beforeEach(() => {
    cy.loginToNotes(user);
    deleteAllNotesViaApi(token);
  });

  it('creates a note and shows it in the list', () => {
    cy.intercept('POST', '**/notes/api/notes').as('createNote');
    notesHomePage.visit();

    notesHomePage.addNote({ title: 'Buy groceries', description: 'Milk, eggs and bread', category: 'Home' });

    cy.wait('@createNote').its('response.statusCode').should('eq', 200);
    notesHomePage.cardByTitle('Buy groceries').should('contain.text', 'Milk, eggs and bread');
  });

  it('shows notes that already exist for the account', () => {
    createNoteViaApi(token, { title: 'Prepare report', description: 'Quarterly numbers', category: 'Work' });
    notesHomePage.visit();

    notesHomePage.cardByTitle('Prepare report').should('be.visible');
  });

  it('edits an existing note', () => {
    cy.intercept('PUT', '**/notes/api/notes/*').as('updateNote');
    createNoteViaApi(token, { title: 'Old title', description: 'Old description', category: 'Personal' });
    notesHomePage.visit();

    notesHomePage.editNote('Old title', { title: 'New title', description: 'New description' });

    cy.wait('@updateNote').its('response.statusCode').should('eq', 200);
    notesHomePage.cardByTitle('New title').should('contain.text', 'New description');
    cy.contains('Old title').should('not.exist');
  });

  it('marks a note as completed', () => {
    cy.intercept('PATCH', '**/notes/api/notes/*').as('toggleNote');
    createNoteViaApi(token, { title: 'Finish tests', description: 'Cypress suite', category: 'Work' });
    notesHomePage.visit();

    notesHomePage.toggleCompleted('Finish tests');

    cy.wait('@toggleNote').its('response.body.data.completed').should('eq', true);
  });

  it('deletes a note', () => {
    cy.intercept('DELETE', '**/notes/api/notes/*').as('deleteNote');
    createNoteViaApi(token, { title: 'Temporary note', description: 'Delete me', category: 'Home' });
    notesHomePage.visit();

    notesHomePage.deleteNote('Temporary note');

    cy.wait('@deleteNote').its('response.statusCode').should('eq', 200);
    cy.contains('Temporary note').should('not.exist');
  });

  it('filters notes with the search box', () => {
    createNoteViaApi(token, { title: 'Alpha plan', description: 'First note', category: 'Work' });
    createNoteViaApi(token, { title: 'Beta plan', description: 'Second note', category: 'Work' });
    notesHomePage.visit();

    notesHomePage.searchInput().type('Alpha');
    notesHomePage.searchButton().click();

    notesHomePage.cardByTitle('Alpha plan').should('be.visible');
    cy.contains('Beta plan').should('not.exist');
  });

  it('does not save a note whose title is too short', () => {
    cy.intercept('POST', '**/notes/api/notes').as('createNote');
    notesHomePage.visit();

    notesHomePage.addNote({ title: 'ab', description: 'Valid description', category: 'Home' });

    cy.get('@createNote.all').should('have.length', 0);
    notesHomePage.title().should('be.visible');
  });
});
