const mapa = new Map();
let seguir;

do {
  const clave = prompt("Ingrese la clave:");
  const valor = prompt("Ingrese el valor:");

  mapa.set(clave, valor);

  seguir = prompt("¿Desea agregar otro? (si/no)").toLowerCase();
} while (seguir === "si");

function invertirMap(original) {
  const invertido = new Map();

  for (const [clave, valor] of original) {
    invertido.set(valor, clave);
  }

  return invertido;
}

const mapaInvertido = invertirMap(mapa);

console.log("Map invertido:");
console.log(mapaInvertido);