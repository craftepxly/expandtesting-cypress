export const colorWheelPage = {
  visit: () => cy.visit('/color-wheel'),
  heading: () => cy.contains(/Color Wheel Game/i),
  instruction: () => cy.contains(/Select the correct color pointed by arrow/i),
  playButton: () => cy.contains('button, a', 'Play Game'),
  resetButton: () => cy.contains('button, a', 'Reset Game'),
  domSnapshot: (): Cypress.Chainable<string> => cy.get('body').then(($b) => $b.html()),
};
