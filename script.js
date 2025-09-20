// ==================== VARIABLES ====================
const carritoBody   = document.querySelector('#lista-carrito tbody');
const vaciarBtn     = document.querySelector('#vaciar-carrito');
const tourBotones   = document.querySelectorAll('.card button');

let articulosCarrito = [];

// ==================== EVENTOS ====================

// Añadir tours al carrito
tourBotones.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const card = btn.parentElement;
        const infoTour = {
            imagen: card.querySelector('img').src,
            nombre: `Tour #${index + 1}`,
            precio: 100, // precio de ejemplo
            id: index + 1
        };
        agregarAlCarrito(infoTour);
    });
});

// Vaciar carrito
vaciarBtn.addEventListener('click', e => {
    e.preventDefault();
    articulosCarrito = [];
    limpiarHTML();
});

// Eliminar tour individual (delegación de eventos)
carritoBody.parentElement.addEventListener('click', e => {
    if (e.target.classList.contains('borrar-tour')) {
        const id = e.target.getAttribute('data-id');
        articulosCarrito = articulosCarrito.filter(tour => tour.id != id);
        carritoHTML();
    }
});

// ==================== FUNCIONES ====================

function agregarAlCarrito(tour) {
    const existe = articulosCarrito.some(item => item.id === tour.id);
    if (!existe) {
        articulosCarrito.push(tour);
    }
    carritoHTML();
}

function carritoHTML() {
    limpiarHTML();

    articulosCarrito.forEach(tour => {
        const { imagen, nombre, precio, id } = tour;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${imagen}" width="40" height="40"></td>
            <td>${nombre}</td>
            <td>$${precio}</td>
            <td><a href="#" class="borrar-tour" data-id="${id}">X</a></td>
        `;
        carritoBody.appendChild(row);
    });
}

function limpiarHTML() {
    while (carritoBody.firstChild) {
        carritoBody.removeChild(carritoBody.firstChild);
    }
}
