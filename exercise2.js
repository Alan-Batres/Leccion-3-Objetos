// Ejercicio 2: Añadir un nuevo participante con un puntaje inicial
function Particpantes(){
    function agregarParticipante(tablero, nombre, puntos){
        tablero[nombre] = puntos;
        return tablero;
    }
    let Tablero = {
        "Percy": 300,
        "Annabeth": 280,
        "Grover": 270,
    };
    const resultado = agregarParticipante(Tablero,"Clarisse",260);
    console.log(resultado);
}