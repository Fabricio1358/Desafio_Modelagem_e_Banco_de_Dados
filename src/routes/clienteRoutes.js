// src\routes\clienteRoutes.js
import { Router } from 'express'
import clienteController from '../controllers/clienteController.js'

const clienteRouter = Router()

clienteRouter.post('/', clienteController.createClienteController)
clienteRouter.get('/', clienteController.findAllClientesController)

clienteRouter.get('/:id', clienteController.findClienteByIdController)
clienteRouter.put('/:id', clienteController.updateClienteController)
clienteRouter.delete('/:id', clienteController.deleteClienteController)

export default clienteRouter