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
    let caracteres10 = document.getElementsByName("caracteres10")[0];
    
    if (!caracteres10.validity.valid) { //valid valida todos los ateibutos, en este caso required y el pattern
        if(caracteres10.validity.valueMissing){
            textoAvisos += "El apartado caracteres10 debe tener un codigo de letras-numeros \n";
        }else if(caracteres10.validity.patternMismatch){
            textoAvisos += "El patron introducido no es valido. Solo numeros letras mayus minus \n";
        }else{
            textoAvisos += "Otro error";
        }
    }

    let caracteres10y3numeros = document.getElementsByName("caracteres10y3numeros")[0];
    
    if (!caracteres10y3numeros.validity.valid) { //valid valida todos los ateibutos, en este caso required y el pattern
        if(caracteres10y3numeros.validity.valueMissing){
            textoAvisos += "El apartado caracteres10y3numeros debe tener un codigo de letras-numeros \n";
        }else if(caracteres10y3numeros.validity.patternMismatch){
            textoAvisos += "El patron introducido no es valido. Solo numeros letras mayus minus \n";
        }else{
            textoAvisos += "Otro error";
        }
    }
    
/*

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
*/

    if (textoAvisos != ""){
        let divAvisos = document.createElement("div");
        divAvisos.classList.add("bordeRojo");
        divAvisos.innerText = textoAvisos;
        let formulario = event.target;
        let ultimoHijo = formulario.children[formulario.children.length-1];
        ultimoHijo.before(divAvisos);
    }
}