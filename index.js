console.clear()

const dotenv = require('dotenv')
dotenv.config()

//importar modulos necesarios para implementación
const express = require('express')
const path = require('path')
const fs = require('fs')
const cors = require('cors')



//importamos el modulo para parsear cookies
const cookiesParser = require('cookie-parser')

//importamos el middleware anticache
const anticache = require('./middlewares/anticache')

//implementamos ruta absoluta para definir ruta base
//global es una variable de entorno de node que define variables globales
//basedir es una variable que definimos para la ruta base
global._basedir = __dirname

//puerto para la aplicación
const puerto = process.env.PUERTO

//constante para nuestra aplicación
const app = express()

//implementamos el middleware para parsear cookies
app.use(cookiesParser())

//implementar el uso de datatables


//implementamos el middleware anticache
app.use(anticache)

//Middleware de aplicación
//app.use(express.static(path.join(__dirname, 'public')))
app.use(express.static('public'))

app.use(express.json())
app.use(cors())


//importamos el router de rutas
const rutasApp = require('./routes/adminrouters')
//Middlewware para uso de rutas
app.use(rutasApp)


//implementación del servidor express

app.listen(puerto, () =>{
    console.log(`Listo en el puerto: http://localhost:${puerto}`)
})

