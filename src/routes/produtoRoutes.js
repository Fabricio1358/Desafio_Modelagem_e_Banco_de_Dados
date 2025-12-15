// src\routes\produtoRoutes.js
import { Router } from 'express'
import produtoController from '../controllers/produtoController.js'

const produtoRouter = Router()

produtoRouter.post('/', produtoController.createProdutoController)
produtoRouter.get('/', produtoController.findAllProdutosController)

produtoRouter.get('/:id', produtoController.findProdutoByIdController)
produtoRouter.put('/:id', produtoController.updateProdutoController)
produtoRouter.delete('/:id', produtoController.deleteProdutoController)

export default produtoRouter