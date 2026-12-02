// URL del MS de eventos: se define en .env (VITE_API_EVENTOS). Si falta, usa el MS local en el puerto 8080.
const API_URL = `${import.meta.env.VITE_API_EVENTOS ?? 'http://localhost:8080'}/api/eventos`

export const eventos = [
  {
    imagen: '/img/RockLegends.png',
    id: 'evento-1',
    titulo: 'Rock Legends Festival',
    tipo: 'Concierto de Rock',
    fecha: '25 Octubre de 2026',
    hora: '20:00',
    lugar: 'Estadio Nacional',
    direccion: 'Av. Grecia 2001, Ñuñoa, Santiago',
    precio: 50000,
    categoria: 'Música / Rock',
    duracion: '3 horas',
    edadMinima: '18+',
    estado: 'Disponible',
    organizador: 'Rock Nation Chile',
    descripcion: 'Disfruta de una noche inolvidable con las mejores bandas de rock del mundo.',
    secciones: [
      { id: 'seccion-1', nombre: 'Cancha General', precioSeccion: 50000, capacidad: 55000 },
    ],
  },
  {
    id: 'evento-2',
    titulo: 'Obra de Teatro: El Gran Drama',
    imagen: '/img/teatro.svg',
    tipo: 'Teatro / Drama',
    fecha: '02 Noviembre de 2026',
    hora: '19:30',
    lugar: 'Teatro Municipal',
    direccion: 'Agustinas 794, Santiago Centro',
    precio: 15000,
    categoria: 'Artes Escénicas',
    duracion: '1.5 horas',
    edadMinima: '12+',
    estado: 'Disponible',
    organizador: 'Compañía Teatral Santiago',
    descripcion: 'Una conmovedora puesta en escena que explora las emociones humanas.',
    secciones: [
      { id: 'seccion-201', nombre: 'Galería Alta', precioSeccion: 15000, capacidad: 300 },
    ],
  },
  {
    id: 'evento-3',
    titulo: 'Noche Electrónica: Neon Pulse',
    imagen: '/img/neon-pulse.svg',
    tipo: 'Música Electrónica',
    fecha: '14 Noviembre de 2026',
    hora: '22:00',
    lugar: 'Movistar Arena',
    direccion: 'Av. Beauchef 1204, Santiago',
    precio: 35000,
    categoria: 'Música / Electrónica',
    duracion: '6 horas',
    edadMinima: '18+',
    estado: 'Disponible',
    organizador: 'Pulse Producciones',
    descripcion:
      'Una noche de DJs internacionales, luces láser y pantallas gigantes. Prepárate para bailar hasta el amanecer.',
    secciones: [
      { id: 'seccion-301', nombre: 'Cancha', precioSeccion: 35000, capacidad: 8000 },
      { id: 'seccion-302', nombre: 'Platea Alta', precioSeccion: 55000, capacidad: 3000 },
      { id: 'seccion-303', nombre: 'VIP', precioSeccion: 90000, capacidad: 500 },
    ],
  },
  {
    id: 'evento-4',
    titulo: 'Stand Up: Noche de Risas',
    imagen: '/img/standup.svg',
    tipo: 'Comedia / Stand Up',
    fecha: '20 Noviembre de 2026',
    hora: '21:00',
    lugar: 'Teatro Caupolicán',
    direccion: 'San Diego 850, Santiago Centro',
    precio: 20000,
    categoria: 'Comedia',
    duracion: '2 horas',
    edadMinima: '16+',
    estado: 'Disponible',
    organizador: 'Risa Total Producciones',
    descripcion:
      'Cinco comediantes nacionales en un solo escenario. Humor sin filtro para una noche inolvidable.',
    secciones: [
      { id: 'seccion-401', nombre: 'Galería', precioSeccion: 20000, capacidad: 1200 },
      { id: 'seccion-402', nombre: 'Platea', precioSeccion: 32000, capacidad: 800 },
    ],
  },
  {
    id: 'evento-5',
    titulo: 'Clásico Universitario',
    imagen: '/img/futbol.svg',
    tipo: 'Deporte / Fútbol',
    fecha: '28 Noviembre de 2026',
    hora: '18:00',
    lugar: 'Estadio Monumental',
    direccion: 'Av. Marathon 5300, Macul, Santiago',
    precio: 18000,
    categoria: 'Deportes',
    duracion: '2 horas',
    edadMinima: 'Todo público',
    estado: 'Últimas entradas',
    organizador: 'Liga Profesional de Fútbol',
    descripcion:
      'El partido más esperado de la temporada. Vive la pasión del fútbol junto a miles de hinchas.',
    secciones: [
      { id: 'seccion-501', nombre: 'Galería Norte', precioSeccion: 18000, capacidad: 20000 },
      { id: 'seccion-502', nombre: 'Andes', precioSeccion: 30000, capacidad: 15000 },
      { id: 'seccion-503', nombre: 'Palco', precioSeccion: 75000, capacidad: 600 },
    ],
  },
  {
    id: 'evento-6',
    titulo: 'Orquesta Sinfónica: Noche de Gala',
    imagen: '/img/sinfonica.svg',
    tipo: 'Música Clásica',
    fecha: '05 Diciembre de 2026',
    hora: '20:30',
    lugar: 'Centro Cultural GAM',
    direccion: "Av. Libertador Bernardo O'Higgins 227, Santiago",
    precio: 25000,
    categoria: 'Música / Clásica',
    duracion: '2 horas',
    edadMinima: '8+',
    estado: 'Disponible',
    organizador: 'Fundación Sinfónica de Chile',
    descripcion:
      'Un recorrido por las obras más emblemáticas del repertorio clásico, interpretadas por más de 80 músicos en escena.',
    secciones: [
      { id: 'seccion-601', nombre: 'Balcón', precioSeccion: 25000, capacidad: 400 },
      { id: 'seccion-602', nombre: 'Platea Central', precioSeccion: 45000, capacidad: 600 },
    ],
  },
  {
    id: 'evento-7',
    titulo: 'Festival de Comida y Música',
    imagen: '/img/festival-comida.svg',
    tipo: 'Festival',
    fecha: '12 Diciembre de 2026',
    hora: '12:00',
    lugar: "Parque O'Higgins",
    direccion: "Parque O'Higgins, Santiago",
    precio: 10000,
    categoria: 'Festival / Gastronomía',
    duracion: '10 horas',
    edadMinima: 'Todo público',
    estado: 'Disponible',
    organizador: 'Sabores en Vivo',
    descripcion:
      'Food trucks, música en vivo y actividades para toda la familia durante todo el día en pleno parque.',
    secciones: [
      { id: 'seccion-701', nombre: 'Entrada General', precioSeccion: 10000, capacidad: 12000 },
      { id: 'seccion-702', nombre: 'Pase Degustación', precioSeccion: 22000, capacidad: 2000 },
    ],
  },
]

export async function fetchEventos() {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error('Error al cargar eventos desde el servidor')
  return res.json()
}

export async function fetchEventoPorId(id) {
  const res = await fetch(`${API_URL}/${id}`)
  if (!res.ok) throw new Error('Evento no encontrado')
  return res.json()
}

export async function comprarEntradas(items) {
  const res = await fetch(`${API_URL}/comprar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(items),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(err || 'Error al procesar la compra en el servidor')
  }
  return res.json()
}