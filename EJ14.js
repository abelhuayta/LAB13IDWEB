function gestionarEmpleados(empleados) {
  const empleadosPorArea = new Map();

  for (const empleado of empleados) {
    const { nombre, area } = empleado;
    
    if (empleadosPorArea.has(area)) {
      empleadosPorArea.get(area).push(nombre);
    } else {
      empleadosPorArea.set(area, [nombre]);
    }
  }

  return empleadosPorArea;
}
const listaEmpleados = [
  { id: 1, nombre: "Juan", area: "Ventas", salario: 50000 },
  { id: 2, nombre: "Elena", area: "TI", salario: 65000 },
  { id: 3, nombre: "Carlos", area: "Ventas", salario: 48000 },
  { id: 4, nombre: "Sofia", area: "RRHH", salario: 55000 },];