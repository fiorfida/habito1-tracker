// ─── Contenido fijo ────────────────────────────────────────────────────
// Textos base. La revisión anual los puede editar: lo editado vive en
// config/contenido y se aplica con aplicarContenido() (ver abajo).
export const MISION_BASE = `Soy Facundo Iorfida y soy dueño de mi vida: la vivo como yo defino, en base a lo que creo y valoro.

Me guío por estos principios: libertad, honestidad, transparencia y servicio.

Para eso, voy a:

• Hacerme cargo de mis cosas: lo que está bajo mi control depende 100% de mis decisiones y mi actitud.
• Ponerle pasión a todo lo que haga, disfrutar el proceso y estar presente de verdad, sin vivir a medias.
• Ser un padre presente y amoroso, acompañando a Francesca con el amor y los valores necesarios para que crezca libre, sana, feliz y buena persona.
• Apostar a mi crecimiento personal, conociéndome más, y cuidar mi cuerpo, mi mente y mi espíritu, porque son la base de mi energía, claridad y mejor versión.
• Cuidar y nutrir mis relaciones, priorizando el amor, el respeto y el apoyo mutuo con Flo, mi familia y mis amigos.
• Construir mi libertad financiera y laboral, como base para vivir con autonomía y poder ayudar a otros con impacto.

Elijo vivir con intención, sabiendo que cada día me da la chance de escribir una historia única y hacen que todo valga la pena.`;

// La visión se muestra como imagen (public/vision.webp).
export const VISION_ALT = "Visión personal a 5 años: familia, paternidad, trabajo, libertad financiera, familia extendida, amigos y comunidad, Racing.";

// La identidad de cada rol es `num`: los registros guardan el número, nunca el nombre.
export const ROLES_BASE = [
  { num:"1", nombre:"Facundo",              desc:"Desarrollo personal, hábitos, cuerpo y mente." },
  { num:"2", nombre:"Papá de Francesca",    desc:"Padre presente, amoroso, que lidera con el ejemplo." },
  { num:"3", nombre:"Facundito",            desc:"Compañero, presente, que elige a Flo todos los días." },
  { num:"4", nombre:"Iorfida",              desc:"Hijo, nieto, tío de Josefina. Familia extensa unida." },
  { num:"5", nombre:"Iorfi/a",              desc:"Amigo presente que cultiva los vínculos con EPG, EC, Vi y Lu." },
  { num:"6", nombre:"PLSC Specialist Tecpetrol", desc:"Planning & Process SUCH · 2 reportes directos (Mati Y, Tincho P) · Mayor influencia; balance entre tareas de manager y de analista." },
  { num:"7", nombre:"Emprendedor",          desc:"Freelance (IJ, Yungo, Lubich) + proyecto inmobiliario Riglos." },
  { num:"8", nombre:"Referente fútbol CCBP",desc:"Comunidad, organización, presencia deportiva y comisión." },
];

