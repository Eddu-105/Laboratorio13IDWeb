let cantidad = parseInt(prompt("¿Cuántos números vas a ingresar?"));
let numeros = [];

for (let i = 0; i < cantidad; i++) {
    let num = parseFloat(prompt("Ingresa el número " + (i + 1) + ":"));
    numeros.push(num);
}

function doblarNumeros(arreglo) {
    let nuevoArreglo = [];
    for (let i = 0; i < arreglo.length; i++) {
        nuevoArreglo.push(arreglo[i] * 2);
    }
    return nuevoArreglo;
}

let resultado = doblarNumeros(numeros);

console.log("Números doblados: " + resultado);