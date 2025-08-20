const nombre = document.getElementById("nombreUsuario")
const apellido = document.getElementById("apellidoUsuario")
const edad = document.getElementById("edadUsuario")

function alerta(){
    alert(`Hola ${nombre.value} ${apellido.value}, tienes ${edad.value} años.`);
}