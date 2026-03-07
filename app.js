'use strict';

// Declaración de utilidades y referencias
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const estadoUI = $('#estadoUI');
const setEstado = (msg) => { estadoUI.textContent = msg; };
setEstado('Listo');

const btnCambiar = $('#btnCambiarMensaje');
const titulo  = $('#tituloPrincipal');
const subtitulo  = $('#subtitulo');

// Manejador de el Evento click del boton
btnCambiar.addEventListener('click', () => {
    const alt = titulo.dataset.alt === '1';

    titulo.textContent = alt
    ? 'haz sido troleado por JavaScript'
    : 'Bienvenido a la aplicacion del ejemplo';

    subtitulo.textContent = alt
    ?'sorpresa este es un mensaje alternativo'
    :'esta es ua aplicacion sencilla para mostrar la manipulacion del DOM';

    titulo.dataset.alt = alt ? '0' : '1';
    setEstado('Textos actulizados');
});

// Manejador del evento mouseover de los articulos
const listaArticulos =$('#listaArticulos');

    listaArticulos.addEventListener('mouseover', (e) => { 
        const card = e.target.closest('.card');
        if (!card) return;
        card.classList.add('is-highligth');
    });

// Manejador del evento mouseover de los articulos

    listaArticulos.addEventListener('mouseout', (e)=> {
        const card = e.target.closest('.card');
        if (!card) return;
        card.classList.remove('is-highligth');
    });
 