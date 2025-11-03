let productos = new Map();
let cantidadProductos, cantidadCompras;
let listaCompras = [];
let total;

cantidadProductos = parseInt(prompt("¿Cuántos productos vas a registrar en el Map?"));

for (let i = 0; i < cantidadProductos; i++) {
    let nombre = prompt("Nombre del producto " + (i + 1) + ":");
    let precio = parseFloat(prompt("Precio de " + nombre + ":"));
    productos.set(nombre, precio);
}

cantidadCompras = parseInt(prompt("¿Cuántos productos vas a comprar?"));

for (let i = 0; i < cantidadCompras; i++) {
    let nombreCompra = prompt("Ingresa el producto a comprar:");
    listaCompras.push(nombreCompra);
}

function calcularTotal(mapProductos, compras) {
    let suma = 0;
    for (let i = 0; i < compras.length; i++) {
        if (mapProductos.has(compras[i])) {
            suma += mapProductos.get(compras[i]);
        } else {
            console.log("Producto no encontrado: " + compras[i]);
        }
    }
    return suma;
}

total = calcularTotal(productos, listaCompras);

console.log("Productos registrados (Map): ", productos);
console.log("Lista de compras: ", listaCompras);
console.log("Total a pagar: S/ " + total);