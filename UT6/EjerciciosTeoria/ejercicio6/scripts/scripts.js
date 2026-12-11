document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementsByTagName("form")[0];
    form.addEventListener("submit", validarFormulario);
});

function validarFormulario(event) {
    let avisoAnterior = document.querySelector(".bordeRojo");

    if (avisoAnterior != null) {
        avisoAnterior.remove();
    }

    event.preventDefault();
    let textoAvisos = "";
    let nombre = document.getElementsByName("nombreCliente")[0];
    
    if (!nombre.validity.valid) { //valid valida todos los ateibutos, en este caso required y el pattern
        textoAvisos += "Debe incluir un nombre \n";
    }


    let tel = document.getElementsByName("telefono")[0];
    if (!tel.validity.valid){
        if(tel.validity.valueMissing){
            textoAvisos += "El apartado telefono debe tener un numero de telefono \n";
        }else if(tel.validity.patternMismatch){
            textoAvisos += "El patron introducido no es valido. Patron aceptado: NNN NNN NNN \n";
        }else{
            textoAvisos += "Otro error";
        }
    }

    let email = document.getElementsByName("correoE")[0];
    if (!email.validity.valid) {
        textoAvisos += "Debe incluir un email valido \n";
    }

    let taxi = document.getElementsByName("taxi")[0];
    if (taxi.validity.valueMissing) {
        textoAvisos += "Debe seleccionar un tipo de vehículo \n";
    }

    let fecha = document.getElementsByName("fecha")[0];
    if (fecha.validity.valueMissing) {
        textoAvisos += "Debe introducir una fecha \n";
    }

    if (fecha.validity.rangeUnderflow) {
        textoAvisos += "No se puede reservar una fecha anterior a hoy \n";
    }

    if (textoAvisos != ""){
        let divAvisos = document.createElement("div");
        divAvisos.classList.add("bordeRojo");
        divAvisos.innerText = textoAvisos;
        let formulario = event.target;
        let ultimoHijo = formulario.children[formulario.children.length-1];
        ultimoHijo.before(divAvisos);
    }
}