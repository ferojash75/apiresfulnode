//importamos los modulos necesarios
const express = require('express')
const fs = require('fs')
const path = require('path')
const dotenv = require('dotenv')
dotenv.config()

const {
    listarUsuariosController,
    loginUsuariosController,
    registrarUsuarioController
} = require('../../controllers/usuariosController')

//importamos el modulo de jsonwebtoken
const jwt = require('jsonwebtoken')

//importamos el secret desde .env
const secret = process.env.SECRETJWT

//importamos bcryptjs
const bcrypt = require('bcryptjs')

//importamos la variable de entorno para el salt
const secrethash = process.env.SALTPASS_SECRET

//const path = require('path')
//importamos la base de datos de usuarios
//const mibdu = require('../../public/data/usuarios.json')
//creamos el router para usuarios
const usuariosRouter = express.Router()

//importamos el middleware para verificar el usuario
const verificaUserMiddleware = require('../../middlewares/verificaruser')

//importamos el middleware de multer
const subirArchivo = require('../../middlewares/subirfoto')

//importamos el middleware de capital
const capitalMiddleware = require('../../middlewares/capital')

//importamos el middleware de verificación del token jwt
const verificarToken = require('../../middlewares/verificartoken')


//endpoint o ruta para consulta de usuarios
usuariosRouter.get('/usuarios/consulta', verificarToken, listarUsuariosController)


//endpoint o ruta de acceso para el login de uusuarios
usuariosRouter.post('/usuarios/login', verificaUserMiddleware, loginUsuariosController)

//endpoint de registro de usuarios
usuariosRouter.post('/usuarios/registro', subirArchivo.single('imagenu'), registrarUsuarioController)


//endpoint para consulta de usuario por nombre de usuario
usuariosRouter.get('/usuarios/consultar/:nombre', capitalMiddleware, (req, resp) =>{
    let nombreu = req.params.nombre

    //let texto = resp.locals.textoValido

    let consulta = mibdu.find(usuario => usuario.nombreusuario === nombreu)

    consulta ? resp.json(consulta) : resp.status(404).json({error: 'El usuario no existe'})

})


module.exports = usuariosRouter

