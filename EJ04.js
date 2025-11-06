function filtrarYTransformar(arr) {
  return arr
    .filter(num => num > 0) 
    .map(num => num * num) 
    .reduce((suma, cuadrado) => suma + cuadrado, 0);
}