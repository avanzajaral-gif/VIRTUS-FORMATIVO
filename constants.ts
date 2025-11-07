import { Temperament, Question, TemperamentInfo } from './types';

export const TEMPERAMENT_DATA: { [key in Temperament]: TemperamentInfo } = {
  [Temperament.Choleric]: {
    name: Temperament.Choleric,
    color: 'bg-red-700',
    description: 'Ambiciosos y con dotes de líder, los coléricos son motivados, decididos y a menudo toman el control. Están orientados a objetivos y pueden ser asertivos.',
    keywords: ['Líder', 'Ambicioso', 'Decidido', 'Asertivo'],
    imagePrompt: 'Un hombre poderoso y decidido con una mirada aguda, una mandíbula fuerte, que irradia confianza y liderazgo. Parece un CEO o un general. Iluminación cinematográfica y dramática.'
  },
  [Temperament.Sanguine]: {
    name: Temperament.Sanguine,
    color: 'bg-yellow-500',
    description: 'Sociables y carismáticos, los sanguíneos son vivaces, optimistas y disfrutan de las reuniones sociales. A menudo son creativos y espontáneos.',
    keywords: ['Sociable', 'Optimista', 'Entusiasta', 'Creativo'],
    imagePrompt: 'Una mujer alegre y vivaz con una sonrisa radiante y ojos brillantes, riendo en un entorno social. Es expresiva, amigable y llena de vida. Iluminación brillante y cálida.'
  },
  [Temperament.Melancholic]: {
    name: Temperament.Melancholic,
    color: 'bg-blue-700',
    description: 'Reflexivos y analíticos, los melancólicos son detallistas, pensadores profundos y valoran la tradición. A menudo son artísticos y sensibles.',
    keywords: ['Analítico', 'Detallista', 'Reflexivo', 'Leal'],
    imagePrompt: 'Un hombre reflexivo e introspectivo con una expresión profunda. Podría ser un escritor o un artista, rodeado de libros o mirando por la ventana en un día lluvioso. Iluminación melancólica y suave.'
  },
  [Temperament.Phlegmatic]: {
    name: Temperament.Phlegmatic,
    color: 'bg-green-700',
    description: 'Relajados y pacíficos, los flemáticos son tranquilos, confiables y calmados. Buscan la armonía y suelen ser buenos oyentes.',
    keywords: ['Pacífico', 'Confiable', 'Calmado', 'Tranquilo'],
    imagePrompt: 'Una mujer serena y tranquila con una expresión apacible y pacífica. Está en un entorno natural tranquilo, como un jardín o junto a un lago en calma, irradiando una sensación de paz. Iluminación suave y natural.'
  },
};

