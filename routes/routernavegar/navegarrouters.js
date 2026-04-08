//routers para la navegacion
const express = require('express')
//const fs = require('fs')
const cors = require('cors')


const navegarRouter = express.Router()

//navegarRouter.use(express.static(path.join(__dirname, 'public')))

//importamos el middleware de verificartoken
//const verificarToken = require('../../middlewares/verificartoken')

//en rutas que devuelven un archivo estatico no se puede aplicar directamente el middleware
//se implementa el uso de cookies

//implementamos el middleware de cors
navegarRouter.use(cors())


//importamos todos los controladores del controlador de navegar
const {
    rutasController,
    navegarAraiz,
    navegarAconsulta,
    navegarAregistrar,
    navegarAactualizar,
    navegarAeliminar,
    navegarAopciones,
    navegarAnoautenticado,
    navegarAlistar
} = require('../../controllers/navegarController')


//PARA RUTAS DE NAVEGACION

//
navegarRouter.post('/rutas', rutasController)


navegarRouter.get('/', navegarAraiz)


navegarRouter.get('/consulta', navegarAconsulta)


navegarRouter.get('/registrar', navegarAregistrar)


navegarRouter.get('/actualizar', navegarAactualizar)


navegarRouter.get('/eliminar', navegarAeliminar)


//ruta para el indice
navegarRouter.get('/productos', navegarAopciones)


//RUTA PARA NO AUTENTICADO
navegarRouter.get('/noautenticado', navegarAnoautenticado)


navegarRouter.get('/listar', navegarAlistar)


//FIN DE RUTAS

module.exports = navegarRouter