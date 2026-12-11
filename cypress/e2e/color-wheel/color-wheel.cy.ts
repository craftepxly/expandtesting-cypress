import { colorWheelPage as page } from '../../pages/color-wheel/color-wheel.page';

describe('Color Wheel game', () => {
  beforeEach(() => page.visit());

  it('shows the game title, the instruction and both controls', () => {
    page.heading().should('be.visible');
    page.instruction().should('be.visible');
    page.playButton().should('be.visible');
    page.resetButton().should('be.visible');
  });

  it('starts a round: the page reacts when Play Game is clicked', () => {
    page.domSnapshot().then((before) => {
      page.playButton().click();

      cy.get('body').should(($body) => expect($body.html()).not.to.eq(before));
    });
  });

  it('keeps the controls usable after playing and resetting', () => {
    page.playButton().click();
    page.resetButton().click();

    page.playButton().should('be.visible');
    page.resetButton().should('be.visible');
    page.instruction().should('be.visible');
  });

  it('can start a new round after a reset', () => {
    page.playButton().click();
    page.resetButton().click();

    page.domSnapshot().then((afterReset) => {
      page.playButton().click();

      cy.get('body').should(($body) => expect($body.html()).not.to.eq(afterReset));
    });
  });
});
