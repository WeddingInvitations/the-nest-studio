// Datos del negocio: edita aquí y se actualiza toda la web.
// Los valores marcados con TODO son provisionales.
export const site = {
  name: 'The Nest Studio',
  tagline: 'Pilates máquina & Barre',
  bookingUrl: 'https://the-nest-reservas.web.app/',
  description:
    'Estudio boutique de Pilates en máquina (Reformer) y Barre. Grupos reducidos, instructoras certificadas y un espacio pensado para que te sientas como en casa.',
  email: 'hola@theneststudio.com', // TODO
  phone: '+34 600 000 000', // TODO
  whatsapp: '34600000000', // TODO: número sin "+" ni espacios
  address: 'Calle Ejemplo 12, 28000 Madrid', // TODO
  mapsUrl: 'https://maps.google.com/?q=The+Nest+Studio', // TODO
  instagram: 'https://www.instagram.com/pilates_thenest_studio/',
  instagramHandle: '@pilates_thenest_studio',
  hours: [
    { days: 'Lunes a viernes', time: '7:00 – 21:30' }, // TODO
    { days: 'Sábados', time: '9:00 – 14:00' }, // TODO
  ],
};

export const classes = [
  {
    id: 'reformer',
    name: 'Pilates Reformer',
    level: 'Todos los niveles',
    duration: '50 min',
    capacity: 'Máx. 6 personas',
    text: 'Trabajo de fuerza, control y movilidad en máquina. La resistencia de los muelles se adapta a ti para tonificar en profundidad y cuidar tu espalda.',
  },
  {
    id: 'barre',
    name: 'Barre',
    level: 'Todos los niveles',
    duration: '45 min',
    capacity: 'Máx. 10 personas',
    text: 'Fusión de ballet, pilates y entrenamiento funcional en la barra. Movimientos pequeños y precisos que esculpen piernas, glúteos y core al ritmo de la música.',
  },
  {
    id: 'privadas',
    name: 'Sesiones privadas',
    level: 'Personalizado',
    duration: '50 min',
    capacity: '1–2 personas',
    text: 'Clases individuales o en dúo con un plan adaptado a tus objetivos: iniciación, embarazo y postparto, recuperación de lesiones o rendimiento.',
  },
];

// TODO: precios provisionales
export const pricing = [
  { name: 'Clase de prueba', price: '15 €', detail: 'Una clase, Reformer o Barre', features: ['Para nuevos clientes', 'Te enseñamos la máquina', 'Sin compromiso'] },
  { name: 'Bono 4 clases', price: '89 €', detail: 'Al mes', features: ['1 clase por semana', 'Reformer o Barre', 'Reserva online'], featured: true },
  { name: 'Bono 8 clases', price: '159 €', detail: 'Al mes', features: ['2 clases por semana', 'Reformer o Barre', 'Prioridad en lista de espera'] },
];

// TODO: sustituir por opiniones reales
export const testimonials = [
  { name: 'Laura M.', text: 'Desde que voy a The Nest me ha desaparecido el dolor de espalda. Las clases son súper cuidadas y el ambiente es increíble.' },
  { name: 'Marta G.', text: 'Barre se ha convertido en mi momento de la semana. Sudas, te ríes y sales nueva.' },
  { name: 'Carlos R.', text: 'Empecé sin haber tocado nunca un Reformer y me sentí acompañado desde el primer día.' },
];
