// src\services\vendaService.js
import vendaRepository from '../repositories/vendaRepository.js'

async function createVendaService(newVenda) {
     const createdVenda = await vendaRepository.createVendaRepository(
          newVenda
     )
     if (!createdVenda) throw new Error("Erro ao criar venda")
     return createdVenda
}

async function findAllVendasService() {
     const vendas = await vendaRepository.findAllVendasRepository()
     return vendas
}

async function findVendaByIdService(vendaId) {
     const venda = await vendaRepository.findVendaByIdRepository(vendaId)
     if (!venda) throw new Error("Venda não foi encontrada")
     return venda
}

async function deleteVendaService(vendaId) {
     const venda = await vendaRepository.findVendaByIdRepository(vendaId)
     if (!venda) throw new Error("Venda não foi encontrada")
     const response = await vendaRepository.deleteVendaRepository(vendaId)
     return response
}

export default {
     createVendaService,
     findAllVendasService,
     findVendaByIdService,
     deleteVendaService
}