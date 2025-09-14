// Ejercicio 8: Calcular el puntaje total de todos los participantes
function Total(){
    function calcularPuntajeTotal(tablero) {
        let lista_nombres = Object.getOwnPropertyNames(tablero);
        let lista_puntaje = [];
        for (let nombre of lista_nombres){
            lista_puntaje.push(tablero[nombre])
        }
        let suma = lista_puntaje.reduce(function(a,b){
            return a + b;
        });
        return suma;
    }
    let Tablero = {
        "Percy": 300,
        "Annabeth": 280,
        "Grover": 270,
    };
    const resultado = calcularPuntajeTotal(Tablero);
    console.log(resultado);
}

