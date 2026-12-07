const nombre = document.querySelector("#nombre");
const incidencia = document.querySelector("#incidencia");
const vista = document.querySelector("#vista");
const preparar = document.querySelector("#preparar");
const estado = document.querySelector("#estado");

function actualizarVista() {
    const textoNom = nombre.value.trim();
    const textoInc = incidencia.value.trim();

    if (textoNom === "" || textoInc === ""){
        vista.textContent = "Completa nombre e incidencia.";
    } else {
        vista.textContent = textoNom + " : " + textoInc;
    }
    preparar.disabled = false;
    estado.textContent = "Solicitud no confirmada";
}

function prepararSolicitud() {
    const textoNom = nombre.value.trim();
    const textoInc = incidencia.value.trim();

    if (textoNom === "" || textoInc === ""){
        estado.textContent = "Faltan datos: revisa nombre e incidencia.";
        console.log("Solicitud incompleta.");

    } else {
        estado.textContent = "Solicitud preparada para " + textoNom;
        preparar.disabled = true;
        console.log("Solicitud preparada para " + textoNom + ".");
    }
}
nombre.addEventListener("input", actualizarVista);
incidencia.addEventListener("input", actualizarVista);
preparar.addEventListener("click", prepararSolicitud);
actualizarVista();


