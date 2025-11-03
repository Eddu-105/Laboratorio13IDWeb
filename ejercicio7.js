function contarPalabras(texto) {
  const mapa = new Map();

  const palabras = texto.toLowerCase().split(" ");
  
  for (const palabra of palabras) {
    if (mapa.has(palabra)) {
      mapa.set(palabra, mapa.get(palabra) + 1);
    } else {
      mapa.set(palabra, 1);
    }
  }
  
  return mapa;
}

console.log(contarPalabras(prompt("Ingresa conjunto de palabras en un texto:")));