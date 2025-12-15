// src\controllers\clienteController.js
import clienteService from '../services/clienteService.js'

async function createClienteController(request, res) { // POST /clientes
     const newCliente = request.body

     try {
          const createdCliente = await clienteService.createClienteService(newCliente)
          res.status(201).send(createdCliente)
     } catch (error) {
          res.status(400).send(error.message)
     }
}

async function findAllClientesController(request, res) { // GET /clientes
     try {
          const clientes = await clienteService.findAllClientesService()
          res.send(clientes)
     } catch (error) {
          res.status(404).send(error.message)
     }
}

async function findClienteByIdController(request, res) { // GET /clientes/:id
     const clienteId = request.params.id

     try {
          const cliente = await clienteService.findClienteByIdService(clienteId)
          return res.send({ cliente })
     } catch (error) {
          return res.status(404).send(error.message)
     }
}

async function updateClienteController(request, res) { // PUT /clientes/:id
     const clienteId = request.params.id
     const updatedCliente = request.body

     try {
          const response = await clienteService.updateClienteService(updatedCliente, clienteId)
          return res.status(200).send({
               mensagem: 'Cliente atualizado com sucesso',
               cliente: response
          });
     } catch (error) {
          return res.status(400).send(error.message)
     }
}

async function deleteClienteController(request, res) { // DELETE /clientes/:id
     const clienteId = request.params.id

     try {
          const response = await clienteService.deleteClienteService(clienteId)
          return res.status(200).send({
               mensagem: 'Cliente deletado com sucesso',
               cliente: response
          });
     } catch (error) {
          return res.status(400).send(error.message)
     }
}

export default {
     createClienteController,
     findAllClientesController,
     findClienteByIdController,
     updateClienteController,
     deleteClienteController
}