function invertirMap(originalMap) {
  const nuevoMap = new Map();
  
  for (const [clave, valor] of originalMap) {
    nuevoMap.set(valor, clave);
  }

  return nuevoMap;
}