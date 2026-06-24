const personajes = [
  {
    id: 1,
    nombre: "A-Bomb",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg",
  },
  {
    id: 2,
    nombre: "Abe Sapien",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg",
  },
  {
    id: 3,
    nombre: "Abin Sur",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg",
  },
  {
    id: 4,
    nombre: "Abomination",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg",
  },
  {
    id: 5,
    nombre: "Abraxas",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg",
  },
];

// Referencias a los elementos del DOM
const contenedorCards = document.getElementById("contenedor-cards");
const inputFiltro = document.getElementById("input-filtro");
const btnFiltro = document.getElementById("btn-filtro");

/**
 * Función encargada de renderizar las cards en el DOM
 * @param {Array} lista - Arreglo de personajes a mostrar
 */
function renderizarCards(lista) {
  contenedorCards.innerHTML = "";

  lista.forEach((personaje) => {
    const { id, nombre, imagen } = personaje;

    const cardHTML = `
            <div class="col">
                <div class="card h-100 shadow-sm">
                    <img src="${imagen}" class="card-img-top" alt="${nombre}">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <h5 class="card-title">${nombre}</h5>
                        <button class="btn btn-btn-dark btn-sm w-100 mt-2 btn-eliminar" data-id="${id}">
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `;

    contenedorCards.innerHTML += cardHTML;
  });
}

btnFiltro.addEventListener("click", () => {
  const textoBusqueda = inputFiltro.value.toLowerCase().trim();

  const personajesFiltrados = personajes.filter((personaje) =>
    personaje.nombre.toLowerCase().includes(textoBusqueda),
  );

  renderizarCards(personajesFiltrados);
});

renderizarCards(personajes);

// Referencia al formulario del DOM
const formularioPersonaje = document.getElementById("formulario-personaje");

// FUNCIONALIDAD 2: Formulario para agregar personaje
formularioPersonaje.addEventListener("submit", (evento) => {
  // Evitamos que la página se recargue (comportamiento por defecto del submit)
  evento.preventDefault();

  // Capturamos los valores ingresados por el usuario
  const inputNombre = document.getElementById("nombre").value.trim();
  const inputImagen = document.getElementById("imagen").value.trim();

  // Creamos el nuevo objeto personaje con un ID único basado en el tiempo actual
  const nuevoPersonaje = {
    id: Date.now(),
    nombre: inputNombre,
    imagen: inputImagen,
  };

  // Lo agregamos a nuestro arreglo original (fuente de verdad)
  personajes.push(nuevoPersonaje);

  // Volvemos a renderizar la lista completa actualizada
  renderizarCards(personajes);

  // Limpiamos los campos del formulario para una nueva entrada
  formularioPersonaje.reset();
});
// FUNCIONALIDAD 3: Eliminar personaje utilizando delegación de eventos
contenedorCards.addEventListener("click", (evento) => {
  // Comprobamos si el elemento clickeado es el botón eliminar
  if (evento.target.classList.contains("btn-eliminar")) {
    // Obtenemos el ID guardado en el atributo data-id (lo convertimos a número)
    const idAEliminar = Number(evento.target.dataset.id);

    // Buscamos el índice del personaje dentro de nuestro arreglo fuente de verdad
    const indice = personajes.findIndex(
      (personaje) => personaje.id === idAEliminar,
    );

    // Si lo encuentra, lo removemos del arreglo original
    if (indice !== -1) {
      personajes.splice(indice, 1);
    }

    // Volvemos a renderizar la lista actualizada en el DOM
    renderizarCards(personajes);
  }
});
