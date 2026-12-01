/*1. Crea una clase Contador con los métodos para incrementar y decrementar el contador. La
clase contendrá un constructor con parámetros, los métodos necesarios para incrementar y
decrementar el contador y los métodos getters y setters.*/

class Contador {
    constructor(valor = 0) {
        this.valor = valor;
    }

    getValor() {
        return this.valor;
    }

    setValor(nuevoValor) {
        if (typeof nuevoValor === "number" && !Number.isNaN(nuevoValor)) {
            this.valor = nuevoValor;
        }
    }

    incrementar() {
        this.valor++;
        return this.valor;
    }

    decrementar() {
        this.valor--;
        return this.valor;
    }
}

/*2. Implementa un solución para el siguiente supuesto:
a. Crea una clase Cuenta con las propiedades ingreso, reintegro y transferencia. La
clase contendrá un constructor con parámetros y los métodos getters y setters.*/
    class Cuenta{
        constructor(ingreso, reintegro, trasnferencia){
            this.ingreso = ingreso;
            this.reintegro = reintegro;
            this.trasnferencia = trasnferencia;
        }

        getIngreso(){
            return this.ingreso;
        }

        getReintegro(){
            return this.reintegro;
        }

        getTransferencia(){
            return this.trasnferencia;
        }

        setIngreso(cantidad){
            this.ingreso = cantidad;
        }

        setReintegro(cantidad){
            this.reintegro = cantidad;
        }

        setTransferencia(cantidad){
            this.trasnferencia = cantidad;
        }
    }
/*b. Crea una página web con un botón, que cada vez que se pulse desencadenará la
siguiente acción:
    i. Pedirá al usuario por pantalla cantidad a ingresar. Dicha cantidad se almacenará como valor numérico.
    ii. Preguntará al usuario si la cantidad introducida es para ingresar o para realizar una transferencia.
    iii. En caso de ingreso almacenará el valor en ingreso y lo sumará a lo que haya en el campo reintegro.
    iv. En caso de transferencia restará dicho valor a reintegro y lo almacenará en transferencia.*/
/*c. Recuerda hacer un tratamiento de errores en caso de que se produzcan.*/

    const miCuenta = new Cuenta(0, 0, 0);

    function ejercicio2(){
        try{
            let cantidadIngresar = Number(prompt("Introduce la cantidad a ingresar: "));
            
            if (isNaN(cantidadIngresar) || cantidadIngresar <= 0) {
            throw new Error("La cantidad introducida no es válida.");
            }

            let tipoDeIngreso = prompt("Introduzca TRA si desea hacer una trasnferencia o ING si desea hacer un ingreso: ");
            if(tipoDeIngreso == "ING" || tipoDeIngreso == "ing"){
                cantidad = cantidadIngresar + getReintegro; 
            }
            if(tipoDeIngreso == "TRA" || tipoDeIngreso == "tra"){
                miCuenta.setIngreso(cantidadIngresar);
                miCuenta.setReintegro(miCuenta.getReintegro() + cantidadIngresar);
            } else if (tipoDeIngreso == "TRA" || tipoDeIngreso == "tra") {
                miCuenta.setReintegro(miCuenta.getReintegro() - cantidadIngresar);
                miCuenta.setTransferencia(cantidadIngresar);
            } else {
                throw new Error("Tipo de operación incorrecto.");
            }

            console.log("Ingreso: " + miCuenta.getIngreso());
            console.log("Reintegro: " + miCuenta.getReintegro());
            console.log("Transferencia: " + miCuenta.getTransferencia());
        }catch(error){
            alert("Error: " + error.message);
        }
    } 

    /*3. Crea una clase Libro con las propiedades nombre, ISBN, fechaPubli y prestado(tomará los
    valores true o false) y los métodos préstamo, devolución y toString. La clase contendrá,
    además, un constructor con parámetros y los métodos getters y setters. El método toString
    devolverá la cadena “El libro XXXXX con ISBN XXXXX está prestado/disponible” donde se
    mostrará prestado o disponible dependiendo del valor de la propiedad prestado.*/
    
    class Libro{
        constructor(nombre, ISBN, fechaPubli, prestado){
            this.nombre = nombre;
            this.ISBN = ISBN;
            this.fechaPubli = fechaPubli;
            this.prestado = prestado;
        }

        getNombre(){
            return this.nombre;
        }

        getReintegro(){
            return this.reintegro;
        }

        getTransferencia(){
            return this.trasnferencia;
        }
    }
