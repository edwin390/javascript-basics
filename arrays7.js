let edades = [15, 21, 17, 30, 14, 25, 18, 12];
let mayoresDeEdad = 0;
for (let i = 0; i < edades.length; i++) {
    if (edades[i] >= 18) {
        mayoresDeEdad++;
    }
}
console.log(mayoresDeEdad);