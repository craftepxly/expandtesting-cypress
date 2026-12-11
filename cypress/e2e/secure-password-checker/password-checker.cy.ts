import {
  passwordCheckerPage as page,
  RULES,
  RULE_KEYS,
  type RuleKey,
} from '../../pages/secure-password-checker/password-checker.page';
import cases from '../../fixtures/password-cases.json';

describe('Secure Password Checker', () => {
  let baseline: Record<RuleKey, string>;

  beforeEach(() => {
    page.visit();
    page.captureBaseline().then((state) => {
      baseline = state;
    });
  });

  it('lists the four password rules and an empty password field', () => {
    page.input().should('be.visible').and('have.value', '');
    RULE_KEYS.forEach((key) => cy.contains('li', RULES[key]).should('be.visible'));
  });

  cases.forEach(({ name, value, met }) => {
    it(`marks the right rules as satisfied: ${name}`, () => {
      page.input().type(value, { log: false });

      RULE_KEYS.forEach((key) => {
        if (met.includes(key)) page.expectSatisfied(key, baseline);
        else page.expectUnsatisfied(key, baseline);
      });
    });
  });

  it('resets every rule when the password is cleared', () => {
    page.input().type('Abcdef1!', { log: false });
    RULE_KEYS.forEach((key) => page.expectSatisfied(key, baseline));

    page.input().clear();

    RULE_KEYS.forEach((key) => page.expectUnsatisfied(key, baseline));
  });

  it('updates live as the password is typed character by character', () => {
    page.input().type('abcdefg', { log: false });
    page.expectUnsatisfied('length', baseline);

    page.input().type('h', { log: false });

    page.expectSatisfied('length', baseline);
  });
});
