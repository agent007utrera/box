/* =====================================================================
   profesor1111.js  ·  Datos de este personaje (EL PROFESOR)
   La estructura, el diseño y el código están en jugador.html (igual para todos)
   ===================================================================== */

/* =====================================================================
   DATOS DEL PERSONAJE  ·  Edita solo esta parte para cada jugador
   Cada frase entre comillas es un párrafo.
     · Si empieza por "* " (asterisco y espacio) sale con viñeta.
     · Si empieza por "[ ] " (corchetes con un espacio) sale con casilla para marcar.
     · Si no lleva nada de eso sale como texto normal, sin viñeta.
     · Con \t (tabulador) en medio, el texto se alinea en dos columnas: "19:00\tLlegada".
     · Dentro de una frase: **negrita**, *cursiva*, __subrayado__, ***negrita+cursiva***.
   ===================================================================== */
const PERSONAJE = {
  id: "profesor1111",                 // identificador único (guarda los objetivos marcados)
  nombre: "Profesor",
  profesion: "Hombre",
  edad: 35,
  fuerza: 1,                        // valor actual de fuerza
  fuerzaMax: 1,                    // máximo de la barra (pon el que quieras: 5, 10, 20, 100...)
  habilidad: "Saber académico",         // una palabra (o frase corta)
  foto: "images/profesor.jpg",

  publica: [
    "* Eres un investigador joven y apasionado que se ha convertido en la estrella de la facultad.",
    "* Coleccionas textos académicos de diversa índole, pero tu especialidad es el folclore",
    "* Tu belleza atrae la atención de colegas y alumnas por igual. Sin embargo, lo único que te interesa son tus estudios."
  ],
  secretos: [
    "Estás fascinado por la leyenda que rodea esta mansión. Según los rumores, en las profundidades del edificio se encuentra encerrada una terrible deidad, que sólo volverá a la vida si la sangre de una bruja se derrama sobre la tierra.",
    "Has escrito varias veces a la mansión pidiendo permiso para investigar los terrenos, pero el __SEÑOR__ de la casa siempre ha rechazado la propuesta alegando que no estaba interesado. Hace algunos meses se puso en contacto contigo un hombre que decía ser el cuñado del __SEÑOR__ y te propuso algo inesperado: ayudarle a robar una estatuilla que hay en el recinto. A cambio, te permitirá quedarte con cualquier otro descubrimiento arqueológico o antropológico que realicéis.",
    "Aunque en un primer momento mostraste ciertas reservas, la curiosidad académica es un ansia difícil de contener y terminaste por trazar un plan para llegar hasta la torre donde la estatuilla parece estar oculta. Habíais pensado ejecutarlo ayer por la noche, pero te viste invadido por un repentino ataque de sueño y te quedaste dormido cuando te retiraste por un momento a tu habitación. ¡Al despertar, resulta que la pitonisa estaba muerta!",
    "No la conociste hasta anoche, pero durante la cena te hizo llegar una **nota**. Quería que le echaras un vistazo a cierto objeto y te animó a pasar por su habitación media hora después de que todo el mundo se retirara a sus aposentos. La mujer decía que por sus venas corría sangre de bruja, como también parecía indicar el anillo que llevaba en el dedo y que suele transmitirse de generación en generación dentro de familias con habilidades sobrenaturales.",
    "Hasta tus oídos han llegado rumores de la existencia de una **secta** que rinde culto a una terrible deidad y que intenta resucitar a su dios por todos los medios. Sus miembros utilizan réplicas de una estatuilla para reconocerse entre sí. ¿Es posible que uno de esos lunáticos se haya infiltrado en la casa y haya asesinado a la médium con el objetivo de derramar la sangre del sacrificio? Eso sería ridículo. Al fin y al cabo, solo son leyendas, ¿quién podría matar a otra persona por algo así?",
    "Realizar un **descubrimiento académico** es para ti tan importante como capturar al asesino. Eso significa que intentarás aprovechar la confusión de las pesquisas para hacerte con cualquier documento relacionado con tus intereses."
  ],
  recuerdos: [
    "18:00\t Comienza la cena.",
    "20:00\t Comienza la sesión de espiritismo. El __AYUDANTE DE LA MÉDIUM__ llega tarde.",
    "22:00\t Charlas con los asistentes, sobre todo con el __SEÑOR__, el __AYUDANTE DE LA MÉDIUM__ y la __PERIODISTA__.",
    "00:00\t Te asalta un repentino ataque de sueño cuando llegas a la habitación, y te quedas dormido."
  ],
  pertenencias: [
    "* **Nota de la médium**: Está firmada por la __MÉDIUM__ e incluye el siguiente mensaje: *¿Puedes venir más tarde a mi habitación? Quiero que eches un vistazo a algo que he encontrado.*",
    "* **Plano antiguo**: Ilustra la disposición de la mansión con todos sus detalles. Puedes acceder al pasadizo secreto que conduce a la torre. Y también robas la pista especial B sin pagar un marcador de investigación por ella.",
    "* **Nota del PROFESOR**: La nota señala que los adoradores de ciertas terribles deidades se reconocen entre sí mostrándose réplicas de antiguas figurillas de sus dioses.",
    "* **Manuscrito antiguo**: El manuscrito indica que aquellas personas con sangre de bruja en las venas reciben un anillo muy especial como herencia familiar."
  ],
  objetivos: [
    "[ ] Atrapar al culpable: 5 puntos.",
    "[ ] Conseguir el grimorio: 2 puntos.",
    "[ ] Conseguir el anillo: 1 punto."
  ],
  accion: [
    "ORDEN DE ACCIÓN: **5**",
    "* **ROBAR** (Si tu fuerza total es superior a la de tu oponente, ves todas las cartas en su poder y le robas una)."
  ],

  /* Claves de las secciones bloqueadas: nombre de la sección : "clave" */
  claves: {
    acto2: "banana",
    acto3: "mango"
  },

  /* ACTO II: se ve solo si el jugador escribe su clave */
  acto2: [
    "* Aquí irá el texto del Acto II.",
    "* Escríbelo igual que el resto: una frase por línea."
  ],

  /* ACTO III */
  acto3: [
    "* Aquí irá el texto del Acto III.",
    "* Escríbelo igual que el resto: una frase por línea."
  ]
};

/* Secciones del menú (orden y textos de los botones) */
const SECCIONES = [
  { clave: "publica",      titulo: "Información pública", icono: "📜" },
  { clave: "secretos",     titulo: "Tus secretos",        icono: "🗝️" },
  { clave: "recuerdos",    titulo: "¿Qué recuerdas?",     icono: "🧠" },
  { clave: "pertenencias", titulo: "Pertenencias",        icono: "🎒" },
  { clave: "objetivos",    titulo: "Objetivos",           icono: "🎯" },
  { clave: "accion",       titulo: "Acción",              icono: "⚔️" },
  { clave: "acto2",        titulo: "Acto II",             icono: "🎭", protegida: true },
  { clave: "acto3",        titulo: "Acto III",            icono: "🔮", protegida: true }
];
