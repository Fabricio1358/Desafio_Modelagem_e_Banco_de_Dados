// src\controllers\produtoController.js
import produtoService from '../services/produtoService.js'

async function createProdutoController(request, res) { // POST /produtos
     const newProduto = request.body

     try {
          const createdProduto = await produtoService.createProdutoService(newProduto)
          res.status(201).send(createdProduto)
     } catch (error) {
          res.status(500).send(error.message)
     }
}

async function findAllProdutosController(request, res) { // GET /produtos
     try {
          const produtos = await produtoService.findAllProdutosService()
          res.send(produtos)
     } catch (error) {
          res.status(404).send(error.message)
     }
}

async function findProdutoByIdController(request, res) { // GET /produtos/:id
     const produtoId = request.params.id

     try {
          const produto = await produtoService.findProdutoByIdService(produtoId)
          return res.send({ produto })
     } catch (error) {
          return res.status(404).send(error.message)
     }
}

async function updateProdutoController(request, res) { // PUT /produtos/:id
     const produtoId = request.params.id
     const updatedProduto = request.body

     try {
          const response = await produtoService.updateProdutoService(updatedProduto, produtoId)
          return res.status(200).send({
               mensagem: 'Produto atualizado com sucesso',
               produto: response
          });
     } catch (error) {
          return res.status(400).send(error.message)
     }
}

async function deleteProdutoController(request, res) { // DELETE /produtos/:id
     const produtoId = request.params.id

     try {
          const response = await produtoService.deleteProdutoService(produtoId)
          return res.status(200).send({
               mensagem: 'Produto deletado com sucesso',
               produto: response
          });
     } catch (error) {
          return res.status(400).send(error.message)
     }
}

export default {
     createProdutoController,
     findAllProdutosController,
     findProdutoByIdController,
     updateProdutoController,
     deleteProdutoController
}