


//buscar y capturar boton de registro
// const registrarbtn = document.getElementById('registrar')
// registrarbtn.addEventListener('click', registroproducto)

//pedirId()

document.getElementById('registrar').addEventListener('click', (e) =>{
    e.preventDefault()

    registroproducto()
})

// function pedirId(){
//     //definimos la ruta para recuperar los datos de los productos
//     let url = '/productos/consulta'

//     fetch(url)
//         .then(respuesta => respuesta.json())
//             .then(datos =>{
//                 //capturamos el tamaño del vector
//                 let tam = datos.length
//                 //capturamos el ultimo indice del vector
//                 let ultimo = datos[tam-1]
//                 //al valor del ultimo indice en su clave id le sumamos 1
//                 let ultid = parseInt(ultimo.id) + 1
//                 //capturamos el campo html para el id
//                 let id = document.getElementById('dato1')
//                 //al campo le asignamos el valor del ultimo id + 1
//                 id.value = ultid
//                 id.readOnly = true
//             })
// }

async function registroproducto(){

    //buscar y capturar el formulario
    const formulario = document.getElementById('formupost')

    let datos = new FormData(formulario) //creamos una instancia de FormData y le asociamos nuestro formulario

    // let datosjson = Object.fromEntries(datos.entries()) //capturamos los datos ingresados por el usuario

    // if(!datosjson.nombre || !datosjson.descripcion || !datosjson.precio || !datosjson.cantidad){
        
    //     Swal.fire({
    //             icon: "error",
    //             title: "Uno o más campos están vacíos",
    //             text: "Verifique todos los datos e intente nuevamente!",
    //             footer: '<p style="color:red">El registro requiere de todos los valores</p>',
    //             confirmButtonColor: '#fd0421ff',
    //             confirmButtonText: 'Verificar'
    //             })

    //     return
    // }

    const urlpeticion = '/productos/registro' 

    const config = {
        method: 'POST',
        body: datos
    }
    
        let peticion = await fetch(urlpeticion, config)

        let valores = await peticion.json()
        //alert de confirmacion de recepción de la respuesta
        Swal.fire({
                title: "Producto Registrado!",
                icon: "success",
                draggable: true,
                confirmButtonColor: '#69a705ff'
                })
        //hacer un reset al formulario
        document.getElementById('formupost').reset()
        //formulario.reset()
        //pedir el id del ultimo producto
        //pedirId()
        console.log('Respuesta desde el servidor', valores)

}

