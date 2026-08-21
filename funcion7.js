function validarUsuario(nombre, edad){
    if(!nombre || edad < 18){
        return false;
    } else {
        return true;
    }
}

if(validarUsuario("Edwin", 20)){
    console.log("Usuario válido");
} else {
    console.log("Usuario no válido");
}

if(validarUsuario("", 20)){
    console.log("Usuario válido");
} else {
    console.log("Usuario no válido");
}