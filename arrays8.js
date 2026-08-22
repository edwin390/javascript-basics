function promedio(numeros) {
    let suma = 0;
    for (let i = 0; i < numeros.length; i++) {
        suma += numeros[i];
    }
    return suma / numeros.length;
}

let numeros = [80, 90, 70, 100];

let resultado = promedio(numeros);

console.log(resultado);
