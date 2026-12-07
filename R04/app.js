const empresa = document.querySelector("#empresa");
const producto = document.querySelector("#producto");
const titulo = document.querySelector("#titulo");
const vista = document.querySelector("#vista");

function actualizarAnuncio(){

    const textoEmp = empresa.value.trim();
    const textoProd = producto.value.trim();
    
    if (textoEmp === "") {
        titulo.textContent = "Anuncio incompleto";
        vista.textContent = "Completa empresa y producto.";

    } else if (textoProd === "") {
        titulo.textContent = "Anuncio incompleto";
        vista.textContent = "Completa empresa y producto.";

    } else {
         titulo.textContent = "Novedad de empresa.";
         vista.textContent = textoEmp + " presenta: " + textoProd + ".";
    }
    console.log(vista.textContent);
}
empresa.addEventListener("input", actualizarAnuncio);
producto.addEventListener("input", actualizarAnuncio);
actualizarAnuncio();