// Citas con fuente primaria verificada (ver Fase 1). Se muestran frase + autor.
export const FRASES = [
  { texto:"Al hombre se le puede arrebatar todo, salvo la última de las libertades humanas: elegir su actitud ante las circunstancias.", autor:"Viktor Frankl" },
  { texto:"Cuando ya no podemos cambiar una situación, tenemos el desafío de cambiarnos a nosotros mismos.", autor:"Viktor Frankl" },
  { texto:"Quien tiene un porqué para vivir soporta casi cualquier cómo.", autor:"Friedrich Nietzsche" },
  { texto:"Hay mil que podan las ramas del mal por cada uno que golpea la raíz.", autor:"Henry David Thoreau" },
  { texto:"No conozco hecho más alentador que la incuestionable capacidad del hombre para elevar su vida mediante el esfuerzo consciente.", autor:"Henry David Thoreau" },
  { texto:"Las cadenas del hábito suelen ser demasiado livianas para sentirlas, hasta que son demasiado fuertes para romperlas.", autor:"Samuel Johnson" },
  { texto:"El hábito es un cable: tejemos un hilo cada día y al final no podemos romperlo.", autor:"Horace Mann" },
  { texto:"Si tratamos a las personas como son, las empeoramos; si las tratamos como lo que deberían ser, las llevamos adonde pueden llegar.", autor:"Goethe" },
  { texto:"Lo que heredaste de tus padres, conquistalo para poseerlo.", autor:"Goethe" },
  { texto:"El corazón tiene razones que la razón no conoce.", autor:"Blaise Pascal" },
  { texto:"Mi vida es mi mensaje.", autor:"Mahatma Gandhi" },
  { texto:"La pregunta más persistente y urgente de la vida es: ¿qué estás haciendo por los demás?", autor:"Martin Luther King Jr." },
  { texto:"Tenés que hacer aquello que creés que no podés hacer.", autor:"Eleanor Roosevelt" },
  { texto:"No nos perturban las cosas, sino las opiniones que tenemos sobre ellas.", autor:"Epicteto" },
  { texto:"Primero decite qué querés ser; después hacé lo que tengas que hacer.", autor:"Epicteto" },
  { texto:"Dejá de discutir cómo debe ser un hombre bueno: sé uno.", autor:"Marco Aurelio" },
  { texto:"El alma se tiñe del color de sus pensamientos.", autor:"Marco Aurelio" },
  { texto:"No es que tengamos poco tiempo, sino que perdemos mucho.", autor:"Séneca" },
  { texto:"Ningún viento es favorable para quien no sabe a qué puerto va.", autor:"Séneca" },
  { texto:"Mientras la postergamos, la vida pasa.", autor:"Séneca" },
  { texto:"Una vida sin examen no merece ser vivida.", autor:"Sócrates" },
  { texto:"Nos volvemos justos haciendo actos justos, moderados haciendo actos moderados, y valientes haciendo actos valientes.", autor:"Aristóteles" },
  { texto:"Un viaje de mil millas empieza con un solo paso.", autor:"Lao Tsé" },
  { texto:"Aprender sin pensar es inútil; pensar sin aprender es peligroso.", autor:"Confucio" },
  { texto:"Soy el amo de mi destino, soy el capitán de mi alma.", autor:"William Ernest Henley" },
  { texto:"El mérito es de quien está realmente en la arena.", autor:"Theodore Roosevelt" },
  { texto:"Damos forma a nuestros edificios; después, ellos nos dan forma a nosotros.", autor:"Winston Churchill" },
  { texto:"Bien hecho es mejor que bien dicho.", autor:"Benjamin Franklin" },
  { texto:"Nada grande se logró jamás sin entusiasmo.", autor:"Ralph Waldo Emerson" },
  { texto:"La vida es como andar en bicicleta: para mantener el equilibrio hay que seguir en movimiento.", autor:"Albert Einstein" },
  { texto:"La vida es una aventura audaz o no es nada.", autor:"Helen Keller" },
];

// ─── Chispa interior (Superhábitos) ────────────────────────────────────
export const CHISPA_DEFINICION = "La zona donde se cruzan mis pasiones (lo que amo hacer), mis talentos (lo que hago naturalmente bien y puedo desarrollar) y mis principios (lo que sé que es correcto y defiendo), puesta al servicio de necesidades de otros. Como hábito: usarla como criterio cada vez que decido dónde invertir mi tiempo y mi energía, incluidas las actividades puntuales de la semana.";
export const CHISPA_PROPOSITO = "Al planificar: ¿esto lo hago yo, o lo delego a alguien más apto?";

