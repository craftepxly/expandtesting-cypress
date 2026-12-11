export interface Car {
  id: string | number;
  name: string;
  price: string | number;
  image: string;
}

export const carsPage = {
  visit: () => cy.visit('/cars'),
  heading: () => cy.contains('h1', /Cars Showroom/i),
  homeLink: () => cy.contains('.breadcrumb a', 'Home'),
  list: () => cy.get('#car-list'),
  cards: () => cy.get('#car-list .card'),
  cardById: (id: string | number) => cy.get(`[data-testid="car-${id}"]`),
  names: () => cy.get('[data-testid="car-name"]'),
  prices: () => cy.get('[data-testid="car-price"]'),
};
