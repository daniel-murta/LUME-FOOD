
const selectorsList ={
  cadastro : ("[href='/register']"),
  nomeCompleto : ("#name"),
  email : ("#email"),
  senha : ("#password"),
  criarConta : ("[type='submit']"),
  emailLogin : ("[placeholder='seu@email.com']"),
  senhalogin : ("[data-testid='login-input-password']"),
  Entrar : ("[data-testid='login-button-submit']"),
  Hamburguer : ("[data-testid='restaurant-card-cmn7mik7o000e7gjoqcbzjtyb']"),
  ChickenCrispy : ("[data-testid='add-to-cart-cmn7mik9s000z7gjo6r1uhrp1']"),
  MilkshakeChocolate : ("[data-testid='add-to-cart-cmn7mik9y00117gjocri0mlo9']"),
  carrinho : ("[style='font-size: 20px;']"),
  finalizarPedido : ("[data-testid='cart-button-checkout']"),
  endereco: ("#address"),
  formaPagamento : ("[data-testid='checkout-payment-credit_card']"),
  confirmaPedido : ("[type='submit']")

}

describe('Lume Food', () => {
  it('Criar conta', () => {
    cy.visit('/login')
    cy.get (selectorsList.cadastro).click()
    cy.get(selectorsList.nomeCompleto).clear().type("Teste da Silva")
    cy.get(selectorsList.email).clear().type("testesilva@teste.com.br")
    cy.get(selectorsList.senha).clear().type("123456")
    cy.get(selectorsList.criarConta).click()
  })
})

describe('Lume Food', () => {
  it('Login/compra', () => {
    cy.visit('/login')
    cy.get(selectorsList.emailLogin).type("testesilva@teste.com.br")
    cy.get(selectorsList.senhalogin).type("123456")
    cy.get(selectorsList.Entrar).click()
    cy.get('body').should('contain', 'Login realizado com sucesso!')
    cy.get(selectorsList.Hamburguer).click()
    cy.get(selectorsList.ChickenCrispy).click()
    cy.get(selectorsList.MilkshakeChocolate).click()
    cy.wait(2000)
    cy.get(selectorsList.carrinho).click()
    cy.get(selectorsList.finalizarPedido).click()
    cy.get(selectorsList.endereco).type('Rua um, 14, Centro, Lagoa Santa, MG')
    cy.get(selectorsList.formaPagamento).click()
    cy.get(selectorsList.confirmaPedido).click()

  })
})
