let ventas = [250, 500, 1200, 300, 800, 1500];

function analizarVentas(ventas) {
    let totalVentas = 0;
    let promedioVentas = 0;
    let ventaMayor = ventas[0];
    let ventasAltas = 0;
    for (let i = 0; i < ventas.length; i++) {
        totalVentas += ventas[i];
        if (ventas[i] > ventaMayor) {
            ventaMayor = ventas[i];
        }
        if (ventas[i] > 1000) {
            ventasAltas++;
        }
    }
    promedioVentas = totalVentas / ventas.length;
    return {
        "total de las Ventas": totalVentas,
        "promedio de las Ventas": promedioVentas,
        "venta mayor": ventaMayor,
        "ventas altas": ventasAltas
    };
}

let resultado = analizarVentas(ventas);

console.log(resultado);