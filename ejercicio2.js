let cantidad;
let numeros = [];
let resultado;

cantidad = parseInt(prompt("¿Cuántos números vas a ingresar?"));

for (let i = 0; i < cantidad; i++) {
    let num = parseFloat(prompt("Ingresa el número " + (i + 1) + ":"));
    numeros.push(num);
}

function filtrarYTransformar(arreglo) {
    let suma = 0;
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] >= 0) {             
            suma += arreglo[i] ** 2;        
        }
    }
    return suma;
}

resultado = filtrarYTransformar(numeros);

console.log("Suma de cuadrados de valores no negativos: " + resultado);