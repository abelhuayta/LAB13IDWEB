function contarPalabras(texto) {
  const conteo = new Map();
  
  const palabras = texto.toLowerCase().match(/\b\w+\b/g) || []; 

  for (const palabra of palabras) {
    if (conteo.has(palabra)) {
      conteo.set(palabra, conteo.get(palabra) + 1);
    } else {
      conteo.set(palabra, 1);
    }
  }

  return conteo;
}