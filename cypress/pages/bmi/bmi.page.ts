export interface BmiInput {
  gender: 'Female' | 'Male';
  age: number;
  height: number;
  weight: number;
}

export const bmiPage = {
  visit: () => cy.visit('/bmi'),
  heading: () => cy.contains('h1', /BMI Calculator/i),
  gender: () => cy.get('#gender'),
  age: () => cy.get('#age'),
  height: () => cy.get('#height'),
  weight: () => cy.get('#weight'),
  calculateButton: () => cy.contains('button', 'Calculate'),
  clearButton: () => cy.contains('button', 'Clear'),
  report: () => cy.get('#divResult'),

  fill({ gender, age, height, weight }: BmiInput) {
    this.gender().select(gender);
    this.age().clear().type(String(age));
    this.height().clear().type(String(height));
    this.weight().clear().type(String(weight));
  },

  calculateAndExpect(expectedBmi: number, categoryPattern: string) {
    this.calculateButton().click();
    this.report().should('be.visible');
    this.report().should(($report) => {
      const valueText = `${$report.find('#BMI').text()} ${$report.find('#indicator').text()}`;
      const numbers = (valueText.match(/\d+(\.\d+)?/g) ?? []).map(Number);
      expect(
        numbers.some((n) => Math.abs(n - expectedBmi) <= 0.1),
        `BMI close to ${expectedBmi} in "${valueText.trim()}"`,
      ).to.eq(true);
      expect($report.text()).to.match(new RegExp(categoryPattern, 'i'));
    });
  },
};
