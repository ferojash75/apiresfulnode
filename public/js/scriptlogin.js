//capturamos el boton del login y prevenimos su evento por defecto y cargamos la funcion de login
document.getElementById('logear').addEventListener('click', (e) =>{
    e.preventDefault()
    //buscamos y capturamos en formulogin el formulario html
    const formulogin = document.getElementById('loginform')
    //instanciamos un nuevo objeto de tipo FormData y le asignamos el formulario de login
    let datos = new FormData(formulogin)
    //capturamos solo lo que el usuario digita como valor en los campos de texto
    let datojson = Object.fromEntries(datos.entries())
    //pasar como parametro los valores que digito el usuario a la funcion de loginPost()
    loginPost(datojson)
})

async function loginPost(datojson){

    const urllogin = '/usuarios/login'

    const config = {
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(datojson)
    }
    //realizo la peticion a la rutalogin con el formato de config
    try{
        let peticion = await fetch(urllogin, config)
        
        let valores = await peticion.json()

        if(!peticion.ok){
            alert('Credenciales incorrectas.')
            return
        }
        
        //alert('Credenciales correctas')
        Swal.fire({
                title: "Credenciales correctas ¡Bienvenido!",
                icon: "success",
                draggable: true,
                confirmButtonColor: '#69a705ff'
                }).then(() => {
                    let usuario = valores.nombreus
                    let token = valores.token
                    sessionStorage.setItem(usuario, token)

                    //guardamos el token en una cookie
                    document.cookie = `token=${token}; path=/`

                    //sessionStorage.clear()

                    window.location = `/productos?usuario=${usuario}`

                })

        //let usuario = valores.nombreus
        //window.location = `/productos?usuario=${usuario}`

    }catch(error){
        Swal.fire({
                icon: "error",
                title: "Una o más credenciales son necesarias",
                text: "Verifique el usuario y la contraseña e intentelo nuevamente...",
                footer: '<p style="color:red">Todos los campos son obligatorios</p>',
                confirmButtonColor: '#fd0421ff',
                confirmButtonText: 'Verificar'
                })
        console.error('Error:', error)
    }


        
}