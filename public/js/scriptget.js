//capturar el componente botón del formulario
document.getElementById('enviar').addEventListener('click', (e) =>{
    e.preventDefault()
    //capturando el valor del campo de texto del formulario
    let dato1 = document.getElementById('dato1').value
    //validamos que el campo no venga vacio
    if(!dato1) {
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



async function pedirDatos(dato1){

    const url = `/productos/consulta/${dato1}`

    try{
        const respuesta = await fetch(url)
        
        if(!respuesta.ok){
            //mostrarError()
            //return
            const datos = await respuesta.json()
            
            Swal.fire({
                icon: "error",
                title: "No Autenticado",
                text: "El tiempo de permanencia a caducado, se debe ingresar nuevamente..",
                footer: '<p style="color:red">El token a caducado</p>',
                confirmButtonColor: '#fd0421ff',
                confirmButtonText: 'Verificar'
                }).then(() => {
                    if (datos.redirect) {
                        window.location.href = datos.redirect
                        return
                    }
                })
                //return
        }
        const datos = await respuesta.json()
        mostrarDatos(datos)
        document.getElementById('dato1').value = ''
    }catch(error){
        mostrarError()
    }

}


function mostrarDatos(datos){
    //console.log(datos)
    // Si la respuesta es un array, toma el primer elemento
    //const producto = Array.isArray(datos) ? datos[0] : datos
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

    let contenedorI = document.getElementById('imagenesProducto')

    contenedorI.innerHTML = ''

    // datos.fotos.forEach(nombreImagen => {
    //     let ruta = `/assets/fotosproducto/${datos.nombre}/${nombreImagen}`
    //     let img = document.createElement('img')
    //     img.src = ruta
    //     img.alt = datos.nombre
    //     img.width = 50
    //     contenedorI.appendChild(img)
    // })

    producto.imagenes.forEach(imagen => {
        let img = document.createElement('img')
        img.src = imagen.ruta_img
        img.width = 50
        contenedorI.appendChild(img)
    })

    exito.textContent = '¡Bien!, La consulta fue exitosa...'
    error.textContent = ''

}

function mostrarError(){

    exito.textContent = ''
    error.textContent = '¡Que mal!, El producto no existe...'

    datostabla.forEach( (datos) => {
        datos.textContent = ''
    })
}