//controlador para las rutas limpias

//importamos el path
const path = require('path')

//importamos los modulos de jsonwebtoken y el secret
const jwt = require('jsonwebtoken')
const secret = process.env.SECRETJWT


const rutas = {
    'login':'/',
    'consultar':'/consulta',
    'registrar':'/registrar',
    'actualizar':'/actualizar',
    'eliminar':'/eliminar',
    'listarP':'/listar'
}

//metodo de comprobacion de cookie con token
function verificaCookie(req, res, ruta){
    const token = req.cookies.token

    if(!token) return res.redirect('/')
    jwt.verify(token, secret, (error, descifrada) => {
        if (error) {
            console.log('Token expirado o inválido:', error.message)
            return res.redirect('/noautenticado')
        }
        console.log('Cookie comprobada')
        //res.setHeader('Cache-Control', 'no-store')
        res.sendFile(path.join(global._basedir, ruta))
    })
}

const rutasController = (req, resp) =>{

    let ruta = req.body.ruta
    console.log(ruta)
    if(rutas[ruta]){
        resp.json({
            success: true,
            route: rutas[ruta]
        })
    }else{
        resp.json({
            success: false,
            message: 'Ruta no disponible'
        })
    }

}


const navegarAraiz = (req, res) => {
    res.sendFile(path.join(global._basedir, 'public/index.html'))
}


const navegarAconsulta = (req, res) => {

    const ruta = 'public/views/index_get.html'

    verificaCookie(req, res, ruta)

}


const navegarAregistrar = (req, res) => {

    const ruta = 'public/views/index_post.html'

    verificaCookie(req, res, ruta)

}


const navegarAactualizar = (req, res) => {

    const ruta = 'public/views/index_patch.html'

    verificaCookie(req, res, ruta)

}


const navegarAeliminar = (req, res) => {

    const ruta = 'public/views/index_delete.html'

    verificaCookie(req, res, ruta)

}


const navegarAopciones = (req, res) => {

    const ruta = 'public/views/indice.html'

    verificaCookie(req, res, ruta)
    
}


const navegarAnoautenticado = (req, res) => {
    res.sendFile(path.join(global._basedir, 'public/views/noautenticado.html'))
}


//ruta a listar productos
const navegarAlistar = (req, res) => {

    const ruta = 'public/views/listar_productos.html'

    verificaCookie(req, res, ruta)

}

module.exports = {
    rutasController,
    navegarAraiz,
    navegarAconsulta,
    navegarAregistrar,
    navegarAactualizar,
    navegarAeliminar,
    navegarAopciones,
    navegarAnoautenticado,
    navegarAlistar
}