// Valores por defecto; lo editado se guarda en Firestore (config/chispa).
export const CHISPA_DEFAULT = {
  pasiones: [
    "Estar con mi familia y amigos.",
    "Competir (ej.: fútbol), crecer y desafiarme constantemente.",
    "Leer y aprender (IA, automatización, tecnología).",
    "Desarrollar y liderar un negocio propio.",
    "Contribuir a mi comunidad, especialmente en Banco.",
    "Analizar, planificar y mejorar procesos.",
  ],
  talentos: [
    "Pensamiento estratégico y orientación a resultados.",
    "Gestión y mejora de procesos (con y sin tecnología).",
    "Escucha activa y sentido común aplicado.",
    "Alta capacidad de análisis, planificación y organización.",
    "Resiliencia, adaptabilidad y consistencia.",
    "Conocimiento técnico en Supply Chain y tecnología aplicada.",
  ],
  principios: [
    "Integridad, colaboración, y desarrollo personal.",
    "Agregar valor real y ser útil a otros.",
    "Familia, comunidad y ayudar cuando hace falta.",
    "Disfrutar el camino, no solo la meta.",
    "Hacer lo correcto, aunque no sea lo fácil.",
  ],
  necesidades: ["Digitalizar", "Eficiencia", "Automatizar", "Accesibilidad", "Reducir costos"],
  imagen: "Consultor para optimizar procesos. Una empresa me contrata y yo: relevo, defino KPIs, planteo mejoras, implemento, hago seguimiento de resultados y sostengo la mejora continua.",
  pesos: [3, 3, 3, 1, 1, 1],
};

export const CHISPA_BLOQUES = [
  { id:"pasiones",    icono:"❤️", titulo:"Pasiones" },
  { id:"talentos",    icono:"💪", titulo:"Talentos" },
  { id:"principios",  icono:"🧭", titulo:"Principios" },
  { id:"necesidades", icono:"🤝", titulo:"Necesidades que puedo ayudar a resolver" },
];

// Matriz de decisión: el peso de cada criterio vive en chispa.pesos (mismo orden).
export const MATRIZ_CRITERIOS = [
  "¿Me apasiona esta opción?",
  "¿Aplica mis talentos naturales?",
  "¿Respeta y refuerza mis principios?",
  "¿Agrega valor real a otros?",
  "¿Me hace crecer como persona?",
  "¿Me permite vivir con disfrute?",
];

// Principios guía para "Mi fin para hoy" (Hábito 2), sacados de la misión. Editá la lista acá.
export const PRINCIPIOS = [
  "Libertad",
  "Honestidad",
  "Transparencia",
  "Vivir para el otro",
  "Hacerme cargo de lo que depende de mí",
  "Pasión y disfrutar el proceso",
  "Presencia plena",
];

// ─── Hábito 2: pedidos del día y las 3 salidas ─────────────────────────
// Las claves (`v`) son las que se guardan en Firestore: no cambiarlas. Los textos sí se pueden editar.
export const SALIDAS = [
  { v:"si_elegido", t:"✅ Sí elegido",  icono:"✅", nombre:"Sí elegido", ayuda:"Digo que sí porque lo elijo, no por reflejo." },
  { v:"si_pero",    t:"🔄 Sí, pero…",   icono:"🔄", nombre:"Sí, pero…",  ayuda:"Cambio el cuándo, el cómo o quién." },
  { v:"no_amable",  t:"🙅 No amable",   icono:"🙅", nombre:"No amable",  ayuda:"Digo que no, con respeto." },
];

// Mañana · card "🗣️ Mi afirmación" (entre "🎯 Mi fin para hoy" y "🎬 Ensayo mental").
export const AFIRMACION = "Me da una profunda tranquilidad elegir yo cada respuesta, hoy: escucho el pedido completo, me tomo un segundo y respondo con un sí elegido, un sí con condiciones o un no amable.";

// Mañana · card "🎬 Ensayo mental" (va después de "🗣️ Mi afirmación").
export const ENSAYO = {
  titulo: "🎬 Ensayo mental",
  ensayaTitulo: "Ensayá (2 min)",
  ensaya: "Anticipá el pedido más probable de hoy. Imaginá la escena con detalle (dónde estás, quién te habla, qué te pide), sentí el impulso del 'sí' automático y **verte respondiendo distinto**. Visualizá la respuesta que querés, no la tensión.",
  describir: "Opcional: describí la escena que ensayaste para que quede registrada.",
  describirPlaceholder: "Dónde estoy, quién me habla, qué me pide y cómo respondo…",
  reflejoTitulo: "Tu reflejo nuevo",
  reflejo: "Dame un rato y te confirmo.",
  momentoTitulo: "En el momento",
  momento: ["Escucho", "Pauso", "Elijo"],
  salidasTitulo: "Las 3 salidas",
  tuFin: "Tu fin de hoy:",
  sinFin: "Definí primero tu fin de hoy ↑",
};

