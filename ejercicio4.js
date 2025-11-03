let nombres = [];
let cantidad;
let conjunto;

cantidad = parseInt(prompt("¿Cuántos nombres vas a ingresar?"));

for (let i = 0; i < cantidad; i++) {
    let nombre = prompt("Ingresa el nombre " + (i + 1) + ":");
    nombres.push(nombre);
}

conjunto = new Set(nombres);

console.log("Set sin repetidos: ", conjunto);