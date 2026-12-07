const empresa = document.getElementById("empresa");
const descripcion = document.querySelector("#descripcion");
const horario = document.querySelector("#horario");

empresa.textContent = "BikeRent";
descripcion.textContent = "Alquiler de bicicletas urbanas.";
horario.textContent = "Hoy: 09:00–18:00";
console.log("Empresa preparada: " + empresa.textContent);