// Noche · registro de pedidos (sección Hábito 2).
export const PEDIDOS_NOCHE = {
  pregunta: "¿Qué pedido me llegó hoy y qué salida elegí?",
  ayuda: "Un pedido por línea, en pocas palabras, y la salida que elegiste.",
  placeholder: "Ej.: Mati me pidió revisar su informe hoy",
  agregar: "+ Agregar otro pedido",
  sinPedidos: "Hoy no hubo pedidos relevantes",
  faltaSalida: "Elegí la salida de este pedido.",
  maximo: 5,
};

// Revisión semanal · bloque "🔀 Mis salidas de la semana".
export const SALIDAS_SEMANA = {
  titulo: "🔀 Mis salidas de la semana",
  reflejoDisfrazado: "Casi todo fue 'Sí elegido'. ¿Fue elección real o reflejo disfrazado de elección?",
  sinRegistros: "Esta semana no registraste pedidos. ¿No hubo, o no los anotaste?",
  reflexion: "Reflexión de la semana sobre mis salidas",
  reflexionPlaceholder: "¿Qué patrón ves? ¿Qué salida te cuesta y con quién?",
};

// ─── Hábito 2 · Autoexamen de centros (revisión trimestral) ────────────
// Las claves (`id`, `v`) se guardan en Firestore (centros/{K}): no cambiarlas. Los textos sí.
// Definiciones con palabras propias, a partir de Covey.
export const FACTORES = [
  { id:"seguridad", titulo:"Seguridad", definicion:"El sentido de valía, identidad y estabilidad emocional: el piso firme desde el que me paro.",
    pregunta:"¿De qué depende hoy que me sienta bien conmigo mismo? ¿Qué me la mueve?" },
  { id:"guia", titulo:"Guía", definicion:"La dirección en la vida: los criterios que de verdad uso para decidir, sobre todo cuando decido rápido.",
    pregunta:"Cuando decido rápido, ¿qué pesa realmente? ¿Qué criterio implícito aparece?" },
  { id:"sabiduria", titulo:"Sabiduría", definicion:"La perspectiva y el equilibrio: el lente con el que leo lo que pasa y cómo se relacionan las partes de mi vida.",
    pregunta:"¿Con qué lente leo lo que pasa? ¿Cómo está el equilibrio entre mis roles?" },
  { id:"poder", titulo:"Poder", definicion:"La capacidad de actuar: la fuerza y la energía para elegir y llevar adelante lo que decido.",
    pregunta:"¿Qué limita mi capacidad de actuar? ¿Cómo está mi energía?" },
];

// "principios" es el centro deseado: no se marca como activo.
export const CENTROS = [
  { v:"conyuge",    t:"Cónyuge",     linea:"Mi ánimo y mi valía suben y bajan con cómo está la relación." },
  { v:"familia",    t:"Familia",     linea:"Decido por lo que la familia espera o aprueba; su conflicto me desarma." },
  { v:"dinero",     t:"Dinero",      linea:"La seguridad depende del patrimonio; lo económico define qué hago." },
  { v:"trabajo",    t:"Trabajo",     linea:"Soy lo que produzco y cómo me ven en el trabajo; lo demás espera." },
  { v:"posesiones", t:"Posesiones",  linea:"Lo que tengo (cosas, estatus, imagen) define cuánto valgo." },
  { v:"placer",     t:"Placer",      linea:"Busco el disfrute o el alivio inmediato; me cuesta sostener el esfuerzo." },
  { v:"amigos",     t:"Amigos",      linea:"Necesito pertenecer y ser aceptado; decido mirando qué van a pensar." },
  { v:"enemigo",    t:"Enemigo",     linea:"Reacciono a alguien que me molesta o me hirió; esa persona me maneja." },
  { v:"uno_mismo",  t:"Uno mismo",   linea:"Todo pasa por lo que me conviene a mí; mi perspectiva se achica." },
  { v:"principios", t:"Principios",  linea:"Centro deseado: decido por principios que no cambian con las circunstancias.", deseado:true },
];
export const MAX_CENTROS_ACTIVOS = 3;
export const MAX_DECISIONES = 2;

