function compras(precio,cantidad,descuento ){ 
    if(cantidad <= 0 || precio <= 0){
        return "Datos inválidos.";
    }
    else{
        let total = precio * cantidad;
        if(total >= 1000){
            total = total * (1 - descuento);
        }
        return total;
    }
}

console.log("Total de la compra de 5 artículos a $250 cada uno: " + compras(250, 5, 0.10));
console.log("Total de la compra de 2 artículos a $400 cada uno: " + compras(400, 2, 0.10));
console.log("Total de la compra de 0 artículos a $100 cada uno: " + compras(100, 0, 0.10));
