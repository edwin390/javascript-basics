let numeros = [10, 20, 30, 40, 50];

let suma = numeros.reduce(function(acumulador, numero) {
    return acumulador + numero;
}, 0);

console.log(suma);

