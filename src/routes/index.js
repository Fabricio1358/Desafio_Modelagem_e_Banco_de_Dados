// src\routes\index.js
import { Router } from 'express';
import produtoRouter from '../routes/produtoRoutes.js';
import vendaRouter from '../routes/vendaRoutes.js';
import clienteRouter from '../routes/clienteRoutes.js';

const routers = Router();

routers.use('/produtos', produtoRouter);
routers.use('/vendas', vendaRouter);
routers.use('/clientes', clienteRouter);

export default routers;
