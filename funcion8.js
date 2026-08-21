function convertirGrados(grados, unidad) {
    if (unidad === "C") {
        return (grados * 9/5) + 32; // Convertir de Celsius a Fahrenheit
    } else if (unidad === "F") {
        return (grados - 32) * 5/9; // Convertir de Fahrenheit a Celsius
    } else {
        return "Unidad no válida. Use 'C' para Celsius o 'F' para Fahrenheit.";
    }   
}

console.log("100 grados Celsius a Fahrenheit: " + convertirGrados(100, "C"));
console.log("0 grados Celsius a Fahrenheit: " + convertirGrados(0, "C"));
console.log("212 grados Fahrenheit a Celsius: " + convertirGrados(212, "F"));