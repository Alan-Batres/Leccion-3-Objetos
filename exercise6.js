// Ejercicio 6: Obtener una lista de participantes
function listanombres(){
    function obtenerParticipantes(tablero) {
        let lista_nombres = Object.getOwnPropertyNames(tablero);
        return lista_nombres;
    }
    let Tablero = {
        "Percy": 300,
        "Annabeth": 280,
        "Grover": 270,
    };
    const resultado = obtenerParticipantes(Tablero);
    console.log(resultado);
}
