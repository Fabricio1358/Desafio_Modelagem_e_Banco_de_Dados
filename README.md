# Desafio DNCommerce - API de Gestão de Vendas

API desenvolvida em Node.js com SQLite para gerenciamento de clientes, produtos e vendas.

## 🚀 Como Rodar

1. Clone o repositório.
2. Instale as dependências: `npm install`
3. Rode o servidor: `npm start`
4. Acesse: `http://localhost:3000`

## 🗂️ Estrutura do Banco de Dados

O sistema possui 3 entidades principais:

- **Clientes:** (id, nome, email, telefone)
- **Produtos:** (id, nome, descricao, preco, estoque)
- **Vendas:** (id, cliente_id, total, data)
  - **ItensVenda:** (id, venda_id, produto_id, quantidade, preco_unitario)

## 🔗 Rotas da API

### Clientes

- GET `/clientes` - Lista todos
- GET `/clientes/:id` - Lista cliente específico
- POST `/clientes` - Cria novo
- PUT `/clientes/:id` - Atualiza dados
- DELETE `/clientes/:id` - Remove

### Produtos

- GET `/produtos` - Lista todos
- GET `/produtos/:id` - Lista produto específico
- POST `/produtos` - Cria novo
- PUT `/produtos/:id` - Atualiza
- DELETE `/produtos/:id` - Remove

### Vendas

- GET `/vendas` - Lista todas
- GET `/vendas/:id` - Lista venda específica
- POST `/vendas` - Registra venda (Requer array 'itens')
- DELETE `/vendas/:id` - Cancela/Remove venda

Vendas não possuí qualquer tipo de atualização afim de profissionalidade

## Imagem dos esquemas do banco de dados

```mermaid
erDiagram
    CLIENTES ||--o{ VENDAS : realiza
    CLIENTES {
        int id PK
        string nome
        string email
        string telefone
    }

    PRODUTOS ||--o{ ITENS_VENDA : contem
    PRODUTOS {
        int id PK
        string nome
        string descricao
        float preco
        int estoque
    }

    VENDAS ||--|{ ITENS_VENDA : possui
    VENDAS {
        int id PK
        int cliente_id FK
        float total_venda
        datetime data_venda
    }

    ITENS_VENDA {
        int id PK
        int venda_id FK
        int produto_id FK
        int quantidade
        float preco_unitario
    }
