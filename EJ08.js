const productos = new Map([
  ["Leche", 2.50],
  ["Pan", 1.80],
  ["Huevos (docena)", 4.00],
  ["Queso", 7.20]
]);

const listaCompras = new Map([
  ["Leche", 2],
  ["Pan", 1],
  ["Huevos (docena)", 1]
]);

let precioTotal = 0;
for (const [producto, cantidad] of listaCompras) {
  if (productos.has(producto)) {
    const precioUnitario = productos.get(producto);
    precioTotal += precioUnitario * cantidad;
  }
}