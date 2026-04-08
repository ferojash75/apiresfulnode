//importamos express y cors
const express = require('express')
//cors para manejo de peticiones desde otros dominios
const cors = require('cors')

//creamos las constantes para los roueters, por ahora de productos
const routerProductos = require('./routerproductos/productosrouters')

//creamos la constante para usuarios
const routerUsuarios = require('./routerusuarios/usuariosrouters')

//creamos la constantes para las rutas
const routerRutas = require('./routernavegar/navegarrouters')

//Middleware para uso de datos tipo json, text, cors y routers
const rutas = express.Router()

rutas.use(express.json())
rutas.use(express.text())
rutas.use(cors())

rutas.use(routerProductos)
rutas.use(routerUsuarios)
rutas.use(routerRutas)

module.exports = rutas

