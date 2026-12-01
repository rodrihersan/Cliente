const URL = "http://localhost:3000/";
let laberintos = [];

async function cargarLaberintos() {
  let respuestaLaberintos = await fetch(URL + "laberintos");
  let conceptos = await respuestaLaberintos.json();
  conceptosCargados = conceptos;
  mostrarConceptos(conceptos);
}
