document.addEventListener("DOMContentLoaded", function () {
    mostrartabla()
})


function obtenerdueños() {
    let lista = localStorage.getItem("listaDueños")
    return lista ? JSON.parse(lista) : []
}

function obtenermascotas() {
    let lista = localStorage.getItem("listaMascotas")
    return lista ? JSON.parse(lista) : []
}


function mostrartabla() {
    let tabla = document.getElementById("tablaTotal")
    tabla.innerHTML = ""

    let dueños = obtenerdueños()
    let mascotas = obtenermascotas()

    if (mascotas.length === 0) {
        for (let i = 0; i < 5; i++) {
            tabla.innerHTML += `
                <tr>
                    <td>&nbsp;</td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            `
        }
        return
    }

    mascotas.forEach(mascota => {
        let dueño = dueños.find(d => d.identificacion === mascota.dueño)
        let nombreDueño = dueño ? dueño.nombre : "No encontrado"

        let fila = `
            <tr>
                <td>${nombreDueño}</td>
                <td>${mascota.nombre}</td>
                <td>${mascota.tipo}</td>
                <td>${mascota.fecha}</td>
            </tr>
        `
        tabla.innerHTML += fila
    });
}