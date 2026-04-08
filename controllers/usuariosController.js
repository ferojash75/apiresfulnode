//controladores para usuarios

//importamos el modulo de jsonwebtoken
const jwt = require('jsonwebtoken')

//importamos el secret desde .env
const secret = process.env.SECRETJWT

//importamos bcryptjs
const bcrypt = require('bcryptjs')

//importamos la variable de entorno para el salt
const secrethash = process.env.SALTPASS_SECRET

const {
    consultarUsuarios,
    registrarUsuario
} = require('../model/modelouserdb')


async function obtenerUsuarios(){
    try{
        return await consultarUsuarios()
    }catch(error){
        console.error('Error al obtener los Usuarios:', error);
    }
}

const listarUsuariosController = async (req, resp) => {
    
    const usuarios = await obtenerUsuarios()
    resp.json(usuarios)
    
}

const loginUsuariosController = async (req, resp) =>{
    const credenciales = {
        nombreuser : req.body.nombreus,
        password : req.body.contraus
    }
    
    //creamos el token asignando los valores del payload (datos de usuario y claims)
    jwt.sign({usuario:credenciales}, secret, {expiresIn: '120s'}, (error, token) => {
        console.log(token)
        resp.json({nombreus: credenciales.nombreuser, token})
    })

}

const registrarUsuarioController = async (req, resp) => {
    let nombresu = req.body.nombresu,
        nombreusuariou = req.body.nombreusu,
        passwordu = req.body.contrau,
        correou = req.body.correou,
        telefonou = req.body.telefonou,
        rolu = req.body.perfilu,
        //este valor es generado desde multer
        fotou = req.file

        const usuarios = await obtenerUsuarios()

        if (usuarios.find(user => user.nombreusuario === nombreusuariou)) {
            return resp.status(400).json({ error: 'El usuario ya existe' });
        }

        let passwordhasheada = await (async (passwordu) => {
            const hashmejorado = passwordu + secrethash
            return await bcrypt.hash(hashmejorado, 10)
        })(passwordu)

        let rutaRelativa = ''

        let infou = {
        nombres: nombresu,
        nombreusuario: nombreusuariou,
        //almacenamos la contraseña ya cifrada
        password: passwordhasheada,
        correo: correou,
        telefono: telefonou,
        rol: rolu,
        //se establece que la foto uso el modulo de archivos estáticos
        foto: rutaRelativa
    }

    await registrarUsuario(infou.nombres,infou.nombreusuario,infou.password,infou.correo,infou.telefono,infou.rol,infou.foto)

    resp.json({message: 'Registrado'})
}


module.exports = {
    listarUsuariosController,
    loginUsuariosController,
    registrarUsuarioController
}