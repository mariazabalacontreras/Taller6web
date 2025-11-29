document.addEventListener("DOMContentLoaded", function () {
    mostrardueños()
})

function obtenerdueños() {
    let lista = localStorage.getItem("listaDueños")
    return lista ? JSON.parse(lista) : []
}

function guardardueños(lista) {
    localStorage.setItem("listaDueños", JSON.stringify(lista))
}

let formulario = document.getElementById("formularioDueños")

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault()
    
    let identificacion = document.getElementById("identificacionDueño").value.trim()
    let nombre = document.getElementById("nombreDueño").value.trim()
    let correo = document.getElementById("correoDueño").value.trim()
    let telefono = document.getElementById("telefonoDueño").value.trim()
    let direccion = document.getElementById("direccionDueño").value.trim()

    let lista = obtenerdueños()

    if (lista.some(d => d.identificacion === identificacion)) {
        alert("Esa identificación ya existe.")
        return
    }

    let nuevoDueño = {identificacion,nombre,correo,telefono,direccion }

    lista.push(nuevoDueño)
    guardardueños(lista)

    alert("Dueño registrado.")
    formulario.reset()
    mostrardueños()
});



function mostrardueños() {

    let lista = obtenerdueños()
    console.table(lista)

    let tabla = document.getElementById("tablaDueños")
    if (!tabla) return

    tabla.innerHTML = "";

    lista.forEach(dueño => {
        let fila = `
            <tr>
                <td>${dueño.identificacion}</td>
                <td>${dueño.nombre}</td>
                <td>${dueño.correo}</td>
                <td>${dueño.telefono}</td>
                <td>${dueño.direccion}</td>
            </tr>
        `
        tabla.innerHTML += fila
    });
}


document.getElementById("btnConsultarDueño").addEventListener("click", function () {

    let id = document.getElementById("identificacionDueño").value.trim()
    let lista = obtenerdueños()

    let dueño = lista.find(d => d.identificacion === id)

    if (!dueño) {
        alert("El dueño no existe.")
        return
    }

    document.getElementById("nombreDueño").value = dueño.nombre
    document.getElementById("correoDueño").value = dueño.correo
    document.getElementById("telefonoDueño").value = dueño.telefono
    document.getElementById("direccionDueño").value = dueño.direccion
});


document.getElementById("btnActualizarDueño").addEventListener("click", function () {

    let id = document.getElementById("identificacionDueño").value.trim()
    let lista = obtenerdueños()

    let index = lista.findIndex(d => d.identificacion === id)

    if (index === -1) {
        alert("El dueño no existe.")
        return
    }

    lista[index].nombre = document.getElementById("nombreDueño").value.trim()
    lista[index].correo = document.getElementById("correoDueño").value.trim()
    lista[index].telefono = document.getElementById("telefonoDueño").value.trim()
    lista[index].direccion = document.getElementById("direccionDueño").value.trim()

    guardardueños(lista)

    alert("Dueño actualizado.")
    mostrardueños()
});


document.getElementById("btnEliminarDueño").addEventListener("click", function () {

    let id = document.getElementById("identificacionDueño").value.trim()
    let lista = obtenerdueños()

    let nuevaLista = lista.filter(d => d.identificacion !== id)

    if (nuevaLista.length === lista.length) {
        alert("El dueño no existe.")
        return
    }

    guardardueños(nuevaLista)

    alert("Dueño eliminado.")
    mostrardueños()
});