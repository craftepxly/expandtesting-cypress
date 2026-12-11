import { bmiPage, type BmiInput } from '../../pages/bmi/bmi.page';
import cases from '../../fixtures/bmi-cases.json';

describe('BMI Calculator', () => {
  beforeEach(() => bmiPage.visit());

  it('renders every input and both action buttons', () => {
    bmiPage.heading().should('be.visible');
    bmiPage.gender().should('be.visible').find('option').should('have.length', 2);
    bmiPage.age().should('be.visible');
    bmiPage.height().should('be.visible');
    bmiPage.weight().should('be.visible');
    bmiPage.calculateButton().should('be.visible');
    bmiPage.clearButton().should('be.visible');
  });

  it('starts with sample values and a hidden report', () => {
    bmiPage.gender().should('have.value', 'Female');
    bmiPage.age().should('have.value', '35');
    bmiPage.height().should('have.value', '190');
    bmiPage.weight().should('have.value', '70');
    bmiPage.report().should('have.css', 'visibility', 'hidden');
  });

  cases.forEach(({ name, bmi, category, ...input }) => {
    it(`calculates BMI for an adult: ${name}`, () => {
      bmiPage.fill(input as BmiInput);
      bmiPage.calculateAndExpect(bmi, category);
    });
  });

  it('hides the report when Clear is clicked', () => {
    bmiPage.fill({ gender: 'Male', age: 41, height: 181, weight: 81 });
    bmiPage.calculateButton().click();
    bmiPage.report().should('be.visible');

    bmiPage.clearButton().click();

    bmiPage.report().should('have.css', 'visibility', 'hidden');
  });
});
