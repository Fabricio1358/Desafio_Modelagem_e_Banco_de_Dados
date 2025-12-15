// src\routes\vendaRoutes.js
import { Router } from 'express'
import vendaController from '../controllers/vendaController.js'

const vendaRouter = Router()

vendaRouter.post('/', vendaController.createVendaController)
vendaRouter.get('/', vendaController.findAllVendasController)

vendaRouter.get('/:id', vendaController.findVendaByIdController)
vendaRouter.delete('/:id', vendaController.deleteVendaController)

export default vendaRouter