//script para listar los productos con datatables


document.getElementById('listar').addEventListener('click', (e) => {
    e.preventDefault()

    //listarProductos()

    //desactivamos el boton
    document.getElementById('listar').disabled = true

        
    $('#tablaDatos').DataTable({
        ajax: '/productos/listar',
        columns: [
            { data: 'id' },
            { data: 'nombre' },
            { data: 'descripcion' },
            { data: 'precio' },
            { data: 'cantidad'}
        ],
        pageLength: 5,
        lengthMenu: [ [5, 10, 20], [5, 10, 20] ],
        language: {
            processing: "Cargando...",
            search: "Buscar:",
            lengthMenu: "Mostrar _MENU_ registros",
            info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
            infoEmpty: "Mostrando 0 a 0 de 0 registros",
            paginate: {
            first: "Primero",
            last: "Último",
            next: "Siguiente",
            previous: "Anterior"
            }
        }
        })

        //creamos una instancia de tipo DataTable en la referencia con id tablaDatos del frontend
        let table = new DataTable('#tablaDatos')

    })




//funcion asincrona para listar los datos
async function listarProductos(){

    let url = '/productos/listar'

    let respuesta = await fetch(url)

    let datos = await respuesta.json()

    const tbody = document.getElementById('tbodyDatos')

    datos.data.forEach((producto) => {
        //creamos la fila para cada producto
        const fila = document.createElement('tr')
        //creamos las celdas para cada valor de la fila del producto
        const celdaId = document.createElement('td')
        //ingresamos el id del producto en la celda
        celdaId.textContent = producto.id
        const celdaNombre = document.createElement('td')
        celdaNombre.textContent = producto.nombre
        const celdaDescripcion = document.createElement('td')
        celdaDescripcion.textContent = producto.descripcion
        const celdaPrecio = document.createElement('td')
        celdaPrecio.textContent = producto.precio
        const celdaCantidad = document.createElement('td')
        celdaCantidad.textContent = producto.cantidad

        //insertamos en la fila cada una de las celdas
        fila.appendChild(celdaId)
        fila.appendChild(celdaNombre)
        fila.appendChild(celdaDescripcion)
        fila.appendChild(celdaPrecio)
        fila.appendChild(celdaCantidad)

        //insertamos cada fila en el cuerpo de la tabla
        tbody.appendChild(fila)

    })

    //desactivamos el boton
    document.getElementById('listar').disabled = true

    //creamos una instancia de tipo DataTable en la referencia con id tablaDatos del frontend
    let table = new DataTable('#tablaDatos')
    
}