// src\repositories\produtoRepository.js
import db from '../../database.js'

db.run(`
          CREATE TABLE IF NOT EXISTS produtos (
               id INTEGER PRIMARY KEY AUTOINCREMENT,
               nome_produto TEXT NOT NULL,
               descricao_produto TEXT,
               preco_produto REAL NOT NULL,
               estoque_produto INTEGER NOT NULL
          )
     `
)

function createProdutoRepository(newProduto) {
     return new Promise((resolve, reject) => {
          const { nome_produto, descricao_produto, preco_produto, estoque_produto } = newProduto
          db.run(`INSERT INTO produtos (nome_produto, descricao_produto, preco_produto, estoque_produto) VALUES (?, ?, ?, ?)`,
               [nome_produto, descricao_produto, preco_produto, estoque_produto],
               function (error) {
                    if (error) reject(error)
                    else resolve({ id: this.lastID, ...newProduto })
               })
     })
}

function findAllProdutosRepository() {
     return new Promise((resolve, reject) => {
          db.all(`SELECT * FROM produtos`, [], (error, rows) => {
               if (error) reject(error)
               else resolve(rows)
          })
     })
}

function findProdutoByIdRepository(id) {
     return new Promise((resolve, reject) => {
          db.get(`SELECT * FROM produtos WHERE id = ?`, [id], (error, row) => {
               if (error) reject(error)
               else resolve(row)
          })
     })
}

function updateProdutoRepository(produto, id) {
     return new Promise((resolve, reject) => {
          const { nome_produto, descricao_produto, preco_produto, estoque_produto } = produto
          db.run(`UPDATE produtos SET nome_produto=?, descricao_produto=?, preco_produto=?, estoque_produto=? WHERE id=?`,
               [nome_produto, descricao_produto, preco_produto, estoque_produto, id],
               function (error) {
                    if (error) {
                         reject(error)
                    } else if (this.changes === 0) {
                         reject(new Error("Produto não encontrado para atualização"))
                    } else {
                         resolve(produto)
                    }
               })
     })
}

function deleteProdutoRepository(id) {
     return new Promise((resolve, reject) => {
          db.run(`DELETE FROM produtos WHERE id = ?`, [id], function (error) {
               if (error) {
                    reject(error)
               } else if (this.changes === 0) {
                    resolve({ message: "Produto deletado (ou já não existia)" })
               } else {
                    resolve({ message: "Produto deletado com sucesso" })
               }
          })
     })
}

export default {
     createProdutoRepository,
     findAllProdutosRepository,
     findProdutoByIdRepository,
     updateProdutoRepository,
     deleteProdutoRepository
}