function combinarCatalogos(tiendaA, tiendaB) {
  const catalogoCombinado = {};

  const procesarTienda = (tienda) => {
    for (const producto in tienda) {
      const precio = tienda[producto];
      
      if (!catalogoCombinado[producto] || precio < parseFloat(catalogoCombinado[producto])) {
        catalogoCombinado[producto] = precio.toFixed(2); 
      }
    }
  };

  procesarTienda(tiendaA);
  procesarTienda(tiendaB);
  
  return catalogoCombinado;
}

const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };