// src\services\clienteService.js
import clienteRepository from '../repositories/clienteRepository.js'

async function createClienteService(newCliente) {
     const createdCliente = await clienteRepository.createClienteRepository(
          newCliente
     )
     if (!createdCliente) throw new Error("Erro ao criar cliente")
     return createdCliente
}

async function findAllClientesService() {
     const clientes = await clienteRepository.findAllClientesRepository()
     return clientes
}

async function findClienteByIdService(clienteId) {
     const cliente = await clienteRepository.findClienteByIdRepository(clienteId)
     if (!cliente) throw new Error("Cliente não foi encontrada")
     return cliente
}

async function updateClienteService(updatedCliente, clienteId) {
     const cliente = await clienteRepository.findClienteByIdRepository(clienteId)
     if (!cliente) throw new Error("Cliente não encontrado")
     const response = await clienteRepository.updateClienteRepository(updatedCliente, clienteId)
     return response
}

async function deleteClienteService(clienteId) {
     const cliente = await clienteRepository.findClienteByIdRepository(clienteId)
     if (!cliente) throw new Error("Cliente não foi encontrada")
     const response = await clienteRepository.deleteClienteRepository(clienteId)
     return response
}

export default {
     createClienteService,
     findAllClientesService,
     findClienteByIdService,
     updateClienteService,
     deleteClienteService
}