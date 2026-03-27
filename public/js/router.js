import { getCines, getCine, getPeliculas, getPelicula } from './cinestar.js'

const handleLocation = async () => {
    let hash = window.location.hash || '#/';
    const contenidoInterno = document.getElementById('contenido-interno');
    
    if (hash === '#/' || hash === '#/inicio') {
        contenidoInterno.innerHTML = '';
        return;
    }
    
    contenidoInterno.innerHTML = 'Cargando...';

    if (hash === '#/cines') {
        await getCines();
    } else if (hash.startsWith('#/cines/')) {
        const id = hash.split('/')[2];
        await getCine(id);
    } else if (hash === '#/cartelera') {
        await getPeliculas(1);
    } else if (hash === '#/proximos-estrenos') {
        await getPeliculas(2);
    } else if (hash.startsWith('#/pelicula/')) {
        const id = hash.split('/')[2];
        await getPelicula(id);
    } else {
        let path = hash.split('/')[1];
        path = path.replace(/-/g, ' ');
        path = path.charAt(0).toUpperCase() + path.slice(1);
        contenidoInterno.innerHTML = `<h2> ${path} - Página en proceso...</h2>`;
    }
}

window.addEventListener('hashchange', handleLocation);
document.addEventListener('DOMContentLoaded', handleLocation);