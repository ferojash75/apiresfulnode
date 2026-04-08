//pedirId()

document.getElementById('registraru').addEventListener('click', (e) => {
    e.preventDefault()

    postDatos()

})

//funcion para consultar el usuario y recuperar su id
// function pedirId(){

//     let url = '/usuarios/consulta'

//     fetch(url)
//         .then(respuesta => respuesta.json())
//             .then(datos =>{
//                 const tam = datos.length
//                 const ult = datos[tam-1]
//                 let ultid = parseInt(ult.id) + 1
//                 let id = document.getElementById('idu')
//                 id.value = ultid
//                 id.readOnly = true
//             })

// }

//funcion para registrar los datos
async function postDatos() {

    const formulario = document.getElementById('enviardatosu')

    let datos = new FormData(formulario)

    const urlpeticion = '/usuarios/registro'

    const config = {
        method: 'POST',
        body: datos
    }

    let peticion = await fetch(urlpeticion, config)

    let valores = await peticion.json()

    Swal.fire({
                title: "Usuario Registrado!",
                icon: "success",
                draggable: true,
                confirmButtonColor: '#69a705ff'
                })

    document.getElementById('enviardatosu').reset()

    //pedirId()

    console.log('Respuesta desde el servidor', valores)
    
}