export const QUIZ_QUESTIONS: Question[] = [
  {
    question: "Al enfrentar un nuevo proyecto, lo más probable es que:",
    answers: [
      { text: "Tomes el control y delegues tareas de inmediato.", temperament: Temperament.Choleric },
      { text: "Te entusiasmes con las posibilidades y propongas ideas creativas.", temperament: Temperament.Sanguine },
      { text: "Crees un plan detallado y analices todos los riesgos potenciales.", temperament: Temperament.Melancholic },
      { text: "Te dejes llevar y apoyes al equipo donde sea necesario.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "En un evento social, la gente te describiría como:",
    answers: [
      { text: "El alma de la fiesta, hablando con todos.", temperament: Temperament.Sanguine },
      { text: "Un observador tranquilo, que participa en conversaciones profundas.", temperament: Temperament.Melancholic },
      { text: "Una presencia relajada y amigable, con quien es fácil hablar.", temperament: Temperament.Phlegmatic },
      { text: "Un líder natural, que organiza actividades o debates.", temperament: Temperament.Choleric },
    ],
  },
  {
    question: "Al tomar una decisión, te basas principalmente en:",
    answers: [
      { text: "La lógica, los hechos y un análisis exhaustivo.", temperament: Temperament.Melancholic },
      { text: "Tu instinto y lo que se siente correcto.", temperament: Temperament.Choleric },
      { text: "Lo que hará felices a todos y mantendrá la armonía.", temperament: Temperament.Phlegmatic },
      { text: "Tu entusiasmo y el potencial de emoción.", temperament: Temperament.Sanguine },
    ],
  },
  {
    question: "Tu entorno de trabajo ideal es:",
    answers: [
      { text: "Dinámico, desafiante y orientado a objetivos.", temperament: Temperament.Choleric },
      { text: "Colaborativo, creativo y lleno de energía.", temperament: Temperament.Sanguine },
      { text: "Estructurado, tranquilo y que permita una concentración profunda.", temperament: Temperament.Melancholic },
      { text: "Estable, predecible y cooperativo.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "Al enfrentar un conflicto, tu primera reacción es:",
    answers: [
      { text: "Abordarlo de frente para encontrar una solución rápidamente.", temperament: Temperament.Choleric },
      { text: "Intentar aligerar el ambiente y encontrar un punto medio.", temperament: Temperament.Sanguine },
      { text: "Retirarte para analizar la situación desde todos los ángulos.", temperament: Temperament.Melancholic },
      { text: "Evitar la confrontación y esperar que se resuelva solo.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "¿Cómo sueles pasar tu tiempo libre?",
    answers: [
      { text: "Realizando pasatiempos que requieren precisión y habilidad.", temperament: Temperament.Melancholic },
      { text: "Relajándote en casa con un buen libro o una película.", temperament: Temperament.Phlegmatic },
      { text: "Probando cosas nuevas y viviendo aventuras.", temperament: Temperament.Sanguine },
      { text: "Trabajando en un proyecto personal o aprendiendo una nueva habilidad.", temperament: Temperament.Choleric },
    ],
  },
  {
    question: "¿Qué frase describe mejor tus amistades?",
    answers: [
      { text: "Tengo un gran círculo de amigos y conocidos.", temperament: Temperament.Sanguine },
      { text: "Tengo unas pocas amistades profundas y duraderas.", temperament: Temperament.Melancholic },
      { text: "Mis amigos saben que siempre pueden contar conmigo.", temperament: Temperament.Phlegmatic },
      { text: "Disfruto de amistades basadas en metas o actividades compartidas.", temperament: Temperament.Choleric },
    ],
  },
  {
    question: "Cuando te sientes estresado/a, tiendes a:",
    answers: [
      { text: "Volverte más controlador/a y exigente.", temperament: Temperament.Choleric },
      { text: "Buscar distracciones e interacción social.", temperament: Temperament.Sanguine },
      { text: "Pensar demasiado y preocuparte por cada detalle.", temperament: Temperament.Melancholic },
      { text: "Retraerte y evitar tomar decisiones.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "Te sientes más motivado/a por:",
    answers: [
      { text: "Lograr resultados y tener el control.", temperament: Temperament.Choleric },
      { text: "El reconocimiento y la aprobación social.", temperament: Temperament.Sanguine },
      { text: "Encontrar significado y perfección en tu trabajo.", temperament: Temperament.Melancholic },
      { text: "La paz, la estabilidad y ayudar a los demás.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "Tu actitud hacia las reglas y procedimientos es:",
    answers: [
      { text: "Son importantes para el orden y deben seguirse.", temperament: Temperament.Melancholic },
      { text: "Son pautas, pero se pueden flexibilizar para un mejor resultado.", temperament: Temperament.Sanguine },
      { text: "Las sigo para evitar problemas y mantener la estabilidad.", temperament: Temperament.Phlegmatic },
      { text: "Me centro en el objetivo; las reglas se pueden cambiar para llegar más rápido.", temperament: Temperament.Choleric },
    ],
  },
  {
    question: "Si tuvieras que organizar unas vacaciones, serían:",
    answers: [
      { text: "Un viaje perfectamente planificado con un itinerario detallado.", temperament: Temperament.Melancholic },
      { text: "Un viaje espontáneo con un grupo de amigos.", temperament: Temperament.Sanguine },
      { text: "Una escapada relajante a un lugar tranquilo y pacífico.", temperament: Temperament.Phlegmatic },
      { text: "Una aventura llena de acción con objetivos claros.", temperament: Temperament.Choleric },
    ],
  },
  {
    question: "¿Cuál es tu estilo de comunicación?",
    answers: [
      { text: "Directo, conciso y al grano.", temperament: Temperament.Choleric },
      { text: "Expresivo, animado y narrativo.", temperament: Temperament.Sanguine },
      { text: "Reflexivo, preciso y analítico.", temperament: Temperament.Melancholic },
      { text: "Calmado, diplomático y buen oyente.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "Al aprender algo nuevo, prefieres:",
    answers: [
      { text: "La experiencia práctica y la aplicación inmediata.", temperament: Temperament.Choleric },
      { text: "El aprendizaje en grupo, interactivo y social.", temperament: Temperament.Sanguine },
      { text: "Un enfoque estructurado con materiales detallados.", temperament: Temperament.Melancholic },
      { text: "Un ritmo lento y constante con mucho tiempo para practicar.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "¿Cuál es tu mayor debilidad?",
    answers: [
      { text: "La impaciencia y una tendencia a ser mandón/a.", temperament: Temperament.Choleric },
      { text: "Ser desorganizado/a y distraerme fácilmente.", temperament: Temperament.Sanguine },
      { text: "El pesimismo y ser demasiado crítico/a conmigo mismo/a.", temperament: Temperament.Melancholic },
      { text: "La procrastinación y la resistencia al cambio.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "Te sientes más realizado/a cuando:",
    answers: [
      { text: "Has alcanzado un objetivo difícil.", temperament: Temperament.Choleric },
      { text: "Estás conectando con otros y divirtiéndote.", temperament: Temperament.Sanguine },
      { text: "Has creado algo de alta calidad.", temperament: Temperament.Melancholic },
      { text: "Has contribuido a un ambiente pacífico.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "¿Cómo manejas tus finanzas?",
    answers: [
      { text: "Con un presupuesto detallado y una planificación cuidadosa.", temperament: Temperament.Melancholic },
      { text: "Tiendo a ser un/a comprador/a impulsivo/a.", temperament: Temperament.Sanguine },
      { text: "Ahorro constantemente y evito inversiones arriesgadas.", temperament: Temperament.Phlegmatic },
      { text: "Invierto de forma agresiva para maximizar los rendimientos.", temperament: Temperament.Choleric },
    ],
  },
  {
    question: "Tu sentido del humor se describe mejor como:",
    answers: [
      { text: "Seco, ingenioso y a veces sarcástico.", temperament: Temperament.Melancholic },
      { text: "Audaz, directo y a menudo irónico.", temperament: Temperament.Choleric },
      { text: "Juguetón, alegre y contando historias divertidas.", temperament: Temperament.Sanguine },
      { text: "Suave, sutil y disfrutando de los chistes de los demás.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "¿Qué tipo de película o libro prefieres?",
    answers: [
      { text: "Películas de acción o estrategia que son de ritmo rápido.", temperament: Temperament.Choleric },
      { text: "Comedias o dramas sociales con mucha interacción de personajes.", temperament: Temperament.Sanguine },
      { text: "Misterios complejos o documentales que invitan a la reflexión.", temperament: Temperament.Melancholic },
      { text: "Historias conmovedoras o relatos relajantes de la vida cotidiana.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "Cuando recibes críticas, tú:",
    answers: [
      { text: "Las tomas como un desafío para mejorar y demostrar que se equivocan.", temperament: Temperament.Choleric },
      { text: "Puedes tomártelas de forma personal y pensar en ellas por un tiempo.", temperament: Temperament.Melancholic },
      { text: "Las aprecias, pero podrías distraerte antes de implementarlas.", temperament: Temperament.Sanguine },
      { text: "Escuchas pacientemente y estás de acuerdo para evitar conflictos.", temperament: Temperament.Phlegmatic },
    ],
  },
  {
    question: "Tus metas a largo plazo son:",
    answers: [
      { text: "Claras, ambiciosas y tengo un plan para alcanzarlas.", temperament: Temperament.Choleric },
      { text: "Flexibles y centradas en la felicidad y nuevas experiencias.", temperament: Temperament.Sanguine },
      { text: "Bien definidas y alineadas con mis valores personales.", temperament: Temperament.Melancholic },
      { text: "Centradas en la seguridad, el confort y la estabilidad.", temperament: Temperament.Phlegmatic },
    ],
  },
];