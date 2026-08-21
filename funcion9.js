function mayorde4(a,b,c,d){
    let mayor = a;
    if(b > mayor){
        mayor = b;
    }
    if(c > mayor){
        mayor = c;
    }
    if(d > mayor){
        mayor = d;
    }
    return mayor;
}

console.log("El mayor de 10, 20, 30, 40: " + mayorde4(10, 20, 30, 40));