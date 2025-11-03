let cantidad;
let numeros = [];
let resultado;

cantidad = parseInt(prompt("¿Cuántos números vas a ingresar?"));

for (let i = 0; i < cantidad; i++) {
    let num = prompt("Ingresa el número " + (i + 1) + ":");
    numeros.push(num);
}

function tieneDuplicados(arr) {
    let conjunto = new Set(arr);  
    return conjunto.size !== arr.length; 
}

resultado = tieneDuplicados(numeros);

console.log("¿Tiene duplicados?: ", resultado);