export const CIERRE_DECISION = [
  { v:"hecha",   t:"✅ Hecha" },
  { v:"parcial", t:"◐ Parcial" },
  { v:"no",      t:"✗ No" },
];
export const ESTADOS_DECISION = [
  { v:"pendiente",  t:"Pendiente" },
  { v:"en_curso",   t:"En curso" },
  { v:"hecha",      t:"Hecha" },
  { v:"descartada", t:"Descartada" },
];

export const CENTROS_TEXTOS = {
  paso: "Centro",
  intro: "¿Qué está en el centro de mi vida hoy? Arrancá rindiendo cuentas y terminá en 1 o 2 decisiones.",
  cierreTitulo: "a) Cierre del trimestre anterior",
  sinAnterior: "Primer examen: no hay decisiones previas.",
  queCambio: "¿Qué cambió?",
  factoresTitulo: "b) Los 4 factores",
  respuesta: "Respuesta",
  situacion: "Situación concreta (evidencia)",
  anterior: "Examen anterior",
  datosTitulo: "c) Datos del trimestre",
  centrosTitulo: "d) Lectura de centros",
  centrosAyuda: "Marcá hasta 3 centros activos hoy, cada uno con la situación concreta en que aparece.",
  centrosMax: "Máximo 3 centros activos.",
  anclaTitulo: "e) Principio ancla",
  anclaAyuda: "¿Qué principio de tu misión contrarresta el centro que encontraste?",
  conclusionTitulo: "f) Conclusión",
  conclusionPlaceholder: "Mi centro hoy… / Hacia dónde me muevo…",
  decisionesTitulo: "g) Decisiones",
  decisionesAyuda: "Entre 1 y 2. Obligatorio para completar el paso.",
  textoPlaceholder: "Qué voy a hacer",
  comoSe: "¿Cómo sé que la cumplí?",
  enMiCirculo: "Está dentro de mi círculo de influencia",
  avisoTercera: "Elegí máximo 2. Más es repetir el sobrecompromiso.",
  avisoCirculo: "Si no depende de vos, reformulala hacia lo que sí depende.",
  avisoIncompleto: "El paso Centro necesita al menos 1 decisión con texto y \"¿Cómo sé que la cumplí?\".",
  agregar: "+ Agregar decisión",
  salidaTitulo: "🎯 Decisiones de centros",
  semanaTitulo: "🎯 Decisiones del trimestre",
  semanaNota: "Nota de la semana",
  vencida: "vencida",
  sinFecha: "sin fecha",
  lineaBase: "Línea de base",
};

