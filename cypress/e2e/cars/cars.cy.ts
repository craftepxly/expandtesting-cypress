import { carsPage as page, type Car } from '../../pages/cars/cars.page';

describe('Cars Showroom - API', () => {
  it('returns a non-empty list of cars with the expected fields', () => {
    cy.request('/api/cars').then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.cars).to.be.an('array').that.is.not.empty;
      (body.cars as Car[]).forEach((car) => {
        expect(car).to.have.all.keys('id', 'name', 'price', 'image');
      });
    });
  });
});

describe('Cars Showroom - UI', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/cars').as('getCars');
    page.visit();
  });

  it('shows the page title and heading', () => {
    cy.title().should('match', /Cars Showroom/i);
    page.heading().should('be.visible');
  });

  it('renders one card for every car returned by the API', () => {
    cy.wait('@getCars')
      .its('response.body.cars')
      .then((cars: Car[]) => {
        page.cards().should('have.length', cars.length);
        page.names().should('have.length', cars.length);
        page.prices().should('have.length', cars.length);
      });
  });

  it('shows the name, price and image of each car', () => {
    cy.wait('@getCars')
      .its('response.body.cars')
      .then((cars: Car[]) => {
        cars.forEach((car) => {
          page.cardById(car.id).within(() => {
            cy.get('[data-testid="car-name"]').should('have.text', car.name);
            cy.get('[data-testid="car-price"]').should('contain.text', String(car.price));
            cy.get('img').should('have.attr', 'alt', car.name);
          });
        });
      });
  });

  it('navigates back to the practice home page', () => {
    page.homeLink().click();

    cy.location('pathname').should('eq', '/');
  });

  it.skip('[known bug] does not overflow horizontally on a phone viewport - #core has min-width: 500px', () => {
    cy.viewport('iphone-x');
    page.heading().should('be.visible');
    cy.document().should((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth + 1);
    });
  });
});
