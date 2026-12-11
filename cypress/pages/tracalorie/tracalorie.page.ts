export const tracaloriePage = {
  visit: () => cy.visit('/tracalorie/'),
  meal: () => cy.getByLabelText(/^\s*Meal\s*$/),
  calories: () => cy.getByLabelText(/^\s*Calories\s*$/),
  addButton: () => cy.contains('button, a, input[type="button"], input[type="submit"]', 'Add Meal'),
  updateButton: () => cy.contains('button, a, input[type="button"], input[type="submit"]', 'Update Meal'),
  deleteButton: () => cy.contains('button, a, input[type="button"], input[type="submit"]', 'Delete Meal'),
  backButton: () => cy.contains('button, a, input, .back-btn', /Back/),
  clearAll: () => cy.contains('a, button', 'Clear All'),
  totalCalories: () => cy.contains(/Total Calories/i),
  item: (name: string) => cy.contains('li', name),

  addMeal(name: string, calories: number) {
    this.meal().clear().type(name);
    this.calories().clear().type(String(calories));
    this.addButton().click();
  },

  startEditing(name: string) {
    this.item(name).find('.edit-item').click();
  },

  expectTotal(total: number) {
    this.totalCalories()
      .invoke('text')
      .should('match', new RegExp(`Total Calories:?\\s*${total}\\b`, 'i'));
  },
};
