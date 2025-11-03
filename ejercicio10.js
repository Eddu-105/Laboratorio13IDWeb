function contarLetras(texto) {
  const resultado = {};
  const cadena = texto.toLowerCase().replace(/\s+/g, "");

  for (const letra of cadena) {
    if (resultado[letra]) {
      resultado[letra]++;
    } else {
      resultado[letra] = 1;
    }
  }

  return resultado;
}

console.log(contarLetras(prompt("Ingrese texto:")));