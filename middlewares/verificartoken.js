//implementamos el middleware de verificartoken

//importamos path
const path = require('path')
//importamos jwt
const jwt = require('jsonwebtoken')
//importamos dotenv
const dotenv = require('dotenv')
dotenv.config()

const secret = process.env.SECRETJWT


function verificarToken(req, resp, next){
    console.log('Middleware ejecutado')
    //capturamos el token del header, este viende desde el fetch del cliente
    //const portadora = req.headers['authorization']

    const portadora = req.cookies.token

    if(portadora){
        //aqui separamos el Bearer del token, split nos crea un array con dos indices
        //el bearer es el indice 0 y el token es el indice 1
        //const tokenportadora = portadora.split(' ')[1]
        //agregamos el token al objeto req para que sea accesible en el endpoint

        req.token = portadora

        jwt.verify(req.token, secret, (error, datos) => {
            if(error){
                console.log('Token inválido o expirado')
                //return resp.status(401).sendFile(path.join(global._basedir, 'public/views/noauth.html'))
                //return resp.status(401).redirect('/noautenticado')
                return resp.status(401).json({redirect: '/noautenticado'})
            }
            console.log('Token válido, continúa')
            next()

        })

    }else{
        //resp.status(401).send('Token no proporcionado')
        //return resp.status(401).redirect('/noautenticado')
        console.log('Token inválido o expirado')
        return resp.status(401).json({redirect: '/noautenticado'})
    }
}

module.exports = verificarToken