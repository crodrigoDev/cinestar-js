import { cines, cine, peliculas, pelicula } from './firebase.js'

export async function getCines() {
    const contenidoInterno = document.getElementById('contenido-interno')
    let html = `<br/><h1>Nuestros Cines</h1><br/>`
    const querySnapshot = await cines()

    querySnapshot.forEach(doc => {
        const cine = doc.data()
        html += `
            <div class="contenido-cine">
	        	    <img src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/cine/${cine.id}.1.jpg" width="227" height="170"/>
            	   	<div class="datos-cine">
       				   	<h4>${cine.RazonSocial}</h4><br/>
                		<span>${cine.Direccion} - ${cine.Distrito}<br/><br/>Teléfono: ${cine.Telefonos}</span>
                	</div>
                	<br/>
                	<a href="#/cines/${cine.id}">
                		<img src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/varios/ico-info2.png" width="150" height="40"/>
                	</a>
				</div> `
    });
    contenidoInterno.innerHTML = html;
}

export async function getCine(id) {
    const contenidoInterno = document.getElementById('contenido-interno');
    let html = '';
    let bolFila = true;

    const querySnapshot = await cine(id);
    const datosCine = querySnapshot.docs[0].data();

    let htmlTarifas = '';
    if (datosCine.tarifas) {
        datosCine.tarifas.forEach((tarifa, index) => {
            let cssFila = bolFila ? 'fila' : 'fila impar';
            htmlTarifas += `
                <div class="${cssFila}">
                    <div class="celda-titulo">${tarifa.DiasSemana}</div>
                    <div class="celda">${tarifa.Precio}</div>
                </div>`;
            bolFila = !bolFila;
        });
    }

    let htmlPeliculas = '';
    if (datosCine.peliculas) {
        bolFila = false;
        datosCine.peliculas.forEach((pelicula, index) => {
            let cssFila = bolFila ? 'fila impar' : 'fila';
            htmlPeliculas += `
                <div class="${cssFila}">
                    <div class="celda-titulo">${pelicula.Titulo}</div>
                    <div class="celda">${pelicula.Horarios}</div>
                </div>`;
            bolFila = !bolFila
        });
    }

    html += `
        <h2>${datosCine.RazonSocial}</h2>
        <div class="cine-info">
            <div class="cine-info datos">
                <p>${datosCine.Direccion} - ${datosCine.Distrito}</p>
                <p>Teléfono: ${datosCine.Telefonos}</p>
                <br/>
                
                <div class="tabla">
                    ${htmlTarifas}
                </div>
                
                <div class="aviso">
                    <p>A partir del 1ro de julio de 2016, Cinestar Multicines realizará el cobro de la comisión de S/. 1.00 adicional al tarifario vigente, a los usuarios que compren sus entradas por el aplicativo de Cine Papaya...</p>
                </div>
            </div>
            
            <img src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/cine/${datosCine.id}.1.jpg" alt="Interior del cine" width="227" height="170"/>
            <br/><br/><h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>
            
            <div class="cine-info peliculas">
                <div class="tabla">
                    <div class="fila">
                        <div class="celda-cabecera">Películas</div>
                        <div class="celda-cabecera">Horarios</div>
                    </div>
                    
                    ${htmlPeliculas}
                    
                </div>
            </div>
        </div>
        <div>
            <img style="float:left;" src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/cine/${datosCine.id}.2.jpg" alt="Promoción del cine"/>
            <span class="tx_gris">Precios de los juegos: desde S/1.00 en todos los Cine Star.<br/>
                Horario de atención de juegos es de 12:00 m hasta las 10:30 pm. 
                <br/><br/>
                Visitános y diviértete con nosotros. 
                <br/><br/>
                <b>CINESTAR</b>, siempre pensando en tí. 
            </span>     
        </div> `;

    contenidoInterno.innerHTML = html;
}

export async function getPeliculas(id) {
    let title = id == 1 ? 'Cartelera' : 'Próximos Estrenos'
    let html = `<br/><h1>${title}</h1><br/>`;
    const contenidoInterno = document.getElementById('contenido-interno');

    const querySnapshot = await peliculas(id);
    querySnapshot.forEach(doc => {
        const pelicula = doc.data()
        html += `
            <div class="contenido-pelicula">
                <div class="datos-pelicula">
                    <h2>${pelicula.Titulo}</h2><br/>
                    <p>${pelicula.Sinopsis}</p>
                    <br/>
                    <div class="boton-pelicula"> 
                        <a href="#/pelicula/${pelicula.id}">
                            <img src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                        </a>
                    </div>
                    <div class="boton-pelicula"> 
                        <a href="https://www.youtube.com/v/${pelicula.Link}" target=_blank  onclick="return hs.htmlExpand(this, { objectType: 'iframe' } )" >
                            <img src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
                        </a>
                    </div> 
                </div>
                <img src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/pelicula/${pelicula.id}.jpg" width="160" height="226"/><br/><br/>
            </div>
        `
    });
    contenidoInterno.innerHTML = html;
}

export async function getPelicula(id) {
    let html = '';
    const contenidoInterno = document.getElementById('contenido-interno');
    const querySnapshot = await pelicula(id);
    const datosPelicula = querySnapshot.docs[0].data();

    html += `
        <br/><h1>Cartelera</h1><br/>
            <div class="contenido-pelicula">
                <div class="datos-pelicula">
                    <h2>${datosPelicula.Titulo}</h2>
                    <p>${datosPelicula.Sinopsis}</p>
                    <br/>
                    <div class="tabla">
                        <div class="fila">
                            <div class="celda-titulo">Título Original :</div>
                            <div class="celda">${datosPelicula.Titulo}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Estreno :</div>
                            <div class="celda">${datosPelicula.FechaEstreno}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Género :</div>
                            <div class="celda">${datosPelicula.Geneross}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Director :</div>
                            <div class="celda">${datosPelicula.Director}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Reparto :</div>
                            <div class="celda">${datosPelicula.Reparto}</div>
                        </div>
                    </div>
                </div>
                <img src="https://eutbzzwxyuttavlmhxiw.supabase.co/storage/v1/object/public/imgCinestar/img/pelicula/${datosPelicula.id}.jpg" width="160" height="226"><br/><br/>
            </div>
            <div class="pelicula-video">
                <embed src="https://www.youtube.com/v/${datosPelicula.Link}" type="application/x-shockwave-flash" allowscriptaccess="always" allowfullscreen="true" width="580" height="400">
            </div>
    `
    contenidoInterno.innerHTML = html;
}

window.getCines = getCines;
window.getCine = getCine;
window.getPeliculas = getPeliculas;
window.getPelicula = getPelicula;