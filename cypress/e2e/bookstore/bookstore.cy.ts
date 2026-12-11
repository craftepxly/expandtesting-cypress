import { bookstorePage as page, bookstoreSignInPage as signIn } from '../../pages/bookstore/bookstore.page';
import books from '../../fixtures/books.json';

describe('Bookstore - catalogue', () => {
  beforeEach(() => page.visit());

  it('shows the book list with titles and prices', () => {
    page.heading().should('be.visible');
    books.forEach(({ title, price }) => {
      page.card(title).find('[data-testid^="price-"]').should('contain.text', `${price}€`);
    });
  });

  it('offers an Add To Cart action for every book', () => {
    page.cards().then(($cards) => {
      expect($cards.length).to.be.at.least(books.length);
      page.addToCartLinks().should('have.length', $cards.length);
    });
  });

  it('sorts by price ascending', () => {
    page.visit('?sort=asc');

    page.displayedPrices().should((prices) => {
      expect(prices.length, 'prices found').to.be.greaterThan(1);
      expect(prices).to.deep.eq([...prices].sort((a, b) => a - b));
    });
  });

  it('sorts by price descending', () => {
    page.visit('?sort=desc');

    page.displayedPrices().should((prices) => {
      expect(prices.length, 'prices found').to.be.greaterThan(1);
      expect(prices).to.deep.eq([...prices].sort((a, b) => b - a));
    });
  });

  it('finds a book with the search box', () => {
    page.search('Agile');

    page.card('Agile Testing').should('be.visible');
    cy.contains('#books .card-product-user', 'The DevOps Handbook').should('not.exist');
  });

  it('filters the list by category', () => {
    page.categoryLinks().should('have.length.at.least', 1).first().click({ force: true });

    cy.location('pathname').should('include', '/bookstore/books/categories/');
    page.cards().should('have.length.at.least', 1);
  });

  it('opens the detail page of a book', () => {
    page.titleLink('Agile Testing').click();

    cy.location('pathname').should('match', /\/bookstore\/books\/[a-f0-9]+$/);
    cy.contains('Agile Testing').should('be.visible');
    cy.contains('56€').should('be.visible');
  });
});

describe('Bookstore - cart', () => {
  it('adds a book to the cart', () => {
    page.visit();

    page.addToCart('The DevOps Handbook');
    page.visit();
    page.cartLink().click();

    cy.location('pathname').should('include', '/bookstore/cart');
    cy.contains('The DevOps Handbook').should('be.visible');
  });
});

describe('Bookstore - sign in', () => {
  it('navigates to the sign-in page from the header', () => {
    page.visit();

    page.signInLink().click();

    cy.location('pathname').should('include', '/bookstore/user/signin');
    signIn.password().should('be.visible');
  });

  it('does not sign in with invalid credentials', () => {
    signIn.visit();

    signIn.email().type('nobody@example.com');
    signIn.password().type('Wrong-Password-1', { log: false });
    signIn.submit().click();

    cy.location('pathname').should('include', '/bookstore/user/signin');
    signIn.password().should('be.visible');
  });
});
