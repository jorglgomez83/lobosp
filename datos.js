document.addEventListener("DOMContentLoaded", () => {
    const contenedorNoticias = document.getElementById("contenedor-noticias");
    const contenedorAuspiciantes = document.getElementById("contenedor-auspiciantes");
    const footerSponsors = document.getElementById("footer-sponsors");

    // 1. DIBUJAR NOTICIAS EN TARJETAS
    NOTICIAS.forEach(item => {
        const card = document.createElement("article");
        card.id = item.id;
        // Guardamos el grupo (si no tiene, usa su propio id)
        card.dataset.grupo = item.grupo || item.id;
        card.className = `noticia ${item.destacado ? "destacada" : ""}`;

        // Galería de 1 o 2 imágenes sin recortes
        const claseGaleria = item.imagenes.length > 1 ? "galeria-doble" : "galeria-unica";
        const imagenesHTML = item.imagenes.map(src => `
            <div class="marco-img">
                <img src="${src}" alt="${item.titulo}" loading="lazy" class="img-ampliable">
            </div>
        `).join("");

        // Botón opcional (WhatsApp o enlace externo)
        const botonHTML = item.botonTexto ? `
            <a href="${item.botonLink}" target="_blank" rel="noopener noreferrer" 
               class="btn-accion ${item.esWhatsapp ? "btn-whatsapp" : ""}">
               ${item.botonTexto}
            </a>
        ` : "";

        card.innerHTML = `
            <span class="etiqueta-categoria">${item.categoria}</span>
            <h3>${item.titulo}</h3>
            <div class="${claseGaleria}">${imagenesHTML}</div>
            ${item.texto ? `<p>${item.texto}</p>` : ""}
            ${botonHTML}
        `;

        contenedorNoticias.appendChild(card);
    });

    // 2. DIBUJAR AUSPICIANTES (LATERAL Y FOOTER)
    AUSPICIANTES.forEach(sponsor => {
        // Lateral
        const divAside = document.createElement("div");
        divAside.className = "auspiciante";
        divAside.innerHTML = `<img src="${sponsor.imagen}" alt="${sponsor.nombre}" loading="lazy">`;
        contenedorAuspiciantes.appendChild(divAside);

        // Footer
        const imgFooter = document.createElement("img");
        imgFooter.src = sponsor.imagen;
        imgFooter.alt = sponsor.nombre;
        imgFooter.className = "sponsor-img";
        imgFooter.loading = "lazy";
        footerSponsors.appendChild(imgFooter);
    });

    // 3. MENÚ MÓVIL, FILTRO DE NOTICIAS Y CIERRE DE SUBMENÚS
    const btnMenu = document.getElementById("btn-menu");
    const navPrincipal = document.getElementById("nav-principal");
    const detalles = document.querySelectorAll("nav details");
    const todasLasTarjetas = document.querySelectorAll("#contenedor-noticias .noticia");

    btnMenu.addEventListener("click", () => {
        navPrincipal.classList.toggle("abierto");
    });

    // Cerrar otros submenús al abrir uno
    detalles.forEach(detalle => {
        detalle.addEventListener("toggle", () => {
            if (detalle.open) {
                detalles.forEach(otro => {
                    if (otro !== detalle) otro.removeAttribute("open");
                });
            }
        });
    });

    // Función para filtrar tarjetas según el enlace tocado
    const filtrarNoticias = (destino) => {
        // Si toca Inicio o Noticias, muestra absolutamente todo
        if (destino === "inicio" || destino === "noticias") {
            todasLasTarjetas.forEach(tarjeta => tarjeta.style.display = "");
            return;
        }

        // Busca si existen tarjetas que coincidan con el id o el grupo
        const coincidencias = Array.from(todasLasTarjetas).filter(
            tarjeta => tarjeta.id === destino || tarjeta.dataset.grupo === destino
        );

        // Si encontró coincidencias, oculta el resto y muestra solo esas
        if (coincidencias.length > 0) {
            todasLasTarjetas.forEach(tarjeta => {
                const esVisible = tarjeta.id === destino || tarjeta.dataset.grupo === destino;
                tarjeta.style.display = esVisible ? "" : "none";
            });
        }
    };

    // Aplicar filtro y cerrar menú móvil al tocar cualquier enlace interno del header
    document.querySelectorAll("header a[href^='#']").forEach(enlace => {
        enlace.addEventListener("click", () => {
            const destino = enlace.getAttribute("href").replace("#", "");
            filtrarNoticias(destino);

            navPrincipal.classList.remove("abierto");
            detalles.forEach(d => d.removeAttribute("open"));
        });
    });

    // 4. VISOR DE IMAGEN EN PANTALLA COMPLETA (LIGHTBOX)
    const modal = document.getElementById("visor-modal");
    const imgAmpliada = document.getElementById("imagen-ampliada");
    const btnCerrar = document.getElementById("cerrar-visor");

    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("img-ampliable")) {
            imgAmpliada.src = e.target.src;
            modal.classList.add("activo");
        }
    });

    const cerrarModal = () => modal.classList.remove("activo");
    btnCerrar.addEventListener("click", cerrarModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) cerrarModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") cerrarModal();
    });

    // Cerrar submenús al hacer clic fuera del menú
    document.addEventListener("click", (e) => {
        if (!e.target.closest("nav")) {
            detalles.forEach(d => d.removeAttribute("open"));
        }
    });
});
