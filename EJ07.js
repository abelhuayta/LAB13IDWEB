function tieneDuplicados(arr) {
  const setUnico = new Set(arr);
  return setUnico.size < arr.length;
}