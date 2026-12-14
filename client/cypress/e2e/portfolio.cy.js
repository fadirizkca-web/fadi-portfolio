describe("Portfolio Website", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });

  it("loads the portfolio homepage", () => {
    cy.get("body").should("be.visible");
  });

  it("displays the portfolio navigation", () => {
    cy.get("nav").should("exist");
  });

  it("loads the About page", () => {
    cy.contains("About").click();
    cy.url().should("include", "about");
  });

  it("loads the Projects page", () => {
    cy.contains("Projects").click();
    cy.url().should("include", "project");
  });

  it("loads the Contact page", () => {
    cy.contains("Contact").click();
    cy.url().should("include", "contact");
  });
});