//importamos multer
const multer = require("multer")

//importamos fs y path
const fs = require('fs')
const path = require('path')

//middleware para multer de productos
const almacenamiento = multer.diskStorage({ 

    //definimos el destino
    destination:(req, file, destino) => { 

        //capturamos de la peticion el nombre del producto
        let nombreProducto = req.body.nombre

        const dir = path.join(global._basedir, 'public/assets/fotosproducto', nombreProducto)

        if(!fs.existsSync(dir)){
            fs.mkdirSync(dir, {recursive: true})
        }

        destino(null, dir)

    },
    filename:(req, file, nombre) => {
        //capturamos la extension del archivo
        let extension = file.mimetype.split('/')[1]
        //volvemos a captural el nombre del producto para nombrar las imagenes
        let nombreProducto = req.body.nombre

        let nuevoNombre = nombreProducto + Date.now() + Math.floor(Math.random() * 101)

        nombre(null, `${nuevoNombre.split('.')[0]}.${extension}`)
    }

})

const subirArchivos = multer({storage: almacenamiento})

module.exports = subirArchivos