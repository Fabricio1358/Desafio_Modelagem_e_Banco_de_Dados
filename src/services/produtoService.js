// src\services\produtoService.js
import produtoRepository from '../repositories/produtoRepository.js'

async function createProdutoService(newProduto) {
     const createdProduto = await produtoRepository.createProdutoRepository(
          newProduto
     )
     if (!createdProduto) throw new Error("Erro ao criar produto")
     return createdProduto
}

async function findAllProdutosService() {
     const produtos = await produtoRepository.findAllProdutosRepository()
     return produtos
}

async function findProdutoByIdService(produtoId) {
     const produto = await produtoRepository.findProdutoByIdRepository(produtoId)
     if (!produto) throw new Error("Produto não encontrado")
     return produto
}

async function updateProdutoService(updatedProduto, produtoId) {
     const produto = await produtoRepository.findProdutoByIdRepository(produtoId)
     if (!produto) throw new Error("Produto não encontrado")
     const response = await produtoRepository.updateProdutoRepository(updatedProduto, produtoId)
     return response
}

async function deleteProdutoService(produtoId) {
     const produto = await produtoRepository.findProdutoByIdRepository(produtoId)
     if (!produto) throw new Error("Produto não encontrado")
     const response = await produtoRepository.deleteProdutoRepository(produtoId)
     return response
}

export default {
     createProdutoService,
     findAllProdutosService,
     findProdutoByIdService,
     updateProdutoService,
     deleteProdutoService
}