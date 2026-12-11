export const RULES = {
  length: 'Must be at least 8 characters long.',
  lowercase: 'Must contain a lowercase letter.',
  uppercase: 'Must contain an uppercase letter.',
  numberOrSpecial: 'Must contain a number or special character.',
} as const;

export type RuleKey = keyof typeof RULES;
export const RULE_KEYS = Object.keys(RULES) as RuleKey[];

const stateOf = ($rule: JQuery<HTMLElement>): string => {
  const el = $rule[0];
  const style = el.ownerDocument.defaultView!.getComputedStyle(el);
  return [el.className, el.innerHTML, style.color, style.textDecorationLine].join('|');
};

export const passwordCheckerPage = {
  visit: () => cy.visit('/secure-password-checker'),
  input: () => cy.get('input[type="password"], input[type="text"]').first(),
  rule: (key: RuleKey) => cy.contains('li', RULES[key]),

  captureBaseline(): Cypress.Chainable<Record<RuleKey, string>> {
    const baseline = {} as Record<RuleKey, string>;
    RULE_KEYS.forEach((key) => {
      this.rule(key).then(($rule) => {
        baseline[key] = stateOf($rule);
      });
    });
    return cy.wrap(baseline);
  },

  expectSatisfied(key: RuleKey, baseline: Record<RuleKey, string>) {
    this.rule(key).should(($rule) => expect(stateOf($rule), `rule "${key}" changed`).not.to.eq(baseline[key]));
  },

  expectUnsatisfied(key: RuleKey, baseline: Record<RuleKey, string>) {
    this.rule(key).should(($rule) => expect(stateOf($rule), `rule "${key}" unchanged`).to.eq(baseline[key]));
  },
};
