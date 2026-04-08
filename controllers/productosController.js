//controladores de productos
const fs = require('fs')
const path = require('path');

//importamos el modelo desde la carpeta model
const {
    consultarProductos,
    consultarProductosPorNombre,
    registrarProducto,
    actualizarProducto,
    eliminarProducto,
    registrarImagenes
} = require('../model/modelobd')


//metodo para carga del json de productos actualizado
// function obtenerProductos() {
//     const data = fs.readFileSync(path.join(global._basedir, 'public/data/productos.json'), 'utf8');
//     //return JSON.parse(data);
//     return data
// }

//metodo de carga desde la base de datos mysql con asincronia implementada
async function obtenerProductos() {
    try{
        return await consultarProductos()
    }catch(error){
        console.error('Error al obtener productos:', error);
    }
}

//controlador de listar productos desde json
// const listarProductosController = (req, resp) => {
    
//     const usuarios = JSON.parse(obtenerProductos())
//     resp.json(usuarios)
//     //resp.json(mibdp)
// }

//controlador de listar productos desde mysql
const listarProductosController = async (req, resp) => {
    
    const productos = await obtenerProductos()
    resp.json(productos)
    
}

//controlador para consultar productos por el nombre desde el json
// const consultarProductosNombre = (req, resp) =>{
//     //capturar el valor que trae la petición
//     //let nombre = req.params.nombre
//     //capturamos el valor validado que viene del middleware
//     let texto = resp.locals.textoValido

//     let productos = JSON.parse(obtenerProductos())

//     let consulta = productos.find(producto => producto.nombre === texto)

//     if(consulta){
//         resp.json(consulta)
//     }else{
//         resp.status(404).json( {error: 'Producto no encontrado'} )
//     }
// }

//controlador para consultar productos por el nombre desde mysql
const consultarProductosNombre = async (req, resp) =>{
    //capturar el valor que trae la petición
    //let nombre = req.params.nombre
    
    //capturamos el valor validado que viene del middleware
    let texto = resp.locals.textoValido

    const productoPorNombre = await consultarProductosPorNombre(texto)

    resp.json(productoPorNombre)

}

//controlador para registrar productos en el json
// const registrarProductosController = (req, resp) =>{
//     //captura de los valores enviados por el cuerpo de la petición
//     let id = parseInt(req.body.id),
//         nombre = req.body.nombre,
//         descripcion = req.body.descripcion,
//         precio = parseFloat(req.body.precio),
//         cantidad = parseInt(req.body.cantidad)
//         //variable para almacenar los archivos desde multer
//         fotosp = req.files

//         let nombresImagenes = fotosp.map(file => file.filename)

//     let productos = JSON.parse(obtenerProductos())

//     productos.push({
//         id,nombre,descripcion,precio,cantidad,fotos: nombresImagenes
//     })

//     let datos = JSON.stringify(productos)

//     fs.writeFileSync('./public/data/productos.json', datos)

//     resp.send(productos)
// }

//controlador para registrar productos en la bd mysql
const registrarProductosController = async (req, resp) =>{
    //captura de los valores enviados por el cuerpo de la petición
    let nombre = req.body.nombre,
        descripcion = req.body.descripcion,
        precio = parseFloat(req.body.precio),
        cantidad = parseInt(req.body.cantidad)
        //variable para almacenar los archivos desde multer
        //fotosp = req.files

        //let nombresImagenes = fotosp.map(file => file.filename)

    //validamos que hayan imagenes, para ellos hacemos uso de los valores obtenidos del middleware de multer
    if(!req.files || req.files === 0){
        return resp.status(400).json({sucess:false, message:'Se requieren imagenes'})
    }

    const productoId = await registrarProducto(nombre,descripcion,precio,cantidad)

    //ahora preparamos las rutas de las imagenes
    const imagenes = req.files.map((archivo,index) => ({
            ruta: `/assets/fotosproducto/${nombre}/${archivo.filename}`
        })
    )

    //ejecutamos el metodo para el registro de las imagenes
	await registrarImagenes(productoId,imagenes)

    resp.json({
        success:true,
        message: 'Producto Registrado'})
}

//controlador para actualizar un producto en el json
// const actualizarProductosController = (req, resp) =>{
//     //capturamos el parametro del id que viene en la peticion
//     //lo interpretamos como entero
//     let id = parseInt(req.params.id)
//     //capturamos el precio que viene en el cuerpo de la petición
//     let precio = req.body.precio

//     let productos = JSON.parse(obtenerProductos())

//     //buscamos el producto por medio del id
//     const producto = productos.find((producto) => producto.id === id)

//     //si existe el producto, modificamos el precio y le
//     //asignamos el valor capturado del cuerpo de la petición
//     producto.precio = precio

//     let datos = JSON.stringify(productos)
//     //try para comprobar que los datos se hayan escrito correctamente
//     try{
//         //si no hay error, se escriben los nuevos datos en el archivo Json
//         fs.writeFileSync('./public/data/productos.json', datos)
//     //si hay un error lo capturamos
//     } catch(error){
//         console.log(error)
//     }
//     return resp.send(productos)
// }


//controlador para actualizar un producto en la base de datos
const actualizarProductosController = async (req, resp) =>{
    //capturamos el parametro del id que viene en la peticion
    //lo interpretamos como entero
    let id = parseInt(req.params.id)
    //capturamos el precio que viene en el cuerpo de la petición
    let precio = req.body.precio

    await actualizarProducto(id,precio)

    resp.json({message: 'Actualizado'})
}




//controlador para eliminar productos en el json
// const eliminarProductosController = (req, resp) => {
//     //capturamos el parametro del id que viene en la peticion
//     let id = parseInt(req.params.id)

//     let productos = JSON.parse(obtenerProductos())

//     const indiceProducto = productos.findIndex((producto) => producto.id === id)

//     if(indiceProducto === -1){
//         return resp.status(404).json('Producto no encontrado')
//     }else{
//         productos.splice(indiceProducto, 1)
//     }

//     let datos = JSON.stringify(productos)
//     fs.writeFileSync('./public/data/productos.json', datos)

//     return resp.send(productos)
// }


//controlador para eliminar productos en la base de datos
const eliminarProductosController = async (req, resp) => {
    //capturamos el parametro del id que viene en la peticion
    let id = parseInt(req.params.id)

    await eliminarProducto(id)

    resp.json({message: 'Eliminado'})
}


//controlador para listar productos desde json con datatables
// const listarProductosControllerDatatables = (req, resp) => {
//     const productos = JSON.parse(obtenerProductos())
//     resp.json({data: productos})
// }

//controlador para listar productos desde mysql con datatables
//como el modelo hace uso asincronia con promesas para consultar la base de datos
//es necesario en el controlador implementar async y await
const listarProductosControllerDatatables = async (req, resp) => {
    const productos = await obtenerProductos()
    resp.json({data: productos})
}


module.exports = {
    listarProductosController,
    consultarProductosNombre,
    registrarProductosController,
    actualizarProductosController,
    eliminarProductosController,
    listarProductosControllerDatatables
}