function alerta(){
    const nombre = document.getElementById("nombreUsuario").value
    const apellido = document.getElementById("apellidoUsuario").value
    const edad = document.getElementById("edadUsuario").value
    if(nombre && apellido && edad){
        alert(`Hola ${nombre} ${apellido}, tienes ${edad} años.`);
    } else{
        alert("Por favor, completa todos los campos.");
    }
}