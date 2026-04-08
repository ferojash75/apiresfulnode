document.getElementById('enviaru').addEventListener('click', (e) => {
    e.preventDefault()

    let nombreu = document.getElementById('nombreu').value

    if(!nombreu) {
        Swal.fire({
                icon: "error",
                title: "El campo de consulta no puede estar vacío",
                text: "Verifique su contenido e intentelo nuevamente...",
                confirmButtonColor: '#fd0421ff',
                confirmButtonText: 'Verificar'
                })
        return
    }

    pedirDatos(nombreu)

})

let exito = document.getElementById('exito')
let error = document.getElementById('error')
let datostabla = document.querySelectorAll('#datostabla td')

async function pedirDatos(nombreu){
    
    const url = `/usuarios/consultar/${nombreu}`

    try{
        const respuesta = await fetch(url)
        if(!respuesta.ok){
            mostrarError()
            return
        }else{
            const datos = await respuesta.json()
            mostrarDatos(datos)
            document.getElementById('nombreu').value = ''
        }
        

    }catch(error){

        mostrarError()

    }
    
}


function mostrarDatos(datos){

    let id = document.getElementById('idu')
    id.textContent = datos.id
    let nombres = document.getElementById('nombresu')
    nombres.textContent = datos.nombres
    let nombreusuario = document.getElementById('nombreusuariou')
    nombreusuario.textContent = datos.nombreusuario
    let password = document.getElementById('passwordu')
    password.textContent = datos.password
    let correo = document.getElementById('correou')
    correo.textContent = datos.correo
    let telefono = document.getElementById('telefonou')
    telefono.textContent = datos.telefono
    let rol = document.getElementById('rolu')
    rol.textContent = datos.rol

    let foto = document.getElementById('fotou')
    let fotoperfil = document.createElement('img')
    let fotouser = datos.foto.replace(/^public\\/g, '../')
    fotoperfil.src = fotouser
    fotoperfil.width = 50

    foto.innerHTML = ''
    foto.appendChild(fotoperfil)

    exito.textContent = '¡Bien!, La consulta fue exitosa...'
    error.textContent = ''
}

function mostrarError(){

    exito.textContent = ''
    error.textContent = '¡Uppss!, El usuario no existe...'

    datostabla.forEach( (datos) => {
        datos.textContent = ''
    })
}