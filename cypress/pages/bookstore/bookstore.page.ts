export const bookstorePage = {
  visit: (query = '') => cy.visit(`/bookstore${query}`),
  heading: () => cy.contains('h1', 'Books List'),
  signInLink: () => cy.getByTestId('goto-signin'),
  cartLink: () => cy.get('a[href="/bookstore/cart"]'),
  searchInput: () => cy.get('#search-input'),
  searchButton: () => cy.get('#search-btn'),
  categoryLinks: () => cy.get('a[data-testid^="category-"]'),
  cards: () => cy.get('#books .card-product-user'),
  card: (title: string) => cy.contains('#books .card-product-user', title),
  addToCartLinks: () => cy.get('a[data-testid^="cart-"]'),
  titleLink: (title: string) => cy.contains('#books .card-product-user a', title),

  addToCart(title: string) {
    this.card(title).find('a[data-testid^="cart-"]').click();
  },

  search(keyword: string) {
    this.searchInput().clear().type(keyword);
    this.searchButton().click();
  },

  displayedPrices(): Cypress.Chainable<number[]> {
    return cy
      .get('[data-testid^="price-"]')
      .then(($prices) => $prices.toArray().map((el) => parseFloat((el.textContent ?? '').replace(',', '.'))));
  },
};

export const bookstoreSignInPage = {
  visit: () => cy.visit('/bookstore/user/signin'),
  email: () => cy.get('input[type="email"], input[name="email"]').first(),
  password: () => cy.get('input[type="password"]').first(),
  submit: () => cy.get('form').find('button[type="submit"], input[type="submit"]').first(),
};
