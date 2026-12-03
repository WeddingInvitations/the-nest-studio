// Datos del negocio: edita aquí y se actualiza toda la web.
// Los valores marcados con TODO son provisionales.
export const site = {
  name: 'The Nest Studio',
  tagline: 'Pilates máquina & Barre',
  bookingUrl: 'https://the-nest-reservas.web.app/',
  description:
    'Estudio boutique de Pilates en máquina (Reformer) y Barre. Grupos reducidos, instructoras certificadas y un espacio pensado para que te sientas como en casa.',
  email: 'pilates.thenest.info@gmail.com',
  phone: '+34 600 000 000', // TODO
  whatsapp: '34600000000', // TODO: número sin "+" ni espacios
  address: 'Calle Juan de la Cierva 37 (Owl Gymnastic), 28936 Móstoles, Madrid',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Calle+Juan+de+la+Cierva+37,+28936+M%C3%B3stoles',
  instagram: 'https://www.instagram.com/pilates_thenest_studio/',
  instagramHandle: '@pilates_thenest_studio',
  hours: [
    // Según los horarios de clases publicados en Instagram
    { days: 'Lunes a jueves', time: '9:00 – 20:00' },
    { days: 'Viernes', time: '11:00 – 12:00' },
  ],
};

export const classes = [
  {
    id: 'reformer',
    name: 'Pilates Reformer',
    level: 'Todos los niveles',
    duration: '60 min',
    capacity: 'Grupos reducidos',
    text: 'Entrenamiento sobre máquina conectada a un sistema de muelles y poleas que ofrece resistencia controlada y asistencia en cada movimiento. Todo con bajo impacto, protegiendo tus articulaciones.',
    benefits: [
      'Corrige la postura, alinea la columna y elimina tensiones',
      'Fortalece el core, el suelo pélvico y la zona lumbar',
      'Mejora la flexibilidad y la movilidad',
      'Tonifica y estiliza de forma equilibrada',
    ],
  },
  {
    id: 'barre',
    name: 'Barre',
    level: 'Todos los niveles',
    duration: '60 min',
    capacity: 'Grupos reducidos',
    text: 'Entrenamiento de bajo impacto pero alta intensidad que fusiona movimientos del ballet clásico, yoga, pilates y entrenamiento funcional. No necesitas experiencia previa.',
    benefits: [
      'Esculpe y define piernas, glúteos, abdomen y brazos sin sobrecargar las articulaciones',
      'Alinea el cuerpo y fortalece el core con la técnica del ballet',
      'Aumenta la flexibilidad con estiramientos profundos',
      'Conecta cuerpo y mente',
    ],
  },
];

// Clase de prueba (según Instagram, gratuita)
export const trialClass = {
  name: 'Clase de prueba gratuita',
  text: '¿Aún no nos conoces? Ven a probar una clase de Reformer o Barre sin compromiso. Te acompañamos desde el primer movimiento.',
};

// Tarifas mensuales publicadas en Instagram (@pilates_thenest_studio)
export const pricing = [
  {
    discipline: 'Pilates Reformer',
    plans: [
      { name: 'Reformer 4', sessions: 4, price: '65 €' },
      { name: 'Reformer 8', sessions: 8, price: '109 €', featured: true },
      { name: 'Reformer 12', sessions: 12, price: '145 €' },
    ],
  },
  {
    discipline: 'Barre',
    plans: [
      { name: 'Barre 4', sessions: 4, price: '55 €' },
      { name: 'Barre 8', sessions: 8, price: '85 €', featured: true },
      { name: 'Barre 12', sessions: 12, price: '125 €' },
    ],
  },
];

// TODO: sustituir por opiniones reales
export const testimonials = [
  { name: 'Laura M.', text: 'Desde que voy a The Nest me ha desaparecido el dolor de espalda. Las clases son súper cuidadas y el ambiente es increíble.' },
  { name: 'Marta G.', text: 'Barre se ha convertido en mi momento de la semana. Sudas, te ríes y sales nueva.' },
  { name: 'Carlos R.', text: 'Empecé sin haber tocado nunca un Reformer y me sentí acompañado desde el primer día.' },
];
