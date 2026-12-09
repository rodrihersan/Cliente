let intervalo;

function aviso() {
    intervalo = setInterval(function() {
        alert("Este sábado a las 3 son las 2");
    }, 5000);
}

function pararAviso() {
    clearInterval(intervalo);
}