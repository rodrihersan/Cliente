document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementsByTagName("form")[0];
    form.addEventListener("submit", validarFormulario);
});

function validarFormulario(event) {
    event.preventDefault();
    let textoAvisos = "";
    let nombre = document.getElementsByName("nombreCliente")[0];
    
    if (!nombre.validity.valid) {
        textoAvisos += "Debe incluir un nombre \n";
    }

    let tel = document.getElementsByName("telefono")[0];
    if (!tel.validity.valid.patternMismatch){
         textoAvisos += "Debe incluir un telefono valido \n";
    }

    let email = document.getElementsByName("correoE")[0];
    if (!email.validity.valid) {
        textoAvisos += "Debe incluir un email valido \n";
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