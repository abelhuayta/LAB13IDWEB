function contarLetras(texto) {
  const conteo = {};
  
  const letras = texto.toLowerCase().match(/[a-z]/g) || [];

  for (const letra of letras) {
    conteo[letra] = conteo[letra] ? conteo[letra] + 1 : 1;
  }

  return conteo;
}