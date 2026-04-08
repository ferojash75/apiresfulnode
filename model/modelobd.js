//importamos la conexion a la bd
const conectarbd = require('../database/conexion')

//creamos los metodos para cada consulta a la bd

//metodo para consultar todos los registros de la tabla productos
async function consultarProductos() {
    return new Promise((resuelta, rechazada) => {
        conectarbd.query('SELECT * FROM productos', (error, registros) => {
            if(error){
                rechazada(error)
            }else{
                resuelta(registros)
            }
        })
    })
}

//metodo para consultar un registro de la tabla productos por su nombre
async function consultarProductosPorNombre(nombre) {
    return new Promise((resuelta, rechazada) => {

        //creamos una constante para almacenar la consulta por lo extensa
		// const consultajoin = `
		// 	SELECT
		// 		p.id,
		// 		p.nombre,
		// 		p.descripcion,
        //         p.precio,
		// 		p.cantidad,
		// 		pi.id as imagen_id,
		// 		pi.ruta_img,
		// 		pi.tipo,
		// 		pi.orden
		// 	FROM productos p
		// 	LEFT JOIN producto_imagenes pi ON p.id = pi.producto_id
		// 	WHERE p.nombre Like ?
		// 	ORDER BY p.id,pi.orden `

        const consultajoin = `
            SELECT 
            * FROM producto_imagenes p 
            JOIN productos pi 
            ON p.producto_id = pi.id 
            WHERE pi.nombre = ? 
            ORDER BY p.producto_id, p.orden`

        //conectarbd.query('SELECT * FROM productos WHERE nombre = (?)', [nombre], (error, registro) => {
            
            //luego debemos pasar esta constante con la consulta al query
		conectarbd.query(consultajoin, [nombre], (error, registros) => {

            if(error) {
                rechazada(error)
            } else {
                const resultado = registros.reduce((prod,item) =>{
                    let producto = prod.find(p => p.id === item.id)
                    if(!producto){
                        producto = {
                            id: item.id,
                            nombre: item.nombre,
                            descripcion: item.descripcion,
                            precio: item.precio,
                            cantidad: item.cantidad,
                            imagenes: []
                        }
                        prod.push(producto)
                    }
                    producto.imagenes.push({
                        //imagen_id: item.imagen_id,
                        ruta_img: item.ruta_img,
                        //tipo: item.tipo,
                        //orden: item.orden
                    })
                    return prod
                },[])
                console.log(registros)
                console.log(resultado)
                console.log(JSON.stringify(resultado,null,2))
                resuelta(resultado)
            }
            
        })
    })
}

//metodo para insertar registros a la base de datos
//realizamos el ajuste para almacenar las imagenes, el callback de la consulta nos devolvera ademas del error un resultado 
// para poder pasar el id, esto lo logramos haciendo uso del metodo insertId y aplicarlo al parametro resultado del callback de la consulta
async function registrarProducto(nombre,descripcion,precio,cantidad) {
    return new Promise((resuelta,rechazada) => {
        conectarbd.query('INSERT INTO productos (nombre,descripcion,precio,cantidad) VALUES (?,?,?,?)', [nombre,descripcion,precio,cantidad], (error,resultado) => {
            if(error)
                rechazada(error)
            else
                resuelta(resultado.insertId)
        })
    })
}

async function registrarImagenes(productoId,imagenes){
    return new Promise((resuelta,rechazada) => {
        //declaramos constantes para etiquetado y organización en que se almacenaran las rutas
        const tipos = ['primera','segunda','tercera']
        const valores = []

        //recorremos el vector de imagenes para ir ingresando al vector valores las rutas
        //Math.min() nos devuelve el valor minimo de valores permitidos (3) de modo que no permite
        //el almacenamiento de mas de 3 rutas, pero si una cantidad menor
            for(let i = 0; i < Math.min(imagenes.length, 3); i++){
                    valores.push([productoId,imagenes[i].ruta,tipos[i],i])
            }
            //creamos la consulta en donde los valores a registrar estan organizados en el vector valores
            //que previamente se ha llenado
            conectarbd.query(
                'INSERT INTO producto_imagenes (producto_id,ruta_img,tipo,orden) VALUES ?',[valores],(error) => {
                    if(error){
                        rechazada(error)
                    }else{
                        resuelta()
                    }
                }
            )
        
    })
}

//metodo para actualizar registros en la base de datos
async function actualizarProducto(id, precio) {
    return new Promise((resuelta, rechazada) => {
        conectarbd.query('UPDATE productos SET precio = (?) WHERE id = (?)', [precio,id], (error) => {
            if(error)
                rechazada(error)
            else    
                resuelta()
        })
    })
}

//metodo para eliminar un producto en la base de datos
async function eliminarProducto(id) {
    return new Promise((resuelta,rechazada) => {
        conectarbd.query('DELETE FROM productos WHERE id = (?)', [id], (error) => {
            if(error)
                rechazada(error)
            else
                resuelta()
        })
    })
}


module.exports = {
    consultarProductos,
    consultarProductosPorNombre,
    registrarProducto,
    actualizarProducto,
    eliminarProducto,
    registrarImagenes
}