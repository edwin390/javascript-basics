let precio= 100;
let cantidad= 12;
let descuento= 0.1; // 10% de descuento
let total= precio * cantidad;
let totalConDescuento= total - (total * descuento);

console.log("El precio es: $" + precio);
console.log("La cantidad es: " + cantidad);
console.log("El total es: $" + total);
if (total >= 1000) {
    console.log("El total con descuento es: $" + totalConDescuento);
} else {
    console.log("No hay descuento aplicado");
}