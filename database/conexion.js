//variables de entorno
const dotenv = require('dotenv')
dotenv.config()

//importamos el modulo de mysql2
const mysql = require('mysql2')

//establecemos los parametros para la conexion a la bd
const conexionbd = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.USER_NAME,
    password: process.env.USER_PASSWORD,
    database: process.env.DATABASE_NAME
})

//establecemos los parametros para la conexion a la bd (con usuario especifico)
// const conexionbd = mysql.createConnection({
//     host: 'localhost',
//     user: 'usuarioapi',
//     password: 'miapi123456',
//     database: 'mibd'
// })

//exportamos la conexion
module.exports = conexionbd