
//capturamos el boton de enviar, prevenimos su evento por defecto y llamamos a la funcion de consulta

document.getElementById('enviar').addEventListener('click', (e) => {
    e.preventDefault()

    let dato1 = document.getElementById('dato1').value

    if(!dato1){
        Swal.fire({
                icon: "error",
                title: "El campo de consulta no puede estar vacío",
                text: "Verifique su contenido e intentelo nuevamente...",
                confirmButtonColor: '#fd0421ff',
                confirmButtonText: 'Verificar'
                })
        return
    }  

    pedirDatos(dato1)

})

let exito = document.getElementById('exito')
let error = document.getElementById('error')
let datostabla = document.querySelectorAll('#datostabla td')

//consulta de los productos
async function pedirDatos(dato1){

    let url = `/productos/consulta/${dato1}`

    try{

        const respuesta = await fetch(url)

        if(!respuesta.ok){
            // mostrarError()
            // return
            const datos = await respuesta.json()
            if (datos.redirect) {
                window.location.href = datos.redirect
                return
            }
        }

        let datos = await respuesta.json()

        const producto = datos[0]

        let id = document.getElementById('idp')
        id.textContent = producto.id
        let nombre = document.getElementById('nombrep')
        nombre.textContent = producto.nombre
        let descripcion = document.getElementById('descripcionp')
        descripcion.textContent = producto.descripcion
        let precio = document.getElementById('preciop')
        precio.textContent = producto.precio
        let cantidad = document.getElementById('cantidadp')
        cantidad.textContent = producto.cantidad

        //capturamos la celda de la tabla para mostrar el boton de eliminar
        let btndel = document.getElementById('btndel')
        //creamos un boton y le asociamos clases de estilo
        let botondel = document.createElement('button')
        botondel.setAttribute('class', 'btn border-0 botonicon')
        //inserta el boton al dom dentro de la celda de la tabla
        btndel.append(botondel)

        exito.textContent = '¡Bien!, La consulta fue exitosa...'
        error.textContent = ''
        document.getElementById('enviar').disabled = true

        btndel.addEventListener('click', confirmardel)

    }catch(error){
        mostrarError()
    }

}

//generacion del evento de eliminacion
function confirmardel(){

    //console.log('Llamaste a la funcion de eliminación')
    //capturamos la fila de la tabla con id confirm
    let confirmar = document.getElementById('confirmar')
    //creamos el componente td para utilizarlo dentro de confirm
    let contenconfirm = document.createElement('td')
    //definimos el atributo para el tamaño de la celda
    contenconfirm.setAttribute('colspan', 6)
    //le asociamos la clase para que el texto se centre
    contenconfirm.setAttribute('class', 'text-center')
    contenconfirm.textContent = '¿Esta seguro de eliminar el producto?'
    //insertar al dom la celda contenconfirm
    confirmar.appendChild(contenconfirm)

    //crear el boton de confirmar eliminación
    let botonremover = document.createElement('button')
    botonremover.setAttribute('class', 'btn border-0 botonyes mx-4')
    //crear el boton de cancelar eliminación
    let botoncancelar = document.createElement('button')
    botoncancelar.setAttribute('class', 'btn border-0 botonnot mx-2')

    //agregar los botones al dom, dentro de la celda contenconfirm
    contenconfirm.appendChild(botonremover)
    contenconfirm.appendChild(botoncancelar)

    //asocial eventos para los botones
    botonremover.addEventListener('click', eliminardatos)
    botoncancelar.addEventListener('click', cancelarpeticion)

    btndel.removeEventListener('click', confirmardel)
    enviar.removeEventListener('click', pedirDatos) 
}

//confirmacion por si (aprobar eliminación)
async function eliminardatos(){
    //console.log('Se enviara la peticion de eliminar al servidor')
    let dato = document.getElementById('idp').textContent

    let url = `/productos/borrar/${dato}`

    //recuperamos el token del session storage
    let usuario = sessionStorage.key(0)
    let token = sessionStorage.getItem(usuario)

    let config = {
        method: 'DELETE',
        headers:{
            'Content-Type':'application/json',
            'Authorization': 'Bearer ' + token
        }
    }

    try{
        let peticion = await fetch(url, config)

        if(!peticion.ok){
            //si el token ha expirado lo borramos del session storage
            sessionStorage.removeItem(usuario);
            //redireccionamos
            window.location = '/login'
            throw new Error('Hubo un error en el envío de la petición')
        }
        let valores = await peticion.json()

        Swal.fire({
            title: "El producto fue eliminado!",
            icon: "success",
            draggable: true,
            confirmButtonColor: '#69a705ff'
            }).then(() => {
                location.reload()
            })
    
    }catch(error){
        console.log('Error:', error)
    }

    document.getElementById('enviar').disabled = false
}

//confirmacion por no (cancelar eliminación)
function cancelarpeticion(){
    
    Swal.fire({
            title: "Se ha cancelado la eliminación!",
            icon: "warning",
            draggable: true,
            confirmButtonColor: '#69a705ff'
            }).then(() => {
                location.reload()
            })
    
    document.getElementById('enviar').disabled = false 
}

function mostrarError(){

    exito.textContent = ''
    error.textContent = '¡Que mal!, El producto no existe...'

    datostabla.forEach( (datos) => {
        datos.textContent = ''
    })
}