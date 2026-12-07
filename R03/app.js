const nombre = document.querySelector("#nombre");
const tarjeta = document.querySelector("#tarjeta");

function actualizarTarjeta(){
    const texto = nombre.value.trim();
    
    if (texto === ""){
        tarjeta.textContent = "Escribe tu nombre";
    } else {
        tarjeta.textContent = "Visitante: " + nombre.value;
    }
    console.log(tarjeta.textContent);
}
nombre.addEventListener("input", actualizarTarjeta);
actualizarTarjeta();