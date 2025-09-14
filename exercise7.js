// Ejercicio 7: Encontrar al participante con el mayor puntaje
function Puntaje(){
    function encontrarMayorPuntaje(tablero) {
        let lista_nombres = Object.getOwnPropertyNames(tablero);
        let lista_puntaje = [];
        for (let nombre of lista_nombres){
            lista_puntaje.push(tablero[nombre])
        }
        lista_puntaje.sort()
        return lista_puntaje[lista_puntaje.length - 1];
    }
    let Tablero = {
        "Percy": 300,
        "Annabeth": 280,
        "Grover": 270,
    };
    const resultado = encontrarMayorPuntaje(Tablero);
    console.log(resultado);
}
