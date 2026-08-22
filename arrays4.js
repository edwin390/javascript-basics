let usuarios = ["Edwin", "Carlos", "Ana", "Luis", "María"];
let buscado = "Ana";

let usuarioEncontrado = usuarios.find(function(usuario) {
    return usuario === buscado;
});

if (usuarioEncontrado) {
    console.log("Usuario encontrado: " + usuarioEncontrado);
} else {
    console.log("Usuario no encontrado");
}