// src\repositories\vendaRepository.js
import db from '../../database.js'

db.serialize(() => {
     db.run(`
        CREATE TABLE IF NOT EXISTS vendas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cliente_id INTEGER,
            data_venda DATETIME DEFAULT CURRENT_TIMESTAMP,
            total_venda REAL
        )
    `)

     db.run(`
        CREATE TABLE IF NOT EXISTS itens_venda (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            venda_id INTEGER,
            produto_id INTEGER,
            quantidade_item_venda INTEGER,
            preco_unitario_item_venda REAL,
            FOREIGN KEY(venda_id) REFERENCES vendas(id),
            FOREIGN KEY(produto_id) REFERENCES produtos(id)
        )
    `)
})

function createVendaRepository(vendaData) {
     return new Promise((resolve, reject) => {
          const { cliente_id, total_venda, itens } = vendaData

          // Valida se tem itens
          if (!itens || !Array.isArray(itens)) {
               return reject(new Error("O campo array 'itens' é obrigatório"))
          }

          db.run(`
            INSERT INTO vendas (cliente_id, total_venda)
            VALUES (?, ?)
        `, [cliente_id, total_venda], function (error) {

               if (error) {
                    return reject(error)
               }

               const vendaId = this.lastID

               const itensPromises = itens.map(item => {
                    return new Promise((resolveItem, rejectItem) => {
                         db.run(`
                              INSERT INTO itens_venda (venda_id, produto_id, quantidade_item_venda, preco_unitario_item_venda)
                              VALUES (?, ?, ?, ?)
                         `,
                              [vendaId, item.produto_id, item.quantidade_item_venda, item.preco_unitario_item_venda],
                              (error) => {
                                   if (error) rejectItem(error)
                                   else resolveItem()
                              })
                    })
               })

               Promise.all(itensPromises)
                    .then(() => {
                         resolve({ id: vendaId, ...vendaData })
                    })
                    .catch((error) => {
                         reject(error)
                    })
          })
     })
}

function findAllVendasRepository() {
     return new Promise((resolve, reject) => {
          db.all(`SELECT * FROM vendas`, [], (error, rows) => {
               if (error) reject(error)
               else resolve(rows)
          })
     })
}

function findVendaByIdRepository(id) {
     return new Promise((resolve, reject) => {
          db.get(`SELECT * FROM vendas WHERE id = ?`, [id], (error, row) => {
               if (error) reject(error)
               else resolve(row)
          })
     })
}

function deleteVendaRepository(id) {
     return new Promise((resolve, reject) => {
          db.run(`DELETE FROM vendas WHERE id = ?`, [id], (error) => {
               if (error) reject(error)
               else resolve({ message: "Venda deletado" })
          })
     })
}

export default {
     createVendaRepository,
     findAllVendasRepository,
     findVendaByIdRepository,
     deleteVendaRepository
}