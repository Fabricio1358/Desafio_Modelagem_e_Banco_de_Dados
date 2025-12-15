// database.js
import sqlite3 from 'sqlite3'

const db = new sqlite3.Database('library_db.sqlite', (error) => {
     if (error) {
          console.log("Erro ao conectar ao banco de dados: ", error.message)
     } else {
          console.log("Conectado com sucesso ao banco de dados SQLite!")
     }
})

export default db