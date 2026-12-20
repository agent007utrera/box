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
  id: "pintora1111",                 // identificador único (guarda los objetivos marcados)
  nombre: "Pintora",
  profesion: "Mujer",
  edad: 35,
  fuerza: 2,                        // valor actual de fuerza
  fuerzaMax: 2,                    // máximo de la barra (pon el que quieras: 5, 10, 20, 100...)
  habilidad: "Ninguno",         // una palabra (o frase corta)
  foto: "images/pintora.jpg",

  publica: [
    "* Eres una pintora que acaba de mudarse a la región.",
    "* El lugar está plagado de rincones bucólicos y leyendas que hablan de antiguos monstruos: el acicate ideal para tu inspiración.",
    "* Conoces bastante bien al __SEÑOR__, puesto que en ocasiones te invita a charlar cuando te ve paseando por los alrededores."
  ],
  secretos: [
    "Finges dedicarte a la pintura, pero en realidad has llegado a la mansión en busca de tu hermano desaparecido. Tenía debilidad por las drogas, bebía demasiado, se había convertido en el amante de alguien adinerado… pero, a pesar de todo, sigue siendo tu hermano.",
    "Has descubierto que su pista se perdió en la mansión Cthulhu hace ya varios años. Fue invitado a una fiesta junto a los compañeros que frecuentaba por aquel entonces, pero nadie ha vuelto a verle desde aquella noche. Cuando informaste a la policía de tus descubrimientos, alegaron que los dueños de la mansión Cthulhu provienen de una importante estirpe de la región y se negaron a escucharte. Así que decidiste que tarde o temprano te acercarías a la casa por tu cuenta y riesgo para investigar.",
    "Te han invitado en más de una ocasión a la vivienda y has registrado los terrenos colándote por la noche, pero de momento no has conseguido gran cosa. Sólo has descubierto que el __CHÓFER__ de la mansión se acuesta con el __MOZO DE CUADRAS__, un hecho del que tienes constancia fotográfica. Quién sabe, quizás te sirva de algo en el futuro.",
    "Aunque temes que tu hermano ya no esté vivo, esperas encontrar el cadáver. Deberías reconocerlo gracias al colgante en forma de sol que llevaba, a juego con tu colgante de luna. No piensas darte por satisfecha sólo con encontrar el cadáver: el culpable debe pagar por sus actos.",
    "No has concluido tu investigación cuando se produce un asesinato en la casa: ¿habrá sido la misma persona que supuestamente acabó con la vida de tu hermano? No es momento de bajar la guardia, puesto que le culpable podría adivinar que estás tras su pista. Si descubre quién eres, quizás te conviertas en su próxima víctima."
  ],
  recuerdos: [
    "18:00\t Comienza la cena.",
    "20:00\t Comienza la sesión de espiritismo. El __AYUDANTE DE LA MÉDIUM__ llega tarde.",
    "22:00\t Charlas con los asistentes, sobre todo con el __MARIDO__ y la __MÉDIUM__.",
    "00:00\t Comienzas a investigar.",
    "02:00\t Te encuentras con el __MARIDO__ en el vestíbulo. Dice ir a beber un par de tragos porque no puede dormir. Tú te justificas diciendo que te has perdido al ir al baño. Te despides de él y sigues investigando.",
    "03:00\t Descubres que el candado de la puerta que lleva al sótano está abierto. Cuando te dispones a entrar, notas que alguien va a agarrarte. Reaccionas al momento: golpeas a la persona que se ha acercado y la dejas inconsciente. Cuando ves que era la __PERIODISTA__, te preguntas lo que pretendía vagando por la mansión en plena noche. Crees que no te ha visto, pero por si acaso decides regresar a tu habitación lo antes posible."
  ],
  pertenencias: [
    "* **Fotografía íntima**: Muestra al __CHÓFER__ y al __MOZO DE CUADRAS__ desnudos en la cama. ",
    "* **Colgante con forma de luna**: Es hermoso. Parece ir a conjunto con otra pieza.",
    "* **Libro de bocetos**: Las páginas están en blanco.",
    "* **Cámara**: Se trata de una cámara de fotos normal y corriente. Acaban de cambiar el carrete."
  ],
  objetivos: [
    "[ ] Capturar al asesino de la __MÉDIUM__: 4 puntos.",
    "[ ] Capturar al responsable de la desaparición de tu hermano: 4 puntos.",
    "Este último objetivo puede cumplirse aunque el responsable esté muerto o si es declarado culpable del asesinato de la médium durante la fase de votación."
  ],
  accion: [
    "ORDEN DE ACCIÓN: **7**",
    "* **CAPTURAR** (Si tu Fuerza total es superior a la de tu oponente, lo capturas. Puedes realizar la acción aunque el oponente esté muerto)."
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
