window.onload = function () {
  document.getElementById("tablaDatos").addEventListener("click",crearNuevaFila.bind(document.getElementById("tablaDatos")),false);
};
//Ejemplo Punto 1.7 de los apuntes

//ejercicio3 teoria ya refactorizado
function crearNuevaFila() {
  let numFilas = this.childElementCount;
  let filaCreacion = document.createElement("tr");
  filaCreacion.setAttribute("id", numFilas);

  let columnaCreacion1 = document.createElement("td");
  let columnaCreacion2 = document.createElement("td");
  columnaCreacion1.innerText = numFilas;
  columnaCreacion2.innerText = numFilas+1;

  filaCreacion.append(columnaCreacion1);
  filaCreacion.append(columnaCreacion2);
  this.append(filaCreacion);

  document.getElementById(numFilas).addEventListener("click", (event) => {
      alert("Id: " + event.currentTarget.id);
      //si quitamos este evento (el stopPropagation) hara que al pulsar en una celda se propage los dos eventos
      //de click, sin embargo si hacemos clik en la tabla unicamente 
      //se ejecutara la creacion de celdas
      event.stopPropagation();
    },
    false
  );
}