// Línea de base cargada una sola vez en centros/2026-Q4 (examen del 29/11/2026).
export const LINEA_BASE_2026Q4 = {
  trimestre: "2026-Q4",
  fecha: "2026-11-29",
  lineaBase: true,
  cierreAnterior: [],
  factores: {
    seguridad: {
      respuesta: "Mi valía sale de hacer bien lo que me toca y cumplir lo que me propongo, más que del resultado o del reconocimiento.",
      situacion: "Si pierdo jugando bien, duermo tranquilo. Me afecta el ánimo, no la valía, estar mal con Flo o que otros no cumplan.",
    },
    guia: {
      respuesta: "Explícita: principios (fidelidad a mí mismo, esfuerzo, servicio, elección). En el trabajo, implícita: estar a la altura y mantener mi imagen, garantizando con mi tiempo que las cosas salgan bien.",
      situacion: "'Me la como doblada' (2/11); 'el fusible soy yo'.",
    },
    sabiduria: {
      respuesta: "Lente de responsabilidad; resuelvo antes que aprender. El tiempo se inclina a Tecpetrol a costa de Facundo y Emprendedor.",
      situacion: "Con Mati absorbía en lugar de actuar.",
    },
    poder: {
      respuesta: "Limitado por energía: duermo poco, no entreno, como mal, scroll en la flojera. Llevo el timón cuando planifico.",
      situacion: "Del 23 al 25/11, pico de trabajo: el sistema colapsó.",
    },
  },
  centros: [
    { centro:"trabajo", situacion:"Se activa en los picos: decido por las expectativas y el miedo a no estar a la altura ante mi jefe." },
    { centro:"conyuge", situacion:"Sensibilidad de ánimo, no centro: cuidar la reactividad con poca energía." },
  ],
  principioAncla: "Hacerme cargo de lo que depende de mí",
  conclusion: "En lo personal me guío por principios. En el trabajo, sobre todo en los picos, se activa un centro en el trabajo: decido por las expectativas ajenas y el miedo a no estar a la altura. Hacia dónde: transparencia (plantar bandera) y hacerme cargo de lo que depende de mí.",
  decisiones: [
    { id:"lb2026q4-1", texto:"Conversación de transparencia con mi jefe: mostrar mi carga real y acordar prioridades (si entra algo, qué baja).",
      fecha:null, comoSeQueLaCumpli:"Salgo con 3 prioridades acordadas y un criterio para lo nuevo.", enMiCirculo:true, estado:"pendiente", historial:[] },
    { id:"lb2026q4-2", texto:"Acuerdo de desempeño con Mati: resultados esperados, directrices, recursos, rendición de cuentas y consecuencias.",
      fecha:null, comoSeQueLaCumpli:"Acuerdo conversado, con fecha de evaluación definida.", enMiCirculo:true, estado:"pendiente", historial:[] },
  ],
};

// ─── Hábito 2 · Misión familiar (con Flor) ─────────────────────────────
// Se revisa en familia dos veces por año: en la anual (Parte 2) y en la trimestral del Q2.
// El texto vive en config/contenido (misionFamiliar); el registro, en anual/{AAAA} y trimestre/{AAAA}-Q2.
// Las claves `v` se guardan en Firestore: no cambiarlas. Los textos sí.
export const MISION_FAMILIAR_TEXTOS = {
  titulo: "👨‍👩‍👧 Misión familiar (con Flor)",
  guiaUrl: "https://claude.ai/artifact/Bq1K91L4JeQrjAywbYAAUp",
  guiaLink: "Abrir la guía con Flor",
  vacia: "Todavía no la escribieron.",
  editar: "✏️ Editar la misión familiar",
  escribir: "✏️ Escribir la misión familiar",
  guardarTexto: "Guardar misión familiar",
  cancelar: "Cancelar",
  historialNota: "La versión actual queda en el historial.",
  versiones: "Versiones anteriores",
  hasta: "Hasta",
  guardada: "✓ Misión familiar actualizada.",
  laEstamosViviendo: "¿La estamos viviendo?",
  cambios: "¿Qué cambiamos?",
  cambiosPlaceholder: "Si todavía no la escribieron, dejá constancia de en qué quedaron.",
  meta: "Meta familiar para los próximos 6 meses",
  metaPlaceholder: "Una meta concreta, de los dos",
  check: "✅ La revisé con Flor",
  fecha: "Fecha de la revisión",
  ayuda: "Covey: revisarla dos veces por año. Sin participación no hay compromiso.",
  avisoIncompleto: "Falta revisar la misión familiar con Flor.",
};
export const VIVIENDO = [
  { v:"si",       t:"Sí" },
  { v:"a_medias", t:"A medias" },
  { v:"no",       t:"No" },
];

