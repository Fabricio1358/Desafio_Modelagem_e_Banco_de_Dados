// src\controllers\vendaController.js
import vendaService from '../services/vendaService.js'

async function createVendaController(request, res) { // POST /vendas
     const newVenda = request.body

     try {
          const createdVenda = await vendaService.createVendaService(newVenda)
          res.status(201).send(createdVenda)
     } catch (error) {
          res.status(400).send(error.message)
     }
}

async function findAllVendasController(request, res) { // GET /vendas
     try {
          const vendas = await vendaService.findAllVendasService()
          res.send(vendas)
     } catch (error) {
          res.status(404).send(error.message)
     }
}

async function findVendaByIdController(request, res) { // GET /vendas/:id
     const vendaId = request.params.id

     try {
          const venda = await vendaService.findVendaByIdService(vendaId)
          return res.send({ venda })
     } catch (error) {
          return res.status(404).send(error.message)
     }
}

async function deleteVendaController(request, res) { // DELETE /vendas/:id
     const vendaId = request.params.id

     try {
          const response = await vendaService.deleteVendaService(vendaId)
          return res.status(200).send({
               mensagem: 'Venda deletado com sucesso',
               venda: response
          });
     } catch (error) {
          return res.status(400).send(error.message)
     }
}

export default {
     createVendaController,
     findAllVendasController,
     findVendaByIdController,
     deleteVendaController
}