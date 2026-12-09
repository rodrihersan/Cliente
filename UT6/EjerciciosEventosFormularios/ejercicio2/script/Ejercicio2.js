window.addEventListener("load",() => {
    let recuperarBody = document.querySelector("body");
    let crearP = document.createElement("p");
    recuperarBody.append(crearP);

    let letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    
    window.addEventListener("keydown", (evento) => {
        let tecla = evento.key.toUpperCase();
        if (tecla.length == 1 && tecla >= "A" && tecla <= "Z") {

            let contador = 0;
            let listaDNI = "";

            for (let i = 1; i <= 9999; i++) {
                let letra = letras[i % 23];

                if (letra == tecla) {
                    contador++;
                    let dni = String(i).padStart(4, "0");

                    listaDNI += dni + letra + ", ";
                }
            }

            crearP.innerHTML = "Has pulsado la letra " + tecla +
                "<br>Hay " + contador + " DNI con esa letra:<br>" +
                listaDNI;

        }

    });

});