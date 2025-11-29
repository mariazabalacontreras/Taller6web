document.addEventListener("DOMContentLoaded", function () {
    cargardueñosselect()
    mostarmascotas()
});


function obtenermascotas() {
    let lista = localStorage.getItem("listaMascotas")
    return lista ? JSON.parse(lista) : []
}

function guardarmascotas(lista) {
    localStorage.setItem("listaMascotas", JSON.stringify(lista))
}

function obtenerdueños() {
    let lista = localStorage.getItem("listaDueños")
    return lista ? JSON.parse(lista) : []
}


function cargardueñosselect() {
    let select = document.getElementById("dueñoMascota")
    let lista = obtenerdueños()

    select.innerHTML = "<option value=''>Selecione Un Dueño</option>"

    lista.forEach(dueño => {
        let opcion = document.createElement("option")
        opcion.value = dueño.identificacion;
        opcion.textContent = `${dueño.nombre}`
        select.appendChild(opcion)
    })
}



let formulario = document.getElementById("formularioMascotas")

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault()

    let identificacion = document.getElementById("identificacionMascota").value.trim()
    let nombre = document.getElementById("nombreMascota").value.trim()
    let tipo = document.getElementById("tipoMascota").value
    let fecha = document.getElementById("fechaNacimiento").value
    let dueño = document.getElementById("dueñoMascota").value

    let lista = obtenermascotas()

    if (lista.some(m => m.identificacion === identificacion)) {
        alert("Esa identificación ya existe.")
        return
    }

    let nuevaMascota = {identificacion, nombre,tipo,fecha,dueño }

    lista.push(nuevaMascota)
    guardarmascotas(lista)

    alert("Mascota registrada.")
    formulario.reset()
    cargardueñosselect()
    mostarmascotas()
});



function mostarmascotas() {

    let lista = obtenermascotas()
    console.table(lista)

    let tabla = document.getElementById("tablaMascotas")
    if (!tabla) return
    tabla.innerHTML = ""

    lista.forEach(mascota => {
        let fila = `
            <tr>
                <td>${mascota.identificacion}</td>
                <td>${mascota.nombre}</td>
                <td>${mascota.tipo}</td>
                <td>${mascota.fecha}</td>
                <td>${mascota.dueño}</td>
            </tr>
        `
        tabla.innerHTML += fila
    })
}

document.getElementById("btnConsultarMascota").addEventListener("click", function () {

    let id = document.getElementById("identificacionMascota").value.trim()
    let lista = obtenermascotas()

    let mascota = lista.find(m => m.identificacion === id)

    if (!mascota) {
        alert("La mascota no existe.")
        return
    }

    document.getElementById("nombreMascota").value = mascota.nombre
    document.getElementById("tipoMascota").value = mascota.tipo
    document.getElementById("fechaNacimiento").value = mascota.fecha
    document.getElementById("dueñoMascota").value = mascota.dueño
});


document.getElementById("btnActualizarMascota").addEventListener("click", function () {

    let id = document.getElementById("identificacionMascota").value.trim()
    let lista = obtenermascotas()

    let index = lista.findIndex(m => m.identificacion === id)

    if (index === -1) {
        alert("La mascota no existe.")
        return
    }

    lista[index].nombre = document.getElementById("nombreMascota").value.trim()
    lista[index].tipo = document.getElementById("tipoMascota").value
    lista[index].fecha = document.getElementById("fechaNacimiento").value
    lista[index].dueño = document.getElementById("dueñoMascota").value

    guardarmascotas(lista)

    alert("Mascota actualizada correctamente.")
    mostarmascotas()
});

document.getElementById("btnEliminarMascota").addEventListener("click", function () {

    let id = document.getElementById("identificacionMascota").value.trim()
    let lista = obtenermascotas()

    let nuevaLista = lista.filter(m => m.identificacion !== id)

    if (nuevaLista.length === lista.length) {
        alert("La mascota no existe.")
        return
    }

    guardarmascotas(nuevaLista)

    alert("Mascota eliminada correctamente.")
    mostarmascotas()
});