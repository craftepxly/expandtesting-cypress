const linesOf = ($body: JQuery<HTMLElement>): string[] =>
  String($body.prop('innerText') ?? '')
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

export const snapshotLines = (): Cypress.Chainable<string[]> =>
  cy.get('body').then(($body) => linesOf($body));

export const expectNewText = (before: string[], assertion: (added: string) => void): void => {
  cy.get('body').should(($body) => {
    const added = linesOf($body)
      .filter((line) => !before.includes(line))
      .join('\n');
    assertion(added);
  });
};
