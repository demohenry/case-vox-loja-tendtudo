# Loja TendTudo

Aplicação de e-commerce desenvolvida em Angular, com integração à API DummyJSON para simulação de dados de produtos e usuários.  
Possui fluxo de autenticação, gerenciamento de carrinho, aplicação de cupons de desconto e checkout protegido por autenticação.

---

## Tecnologias Utilizadas
- **Angular** 17+
- **RxJS**
- **TypeScript**
- **SCSS**
- **Phosphoricons**
- **DummyJSON API** (mock de dados)
- **SessionStorage** para persistência simples de dados
- **Git** para versionamento

---

## Instalação e Execução

### Clonar o repositório
```bash
git clone https://gitlab.com/demohenry/loja-tendtudo.git
cd loja-tendtudo
```

**Instale as dependências:**

   ```bash
   npm serve
   ```

**Execute o projeto:**

   ```bash
   npm serve
   ```

O projeto estará disponível em:

   ```bash
   http://localhost:4200
   ```


## Ponderações:

- Responsividade para as principais viewports mais utilizadas até a resolução de dispositivos moveis;
- Componente de paginação e seu funcionamento.
- Detalhes do pedido;
- footer da TendTudo;
- Fazer funcionar o campo de busca de produto com rxjs utilizando debounce;
- Poderia ter melhorado o fluxo de compra até o final, junto a area do usuário com diversas abas (pedidos, dados pessoais, endereços...);
- Poderia ter realizado o fluxo de cadastro de novo usuário e armazena-lo em sessionStore para fluxo de compra até finalização.
- Testes Unitários, gostaria muito de ter realizado testes unitários mais profundos tendo o funcionamento testado por todas as vias;
- Teria realizado um `toast` para trazer feedbacks visuais mais completos para todo e qualquer fluxo;
- Mínimo design-system integrado ao menos com cores primarias, secundarias, danger, warning armazenádas em variáveis na root para acessar globalmente;
