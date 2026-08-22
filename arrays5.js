let frutas = ["manzana", "plátano", "naranja", "uva"];

let buscados = ["mango", "naranja"];

let frutasEncontradas = frutas.some(function(fruta) {
    return buscados.includes(fruta);
});

console.log(frutasEncontradas);