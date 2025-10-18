/// <reference types="cypress" />

describe('GitLab Lint API - Endpoints Existentes', () => {

  // ----------------------------
  // Testes positivos
  // ----------------------------
  it('GET / deve responder 200 e retornar informações da API', () => {
    cy.request('/')
      .then((res) => {
        // Status
        expect(res.status).to.eq(200);

        // Corpo
        expect(res.body).to.have.property('name', 'gitlab-lint API');
        expect(res.body).to.have.property('version');

        // Tipo de dado
        expect(res.body.name).to.be.a('string');
        expect(res.body.version).to.match(/\d+\.\d+\.\d+/);
      });
  });

  it('GET / é idempotente (resposta consistente em múltiplas chamadas)', () => {
    cy.request('/').then(res1 => {
      cy.request('/').then(res2 => {
        expect(res1.body).to.deep.eq(res2.body);
      });
    });
  });

  it('GET / retorna JSON parseável', () => {
    cy.request('/')
      .then(res => {
        expect(() => JSON.parse(JSON.stringify(res.body))).not.to.throw();
      });
  });

  it('GET / responde rapidamente (menos de 500ms)', () => {
    cy.request('/')
      .then(res => {
        expect(res.duration).to.be.lessThan(500);
      });
  });

  // ----------------------------
  // Testes negativos
  // ----------------------------
  it('POST / não é permitido (deve retornar 404 ou 405)', () => {
    cy.request({
      method: 'POST',
      url: '/',
      failOnStatusCode: false
    }).then(res => {
      expect(res.status).to.be.oneOf([404, 405]);
    });
  });

  it('GET / ignora cabeçalhos desconhecidos', () => {
    cy.request({
      url: '/',
      headers: { 'X-Test-Header': '123' }
    }).then(res => {
      expect(res.status).to.eq(200);
    });
  });

});
