
//capturar boton para recuperar los datos del producto 
//por medio de una consulta al EndPoint GET de productos

document.getElementById('enviar').addEventListener('click', (e) => {
    e.preventDefault()
    //capturar el valor del input para pasar el nombre del producto
    //a la función que realiza la consulta
    let dato = document.getElementById('dato0').value

    if(!dato){
        Swal.fire({
                icon: "error",
                title: "El campo de consulta no puede estar vacío",
                text: "Verifique su contenido e intentelo nuevamente...",
                confirmButtonColor: '#fd0421ff',
                confirmButtonText: 'Verificar'
                })
        return
    }

    getDatos(dato)
})

//funcion asincrona para recuperar los datos del producto
async function getDatos(dato){
    //ruta al endpoint GET para los productos, se pasa el nombre
    //como parametro en la ruta de la petición
    let url = `/productos/consulta/${dato}`
    //realizamos la petición y almacenamos la respuesta
    let respuesta = await fetch(url)
    //tomamos los datos de la respuesta y los interpretamos como JSON

    if(!respuesta.ok){
            //mostrarError()
            //return
            const datos = await respuesta.json()
            if (datos.redirect) {
                window.location.href = datos.redirect
                return
            }
    }

    //para operarlos como un objeto de JS
    let datos = await respuesta.json()

    const producto = datos[0]

    //mostrar los datos en la vista
    let id = document.getElementById('dato1')
    id.value = producto.id
    //los datos recuperados y que no deseamos modificar se bloquean
    //asignando true a la propiedad disabled
    id.disabled = true
    let nombre = document.getElementById('dato2')
    nombre.value = producto.nombre
    //campo bloqueado
    nombre.disabled = true
    let descripcion = document.getElementById('dato3')
    descripcion.value = producto.descripcion
    //campo bloqueado
    descripcion.disabled = true
    //como el precio es el dato que se desea modificar
    //no se bloquea el campo
    let precio = document.getElementById('dato4')
    precio.value = producto.precio
    let cantidad = document.getElementById('dato5')
    cantidad.value = producto.cantidad
    //campo bloqueado
    cantidad.disabled = true
}

//capturar el boton para enviar la actualización del precio
document.getElementById('actualizar').addEventListener('click', (e) => {
    e.preventDefault()
    if(!document.getElementById('dato4').value){
        Swal.fire({
                icon: "error",
                title: "los campos a actualizar no pueden estar vacíos",
                text: "Verifique su contenido e intentelo nuevamente...",
                footer: '<p style="color:red">Realice la consulta para obtener los valores</p>',
                confirmButtonColor: '#fd0421ff',
                confirmButtonText: 'Verificar'
                })
        return
    }
    patchDatos()
})

//funcion asincrona para actualizar el precio del producto
async function patchDatos(){
    //capturar el formulario para obtener los datos
    const formulario = document.getElementById('formupatch')
    //Obtenemos las clave valor del formulario por medio de FormData
    let datos = new FormData(formulario)
    //convertimos los datos a un objeto para enviarlos en el cuerpo 
    //de la petición
    let datosjson = Object.fromEntries(datos.entries())

    //capturamos el id del producto para actualizar
    let dato1 = document.getElementById('dato1').value

    //ruta al endpoint PATCH para actualizar el precio del producto
    //se pasa el id como parametro en la ruta de la petición
    let url = `/productos/actualizar/${dato1}`

    //organizamos el metodo, los headers y el cuerpo de la petición
    const config = {
        method: 'PATCH',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datosjson)
    }

    //try para comprobar que la petición se realiza correctamente
    try{
        let peticion = await fetch(url, config)
        //verificamos que la petición se haya realizado y recibido
        //correctamente, si no fue así, lanzamos un error
        if(!peticion.ok){
            throw new Error('Hubo un problema al enviar la solicitud.')
        }
        let valores = await peticion.json()
        Swal.fire({
            title: "El precio del producto fue actualizado!",
            icon: "success",
            draggable: true,
            confirmButtonColor: '#69a705ff'
            })
        console.log('Respuesta del servidor:', valores)
        //limpiamos los formularios
        document.getElementById('formuget').reset()
        document.getElementById('formupatch').reset()
    //catch para capturar errores en la petición
    }catch(error){
        console.error('Error:', error)
    }
}

