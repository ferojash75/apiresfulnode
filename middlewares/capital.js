//validar el ingreso del producto en mayuscula, minuscula o capital
//creamos el middleware
const capital = async (req, resp, next) => {
    //capturamos el valor que trae la petición
    let texto = await req.params.nombre
    //validamos que el texto no venga vacio
    if(!texto) resp.send(400)
    //si no viene vacio, convertimos el texto a minuscula    
    texto = texto.toLowerCase()
    //tomamos el primer caracter y lo convertimos a mayuscula y lo concatenamos
    //con el resto de la cadena
    texto = texto.charAt(0).toUpperCase() + texto.slice(1)
    //console.log(texto)
    //enviamos el texto valido a la siguiente ruta
    //locals es un objeto que vive en la respuesta y permite compartir datos
    //entre middlewares y rutas
    resp.locals.textoValido = texto
    //llamamos al siguiente procedimiento en la ruta
    next()
    
}

module.exports = capital