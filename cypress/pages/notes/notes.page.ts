const BASE = '/notes/app';

export const notesLoginPage = {
  visit: () => cy.visit(`${BASE}/login`),
  email: () => cy.getByTestId('login-email'),
  password: () => cy.getByTestId('login-password'),
  submit: () => cy.getByTestId('login-submit'),
  logoutButton: () => cy.getByTestId('logout'),
  alert: () => cy.get('[role="alert"], .alert, [data-testid="alert-message"]'),
  submitCredentials(email: string, password: string) {
    this.email().type(email);
    this.password().type(password, { log: false });
    this.submit().click();
  },
};

export const notesRegisterPage = {
  visit: () => cy.visit(`${BASE}/register`),
  email: () => cy.getByTestId('register-email'),
  name: () => cy.getByTestId('register-name'),
  password: () => cy.getByTestId('register-password'),
  confirmPassword: () => cy.getByTestId('register-confirm-password'),
  submit: () => cy.getByTestId('register-submit'),
  fill(user: { name: string; email: string; password: string }, confirm = user.password) {
    this.email().type(user.email);
    this.name().type(user.name);
    this.password().type(user.password, { log: false });
    this.confirmPassword().type(confirm, { log: false });
  },
};

export const notesHomePage = {
  visit: () => cy.visit(`${BASE}/`),
  addNoteButton: () => cy.getByTestId('add-new-note'),
  category: () => cy.getByTestId('note-category'),
  title: () => cy.getByTestId('note-title'),
  description: () => cy.getByTestId('note-description'),
  completed: () => cy.getByTestId('note-completed'),
  saveNote: () => cy.getByTestId('note-submit'),
  searchInput: () => cy.getByTestId('search-input'),
  searchButton: () => cy.getByTestId('search-btn'),
  cards: () => cy.getByTestId('note-card'),
  cardByTitle: (title: string) =>
    cy.contains('[data-testid="note-card-title"]', title).closest('[data-testid="note-card"]'),
  addNote(note: { title: string; description: string; category: string }) {
    this.addNoteButton().click();
    this.category().select(note.category);
    this.title().clear().type(note.title);
    this.description().clear().type(note.description);
    this.saveNote().click();
  },
  editNote(currentTitle: string, next: { title: string; description: string }) {
    this.cardByTitle(currentTitle).find('[data-testid="note-edit"]').click();
    this.title().clear().type(next.title);
    this.description().clear().type(next.description);
    this.saveNote().click();
  },
  toggleCompleted: (title: string) =>
    notesHomePage.cardByTitle(title).find('[data-testid="toggle-note-switch"]').click({ force: true }),
  deleteNote(title: string) {
    this.cardByTitle(title).find('[data-testid="note-delete"]').click();
    cy.getByTestId('note-delete-confirm').click();
  },
};
