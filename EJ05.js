function reordenarPalabras(oracion) {
  return oracion
    .split(' ')
    .map(palabra => palabra.toUpperCase())
    .sort();
}