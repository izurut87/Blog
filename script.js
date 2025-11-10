// punto de entrada al DOM (Document Object Model) con addEventListener,
// método que dispara el evento DOMContentLoaded cuando carga el HTML
document.addEventListener('DOMContentLoaded', () => {
  
  // guardado en la variable constante posts de todas las entradas del documento
  // a través del método querySelectorAll
  const posts = document.querySelectorAll('article.post');

  posts.forEach(post => {

    // creación de los botones Mostrar y Ocultar
    const btnMostrar = document.createElement('button');
    const btnOcultar = document.createElement('button');

    // asignación de texto a los botones
    btnMostrar.textContent = 'Mostrar';
    btnOcultar.textContent = 'Ocultar';

    // bucle forEach para añadir los estilos pointer (cambio del cursor
    // al pasar por encima) y o.3rem (pequeño margen alrededor del botón)
    [btnMostrar, btnOcultar].forEach(btn => {
      btn.style.cursor = 'pointer';
      btn.style.margin = '0.3rem';
    });

    // Inserción de ambos botones después de las etiquetas <h2>
    const h2 = post.querySelector('h2');
    h2.insertAdjacentElement('afterend', btnMostrar);
    btnMostrar.insertAdjacentElement('afterend', btnOcultar);

    // guardado de los elemtos a mostrar y ocultar en la variable constante elementos
    // primero selecciona todos los hijos de las entradas y les aplica el método filter
    const elementos = Array.from(post.children).filter(elm => { // conversión de post.children (una HTML collection) en un array
      const tag = elm.tagName.toLowerCase(); // guardado en tag de la etiqueta en minúsculas
      const esTitulo = tag === 'h2'; // esTitulo es verdad si <h2> es el título
      const esFecha = tag === 'p' && !!elm.querySelector('em'); // esFecha es verdad si <p> es una fecha
      const esBoton = tag === 'button'; // esBoton es verdad si botton lo es
      return !esTitulo && !esFecha && !esBoton; // devuelve todos los elemento que no sean título, fecha o botón para que se guarden en elm
    });

    // plegado (ocultado) por defecto de const elementos
    elementos.forEach(el => el.style.display = 'none');

    // función para mostrar los contenido en const elementos
    btnMostrar.addEventListener('click', () => {
      elementos.forEach(el => el.style.display = '');
    });

    // función para ocultar lo contenido en const elementos
    btnOcultar.addEventListener('click', () => {
      elementos.forEach(el => el.style.display = 'none');
    });
  });
});