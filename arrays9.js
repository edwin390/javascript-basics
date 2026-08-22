function encuentraMayor(array) {
    let mayor = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > mayor) {
            mayor = array[i];
        }
    }
    return mayor;
}

let numeros = [10, 50, 23, 89, 12];

console.log(encuentraMayor(numeros));