export const PREGUNTAS_H1 = [
  { id:"p1", label:"H1 — Foco", pregunta:"¿Puse mi energía en lo que puedo controlar?",         ayuda:"SÍ = me enfoqué en mi Círculo de Influencia. NO = gasté energía en preocupaciones fuera de mi control." },
  { id:"p2", label:"H1 — Lenguaje",  pregunta:"¿Usé lenguaje proactivo durante el día?",             ayuda:"SÍ = evité 'tengo que', 'no puedo', 'me hizo'. NO = caí en lenguaje reactivo." },
  { id:"p3", label:"H1 — Respuesta", pregunta:"¿Respondí desde mis valores en lugar de reaccionar?", ayuda:"SÍ = actué desde mis valores ante situaciones difíciles. NO = reaccioné automáticamente." },
];

export const PREGUNTA_H2 = {
  id:"p4", label:"H2 — Alineación",
  pregunta:"¿Lo que hice hoy estuvo alineado con la persona que quiero ser?",
  ayuda:"SÍ = mis acciones de hoy reflejan mi misión y roles. NO = el día fue tomado por urgencias ajenas a lo que importa.",
};

export const PREGUNTAS_SEMANA = [
  { id:"s1", pregunta:"¿Cuál fue el rol más descuidado esta semana?",                       placeholder:"Ej: Facundito — no generé momentos de conexión con Flo." },
  { id:"s2", pregunta:"¿Qué decisión tomé esta semana que estuvo alineada con mi misión?",  placeholder:"Ej: Prioricé el entreno aunque estaba cansado." },
  { id:"s3", pregunta:"¿Qué quiero hacer diferente la semana que viene?",                   placeholder:"Ej: Bloquear el miércoles para avanzar con Riglos." },
];

// Revisión semanal (formato 3): solo reflexión. La planificación vive en ClickUp + Google Calendar.
export const SEMANA_TEXTOS = {
  valoresTitulo: "Reflexión de la semana anterior",
  valoresPregunta: "¿Hasta qué punto mi semana tradujo mis valores y mi misión? ¿Qué aprendí?",
  valoresPlaceholder: "Cualitativo: sin números (el % de metas cumplidas sale de ClickUp).",
};
// Círculo de influencia: semana/{W}.reflexion.preocupaciones[].nivel.
// Las semanas viejas guardaban control: true | false | null (se mapea al leer, sin reescribir).
export const NIVELES_CONTROL = [
  { v:"directo",   t:"Control directo" },
  { v:"indirecto", t:"Control indirecto" },
  { v:"sin",       t:"Sin control" },
];
export const CONTROL_ANTERIOR = "En mi control (formato anterior)";
export const PROGRAMACION = {
  pregunta: "¿Ya cargué mis metas en ClickUp y bloqueé el tiempo en mi Google Calendar?",
  pendiente: "⚠ Pendiente: cargar las metas de la semana en ClickUp y bloquear el tiempo en Google Calendar",
};
// Afilar la sierra (Hábito 7): plan/{P}.sierra = { fisica, mental, social, espiritual }, una meta opcional cada una.
export const SIERRA = [
  { v:"fisica",     t:"Física" },
  { v:"mental",     t:"Mental" },
  { v:"social",     t:"Social/emocional" },
  { v:"espiritual", t:"Espiritual" },
];



// ─── Contenido editable (revisión anual) ───────────────────────────────
// Live bindings: quien importa MISION / ROLES ve siempre el valor vigente.
// ROLES = roles activos (planificación); ROLES_TODOS incluye los archivados
// (para nombrar roles en registros históricos).
export let MISION = MISION_BASE;
export let MISION_FAMILIAR = "";   // vacía hasta que la escriban con Flor
export let ROLES = ROLES_BASE;
export let ROLES_TODOS = ROLES_BASE;
export function aplicarContenido(cfg) {
  MISION = cfg?.mision || MISION_BASE;
  MISION_FAMILIAR = cfg?.misionFamiliar || "";
  ROLES_TODOS = cfg?.roles?.length ? cfg.roles : ROLES_BASE;
  ROLES = ROLES_TODOS.filter(r => !r.archivado);
}
export const nombreRol = (num) => ROLES_TODOS.find(r => r.num === num)?.nombre || `Rol ${num}`;
