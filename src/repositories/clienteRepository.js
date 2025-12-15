// src\repositories\clienteRepository.js
import db from '../../database.js'

// 1. Criação da Tabela de Clientes
// Ela não depende de ninguém, então é uma das primeiras a serem criadas
db.run(`
    CREATE TABLE IF NOT EXISTS clientes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome_cliente TEXT NOT NULL,
        email_cliente TEXT UNIQUE NOT NULL,
        telefone_cliente TEXT
    )
`)

// 2. Função de criar cliente
function createClienteRepository(newCliente) {
     return new Promise((resolve, reject) => {
          const { nome_cliente, email_cliente, telefone_cliente } = newCliente
          db.run(`
            INSERT INTO clientes (nome_cliente, email_cliente, telefone_cliente)
            VALUES (?, ?, ?)
        `, [nome_cliente, email_cliente, telefone_cliente], function (error) {
               if (error) {
                    reject(error)
               } else {
                    resolve({ id: this.lastID, ...newCliente })
               }
          })
     })
}

function findAllClientesRepository() {
     return new Promise((resolve, reject) => {
          db.all(`SELECT * FROM clientes`, [], (error, rows) => {
               if (error) reject(error)
               else resolve(rows)
          })
     })
}

function findClienteByIdRepository(id) {
     return new Promise((resolve, reject) => {
          db.get(`SELECT * FROM clientes WHERE id = ?`, [id], (error, row) => {
               if (error) reject(error)
               else resolve(row)
          })
     })
}

function updateClienteRepository(cliente, id) {
     return new Promise((resolve, reject) => {
          const { nome_cliente, email_cliente, telefone_cliente } = cliente
          db.run(`UPDATE clientes SET nome_cliente=?, email_cliente=?, telefone_cliente=? WHERE id=?`,
               [nome_cliente, email_cliente, telefone_cliente, id],
               function (error) {
                    if (error) {
                         reject(error)
                    } else if (this.changes === 0) {
                         reject(new Error("Cliente não encontrado para atualização"))
                    } else {
                         resolve(cliente)
                    }
               })
     })
}

function deleteClienteRepository(id) {
     return new Promise((resolve, reject) => {
          db.run(`DELETE FROM clientes WHERE id = ?`, [id], (error) => {
               if (error) reject(error)
               else resolve({ message: "Cliente deletado" })
          })
     })
}

export default {
     createClienteRepository,
     findClienteByIdRepository,
     findAllClientesRepository,
     updateClienteRepository,
     deleteClienteRepository
}