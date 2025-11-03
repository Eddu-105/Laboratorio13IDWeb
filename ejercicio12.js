let empleados = [], continuar;
do {
  let id = parseInt(prompt("Ingrese ID del empleado:"));
  let nombre = prompt("Ingrese el nombre del empleado:");
  let area = prompt("Ingrese el área del empleado:");
  let salario = Number(prompt("Ingrese el salario del empleado:"));

  empleados.push({ id, nombre, area, salario });

  continuar = prompt("¿Desea agregar otro empleado? (si/no)").toLowerCase();
} while (continuar === "si");

function gestionarEmpleados(empleados) {
  const mapa = new Map();

  for (const emp of empleados) {
    if (!mapa.has(emp.area)) {
      mapa.set(emp.area, { empleados: [], salarios: [] });
    }
    mapa.get(emp.area).empleados.push(emp.nombre);
    mapa.get(emp.area).salarios.push(emp.salario);
  }

  const resultado = {};

  for (const [area, datos] of mapa) {
    const suma = datos.salarios.reduce((num1, num2) => num1 + num2, 0);
    const promedio = suma / datos.salarios.length;

    resultado[area] = {
      empleados: datos.empleados,
      promedio: Number(promedio.toFixed(2))
    };
  }
  return resultado;
}
console.log(gestionarEmpleados(empleados));