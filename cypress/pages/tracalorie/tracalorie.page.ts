export const tracaloriePage = {
  visit: () => cy.visit('/tracalorie/'),
  meal: () => cy.get('#item-name'),
  calories: () => cy.get('#item-calories'),
  addButton: () => cy.get('.add-btn'),
  updateButton: () => cy.get('.update-btn'),
  deleteButton: () => cy.get('.delete-btn'),
  backButton: () => cy.get('.back-btn'),
  clearAll: () => cy.contains('a.clear-btn', 'Clear All'),
  totalCalories: () => cy.get('.total-calories'),
  item: (name: string) => cy.contains('#item-list li', name),

  addMeal(name: string, calories: number) {
    this.meal().clear().type(name);
    this.calories().clear().type(String(calories));
    this.addButton().click();
  },

  startEditing(name: string) {
    this.item(name).find('.edit-item').click();
  },

  expectTotal(total: number) {
    this.totalCalories().invoke('text').should('match', new RegExp(`^\\s*${total}\\s*$`));
  },
};
