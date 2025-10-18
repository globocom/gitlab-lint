describe("GitLab Lint API", () => {
  const baseUrl = "/";

  // Teste GET /
  it("GET / deve responder 200", () => {
    cy.request(baseUrl).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("name", "gitlab-lint API");
      expect(res.body).to.have.property("version");
    });
  });
});
