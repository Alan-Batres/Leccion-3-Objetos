// Ejercicio 1: Crear el tablero de puntuación inicial
function Retornotablero(){
    function crearTablero() {
        let Tablero = {
        "Percy": 300,
        "Annabeth": 280,
        "Grover": 270,
        };
        return Tablero;
    }
    const retorno = crearTablero();
    console.log(retorno);
}

