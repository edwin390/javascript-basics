function esPar(num){
    if(num % 2 === 0){
        console.log("El número " + num + " es par.");
        return true;
    } else {
        console.log("El número " + num + " no es par.");
        return false;
    }
}

let esNumeroPar = esPar(3);