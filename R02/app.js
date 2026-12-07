const estado = document.querySelector("#estado");
const boton = document.querySelector("#recibir");

function registrarRecepcion() {
    estado.textContent = "Equipo recibido. Pendiente de revisión."
    boton.disabled = true;
    console.log("Recepción registrada: RT-204.");
}

boton.addEventListener("click", registrarRecepcion);