const NOTICIAS = [
    {
        id: "autoridades",
        categoria: "El Club",
        titulo: "Nueva Comisión Directiva en Sociedad de Tiro y Gimnasia",
        imagenes: ["img/comisionnueva.jpg"],
        texto: `Una nueva etapa comienza para el Lobo Sampedreño, con el compromiso de seguir fortaleciendo la institución.<br><br>
                <strong>Presidente:</strong> Fabián Miguelez<br>
                <strong>Vicepresidente:</strong> Sergio Juarez<br>
                <strong>Secretaria:</strong> Adriana Barba<br>
                <strong>Pro Secretaria:</strong> Carolina Cruz<br>
                <strong>Tesorera:</strong> Beatriz Correa<br>
                <strong>Pro Tesorera:</strong> Virginia Romero<br>
                <strong>Vocal 1ra:</strong> Carolina Moisés`,
        destacado: true
    },
    {
        id: "historia",
        categoria: "El Club",
        titulo: "112 Años de Historia y Pasión",
        imagenes: ["img/historia.jpg", "img/112A.jpg"],
        texto: `Celebramos 112 años de historia, pasión y pertenencia como una de las entidades más importantes y representativas de la ciudad sampedreña.<br><br>
                El club fue fundado el 14 de junio de 1914 en el antiguo Teatro Mitre de San Pedro. Actualmente cuenta con múltiples disciplinas deportivas y recreativas para todas las edades.<br><br>
                ¡Felices 112 años! 💙🐺`,
        destacado: true
    },
    {
        id: "campodejuego",
        categoria: "El Club",
        titulo: "El Campo de Juego",
        imagenes: ["img/cancha11.jpg"],
        texto: `"El Fortín del Barrio Belgrano: donde la pasión, la historia y la emoción se viven desde 1914."`
    },
    {
        id: "fprimera",
        categoria: "Fútbol",
        titulo: "Cuerpo Técnico y Primera División | Torneo Apertura",
        imagenes: ["img/cuerpotecnico_apertura.jfif", "img/primeradiv.jfif"],
        texto: `Estará al frente del equipo en este nuevo Torneo Apertura de la Liga del Ramal.<br><br>
                <strong>DT:</strong> Manolo "Pato" Solís | <strong>Ayudante de Campo:</strong> Sebastián Enciso | <strong>Preparador Físico:</strong> Esteban Noseda | <strong>Entrenador de arquero:</strong> Federico Romero`
    },
    {
        id: "cuartadiv",
        categoria: "Fútbol",
        titulo: "4ta División | ¡RESERVA!",
        imagenes: ["img/4ta2026.jfif"],
        texto: "Plantel de Cuarta División representando nuestros colores."
    },
    {
        id: "finfantil",
        categoria: "Fútbol",
        titulo: "Fútbol Infantil - Nuestro Semillero",
        imagenes: ["img/finfantil_pret.jfif"],
        texto: "El fútbol Infantil del Lobo arranca el año 2027 con todo con una nueva pretemporada. Invitamos a todos los chicos a sumarse y disfrutar de entrenamientos, aprendizaje y mucho fútbol."
    },
    {
        id: "Ffemenino",
        categoria: "Fútbol",
        titulo: "Primera Femenina | Lobitas",
        imagenes: ["img/primfemenina.jfif"],
        texto: "Una gran campaña de las chicas que dejó a la provincia de Jujuy bien representada. Gracias por dejarlo todo al equipo, cuerpo técnico y dirigencia."
    },
    {
        id: "copajujuy",
        categoria: "Fútbol",
        titulo: "Copa Jujuy Energía Viva",
        imagenes: ["img/copajujuyfem.jpg"],
        texto: "Copa Jujuy Energía Viva de fútbol femenino. El encuentro se desarrolló en estadio “La Tablada” y fue controlado por Alexis Balderrama."
    },
    {
        id: "patin",
        categoria: "Patín",
        titulo: "Selene Miy Campeona Sudamericana",
        imagenes: ["img/sele.jpg", "img/patinartistico.jfif"],
        texto: "Selene Miy se consagró campeona Sudamericana de Patinaje Artístico durante los Juegos Sudamericanos Brasil 2026.",
        botonTexto: "Leer nota completa →",
        botonLink: "https://todojujuy.com"
    },
    {
        id: "boxeo",
        categoria: "Disciplinas",
        titulo: "Noche de Boxeo y Homenaje en El Fortín",
        imagenes: ["img/boxeo.jfif", "img/irigoitia.jpg"],
        texto: `El histórico cuadrilátero volvió a vibrar con 8 grandes peleas por la @copajujuyenergiaviva.<br><br>
                <strong>Merecido homenaje al gran Alfonso Irigoitia</strong> por su trayectoria y compromiso formando generaciones de boxeadores sampedreños.`
    },
    {
        id: "gartistica",
        categoria: "Disciplinas",
        titulo: "Gimnasia Artística",
        imagenes: ["img/sintetica2.jpg"],
        texto: "Días y horarios a consultar.",
        botonTexto: "Consultar por WhatsApp",
        botonLink: "https://wa.me",
        esWhatsapp: true
    },
    {
        id: "newcom",
        categoria: "Disciplinas",
        titulo: "New Com - En Desarrollo",
        imagenes: ["img/presidenteb.jpg"],
        texto: "Días y horarios a consultar."
    },
    {
        id: "gimnasio",
        categoria: "Servicios",
        titulo: "Gimnasio - En Desarrollo",
        imagenes: ["img/presidenteb.jpg"],
        texto: "Consultar días y horarios."
    },
    {
        id: "reuinformacion",
        categoria: "El Fortín",
        titulo: "Torneo Interprovincial y Recuperación de Cancha Infantil",
        imagenes: ["img/torneofinfantil.jpeg", "img/reparacion.jpeg"],
        texto: `🏆 Ya se aproxima la 2da edición del Torneo Interprovincial de Fútbol Infantil.<br><br>
                Además, avanzamos con la nivelación de la cancha infantil gracias al acompañamiento de la Municipalidad de San Pedro. El próximo paso será el riego por aspersión. 💪🏼🐺`
    },
    {
        id: "hinchada",
        categoria: "El Fortín",
        titulo: "¡La Hinchada más Linda!",
        imagenes: ["img/hinchada2.jpg", "img/lobosp.jpeg"],
        texto: "El aliento incondicional de nuestra gente en cada partido."
    },
    {
        id: "jsolidaria",
        categoria: "El Fortín",
        titulo: "Jornadas Solidarias y Fogón Día del Maestro",
        imagenes: ["img/FOGON.jpeg", "img/donacionhosp.jpg"],
        texto: `Una noche especial de encuentro en el Fogón del Día del Maestro y <strong>objetivo cumplido con las donaciones al hospital</strong> impulsadas por la Subcomisión de Básquet y el Área de Contención Social.`
    },
    {
        id: "sintetica",
        categoria: "Servicios",
        titulo: "Cancha Sintética - La Sintética del Lobo",
        imagenes: ["img/sintetica.jpg", "img/sinteticalobo.jpeg"],
        texto: "En La Sintética del Lobo tenés el lugar ideal para jugar con amigos, organizar tu torneo o disfrutar del fútbol como se debe.",
        botonTexto: "Reservá tu turno aquí",
        botonLink: "https://wa.me",
        esWhatsapp: true
    },
    {
        id: "voley",
        categoria: "Disciplinas",
        titulo: "Vóley Femenino (Las Lobitas)",
        imagenes: ["img/voley.jpeg"],
        texto: "Compiten en el torneo municipal de San Pedro.<br><strong>Días y horarios:</strong> Lunes y miércoles de 16:00 a 19:30 hs."
    },
    {
        id: "localalquiler",
        categoria: "Servicios",
        titulo: "Locales Comerciales en Alquiler",
        imagenes: ["img/localalquiler.jpg"],
        texto: "Espacios disponibles en nuestras instalaciones.",
        botonTexto: "Consultar disponibilidad",
        botonLink: "https://wa.me",
        esWhatsapp: true
    },
    {
        id: "pileta",
        categoria: "Servicios",
        titulo: "La Pileta del Lobo - A Pleno",
        imagenes: ["img/pileta2.jpg", "img/piletabaner.jpg"],
        texto: "Asadores, quinchos, buffet y cambiadores, todo listo ✅<br><strong>Entrada:</strong> $5000",
        botonTexto: "Más información",
        botonLink: "https://wa.me",
        esWhatsapp: true
    },
    {
        id: "tienda",
        categoria: "Tienda Oficial",
        titulo: "Tienda del Lobo",
        imagenes: ["img/camiseta.jpg"],
        texto: "Conseguí la indumentaria oficial del Club Sociedad Tiro y Gimnasia.",
        botonTexto: "Comprar camiseta",
        botonLink: "https://wa.me",
        esWhatsapp: true
    }
];

const AUSPICIANTES = [
    { nombre: "La Cantina", imagen: "img/lacantina.jpg" },
    { nombre: "El Kioskito", imagen: "img/kioskito.jpeg" },
    { nombre: "El Obrero", imagen: "img/elobrero.jpg" },
    { nombre: "Unithed", imagen: "img/unithed.jpg" },
    { nombre: "Vía Cargo Jujuy", imagen: "img/viacargojujuy.jpg" }
];
