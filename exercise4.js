// Ejercicio 4: Actualizar el puntaje de un participante
function Actualizacion(){
    function actualizarPuntaje(tablero, nombre, nuevosPuntos) {
        tablero[nombre] = nuevosPuntos
        return tablero
    }
    let Tablero = {
        "Percy": 300,
        "Annabeth": 280,
        "Grover": 270,
    };
    const resultado = actualizarPuntaje(Tablero,"Percy",260);
    console.log(resultado);
}
