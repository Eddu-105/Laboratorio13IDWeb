let oracion;
let resultado;

oracion = prompt("Ingresa una oración con palabras separadas por espacios:");

function reordenarPalabras(oracion) {
    let arregloPalabras = oracion.split(" ");
    
    for (let i = 0; i < arregloPalabras.length; i++) {
        arregloPalabras[i] = arregloPalabras[i].toUpperCase();
    }

    arregloPalabras.sort();
    return arregloPalabras;
}

resultado = reordenarPalabras(oracion);
console.log("Resultado: ", resultado);