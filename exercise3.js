// Ejercicio 3: Remover a un participante del tablero
function Remover(){
    function removerParticipante(tablero, nombre) {
        delete tablero[nombre];
        return tablero;
    }
    let Tablero = {
        "Percy": 300,
        "Annabeth": 280,
        "Grover": 270,
        "Clarisse": 260, 
    };
    const resultado = removerParticipante(Tablero,"Clarisse");
    console.log(resultado);
}
