// Ejercicio 5: Multiplicar los puntos de un participante
function multiplicarvalor(){
    function multiplicarPuntaje(tablero, nombre, factor) {
        let valor = tablero[nombre];
        tablero[nombre] = valor * factor;
        return tablero;
    }
    let Tablero = {
            "Percy": 300,
            "Annabeth": 280,
            "Grover": 270,
    };
    const resultado =  multiplicarPuntaje(Tablero,"Percy",1.5);
    console.log(resultado);
}
