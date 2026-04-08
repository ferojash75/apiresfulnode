//importamos express y fs
const express = require('express')

//creamos el router para productos
const productosRouter = express.Router()

//importamos el middleware de capital
const capitalMiddleware = require('../../middlewares/capital')

//importamos el middleware de multer para productos
const subirArchivos = require('../../middlewares/subirfotos')

//importamos el middleware de verificación del token jwt
const verificarToken = require('../../middlewares/verificartoken')

//importamos el controlador de consulta de productos
//const listarProductos = require('../../controllers/productosController')

//importamos todos los controladores de productos
const {
    listarProductosController,
    consultarProductosNombre,
    registrarProductosController,
    actualizarProductosController,
    eliminarProductosController,
    listarProductosControllerDatatables
} = require('../../controllers/productosController')



//endpoint o ruta para consulta de productos
productosRouter.get('/productos/consulta', verificarToken, listarProductosController)


//aqui se implementa el middleware
productosRouter.get('/productos/consulta/:nombre', verificarToken, capitalMiddleware, consultarProductosNombre)


//Endpoint o ruta para registro
productosRouter.post('/productos/registro', verificarToken, subirArchivos.array('imagenesp',3), registrarProductosController)


//Endpoint o ruta para el patch (actualización parcial del producto)
productosRouter.patch('/productos/actualizar/:id', verificarToken, actualizarProductosController)


//Endpoint o ruta para el delete
productosRouter.delete('/productos/borrar/:id', verificarToken, eliminarProductosController)



//Endpoint para consulta por datatables.js
productosRouter.get('/productos/listar', listarProductosControllerDatatables)


//exportamos el router de productos
module.exports = productosRouter