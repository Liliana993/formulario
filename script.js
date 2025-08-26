
document.getElementById("my-form").addEventListener("submit", function(event){
    event.preventDefault();
    let errors = [];

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let email = document.getElementById("email").value;
    let date = document.getElementById("date").value;
    let pais = document.getElementById("pais").value;

    if(nombre.length < 3){
        errors.push("Nombre debe tener más de 3 carácteres.")
    }

    if(apellido.length < 3){
        errors.push("Apellido debe tener más de 3 carácteres.")
    }

    let emailPatterns = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if(!emailPatterns.test(email)){
        errors.push("Ingresa una dirección de email válida.")
    }

    if(errors.length > 0){
        document.getElementById('error').innerHTML = errors.join('<br>');
    }else {
        document.getElementById('error').innerHTML = 'Successfully';
    }
})