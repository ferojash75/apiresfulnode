//

//importamos multer
const multer = require("multer");

const fs = require('fs')
const path = require('path')



//middleware para multer
const almacenamiento = multer.diskStorage({

    
    destination:(req, file, destino) => {
        
        let nombreUsuario = req.body.nombreusu

        const dir = path.join(__dirname, '../public/assets/fotoperfil', nombreUsuario)
        //creamos nombreNuevaCarpeta si no existe
        if(!fs.existsSync(dir)){
            //recursive true permite crear carpetas anidadas
            fs.mkdirSync(dir, { recursive: true })
        }
        
        destino(null, dir)
    },
    filename:(req, file, nombre) => {

        let extension = file.mimetype.split('/')[1]
        //generar un nuevo nombre para la imagen
        let nombreUsuario = req.body.nombreusu
        //Date.now() nos da un número único resultante de la fecha y hora actual calculada en milisegundos desde el 1 de enero de 1970
        let nuevoNombre = nombreUsuario + Date.now()
        nombre(null, `${nuevoNombre.split('.')[0]}.${extension}`)
    }
})

const subirArchivo = multer({storage: almacenamiento})

module.exports = subirArchivo