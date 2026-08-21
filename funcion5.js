function calcular(a,b,operacion){
    if(operacion === "sumar"){
        return a + b;
    }
    else if(operacion === "restar"){
        return a - b;
    }
    else if(operacion === "multiplicar"){
        return a * b;
    }
    else if(operacion === "dividir"){
        if(b !== 0){
            return a / b;
        }else{
            return "Error: División por cero";
        }
    }
    else{
        return "Error: Operación no válida";
    }
}

console.log(calcular(10, 5, "sumar"));
console.log(calcular(10, 5, "restar"));
console.log(calcular(10, 5, "multiplicar"));
console.log(calcular(10, 5, "dividir"));