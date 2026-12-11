import { uniqueId } from './helpers/data';

export interface NotesUser {
  name: string;
  email: string;
  password: string;
}

export interface NoteInput {
  title: string;
  description: string;
  category: 'Home' | 'Work' | 'Personal';
}

interface NoteDto extends NoteInput {
  id: string;
}

export const newNotesUser = (): NotesUser => {
  const id = uniqueId();
  return { name: `QA ${id}`, email: `qa.${id}@example.com`, password: `Pw!${id}A1` };
};

const api = (path: string): string => `${Cypress.expose('notesApiPath')}${path}`;
const authHeader = (token: string) => ({ 'x-auth-token': token });

export const registerViaApi = (user: NotesUser): Cypress.Chainable<number> =>
  cy
    .request('POST', api('/users/register'), {
      name: user.name,
      email: user.email,
      password: user.password,
    })
    .its('status');

export const loginViaApiStatus = (user: NotesUser): Cypress.Chainable<number> =>
  cy
    .request({
      method: 'POST',
      url: api('/users/login'),
      body: { email: user.email, password: user.password },
      failOnStatusCode: false,
      log: false,
    })
    .its('status');

export const loginViaApi = (user: NotesUser): Cypress.Chainable<string> =>
  cy
    .request('POST', api('/users/login'), { email: user.email, password: user.password })
    .its('body.data.token')
    .then((token) => token as unknown as string);

export const createNoteViaApi = (token: string, note: NoteInput): Cypress.Chainable<NoteDto> =>
  cy
    .request({ method: 'POST', url: api('/notes'), headers: authHeader(token), body: note })
    .its('body.data')
    .then((data) => data as unknown as NoteDto);

export const deleteAllNotesViaApi = (token: string): void => {
  cy.request({ url: api('/notes'), headers: authHeader(token) })
    .its('body.data')
    .then((notes) => {
      (notes as unknown as NoteDto[]).forEach((note) => {
        cy.request({ method: 'DELETE', url: api(`/notes/${note.id}`), headers: authHeader(token) });
      });
    });
};

export const deleteAccountViaApi = (user: NotesUser): void => {
  cy.request({
    method: 'POST',
    url: api('/users/login'),
    body: { email: user.email, password: user.password },
    failOnStatusCode: false,
    log: false,
  }).then((res) => {
    const token = res.body?.data?.token as string | undefined;
    if (res.status === 200 && token) {
      cy.request({
        method: 'DELETE',
        url: api('/users/delete-account'),
        headers: authHeader(token),
        failOnStatusCode: false,
      });
    }
  });
};
