let auto = {
    marca: "",
    modelo: "",
    año: 0,

    detalles() {
        console.log("Marca:", this.marca);
        console.log("Modelo:", this.modelo);
        console.log("Año:", this.año);
    }
}

auto.marca=prompt("Ingrese la marca del auto: ");
auto.modelo=prompt("Ingrese el modelo del auto: ");
auto.año=parseInt(prompt("Ingrese el año del auto:"));

auto.detalles();