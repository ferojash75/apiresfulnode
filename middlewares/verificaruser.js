//middleware para verificar si existe el usuario
const fs = require('fs')
const path = require('path')
const bcrypt = require('bcryptjs')

const {
    consultarUsuarios
} = require('../model/modelouserdb')

const secrethash = process.env.SALTPASS_SECRET


const verificaruser = async (req, resp, next) =>{
    const credenciales = {
        nombreus : req.body.nombreus,
        contraus : req.body.contraus
    }

    const usuarios = await consultarUsuarios()

    if(!credenciales.nombreus || !credenciales.contraus) return resp.sendStatus(400)
    let user = usuarios.find(user => user.nombreusuario === credenciales.nombreus)
    if(!user) return resp.status(401).json('Nombre de usuario no valido')
    
        //Verificar contraseña sin salt adicional
        //const confirmarpassword = await bcrypt.compare(credenciales.contraus, user.password);

        //Verificar contraseña con salt adicional
        const hashmejorado = credenciales.contraus + secrethash
        const confirmarpassword = await bcrypt.compare(hashmejorado, user.password)
        
        if (!confirmarpassword) {
            return resp.status(401).json({ error: 'Contraseña incorrecta' })
        }
    
    next()
    }

module.exports = verificaruser