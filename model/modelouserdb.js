//importamos la conexion a la bd
const conectarbd = require('../database/conexion')

//metodo para consultar todos los registros de la tabla usuarios
async function consultarUsuarios() {
    return new Promise((resuelta, rechazada) => {
        conectarbd.query('SELECT * FROM usuarios', (error, registros) => {
            if(error){
                rechazada(error)
            }else{
                resuelta(registros)
            }
        })
    })
}

//metodo para registrar un usuario
async function registrarUsuario(nombres,nombreusuario,password,correo,telefono,rol,foto) {
    return new Promise((resuelta, rechazada) => {
        conectarbd.query('INSERT INTO usuarios (nombres,nombreusuario,password,correo,telefono,rol,ruta_foto) VALUES (?,?,?,?,?,?,?)',[nombres,nombreusuario,password,correo,telefono,rol,foto], (error) => {
            if(error){
                rechazada(error)
            }else{
                resuelta()
            }
        })
    })
}


module.exports = {
    consultarUsuarios,
    registrarUsuario
}