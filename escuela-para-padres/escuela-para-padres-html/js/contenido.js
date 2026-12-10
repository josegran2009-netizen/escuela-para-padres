// Contenido del curso: los 4 módulos, sus secciones y las preguntas del examen.
// Para cambiar textos, preguntas o respuestas, edita este archivo.
// respuestaCorrecta / correcta: posición de la opción correcta, empezando en 0.
const MODULOS = [
  {
    "numero": 1,
    "titulo": "Comunicación en familia",
    "descripcion": "Herramientas para hablar y escuchar mejor a tu hijo o hija adolescente.",
    "secciones": [
      {
        "orden": 1,
        "titulo": "¿Por qué cuesta tanto comunicarnos en la adolescencia?",
        "contenido": "Durante la adolescencia el cerebro está en pleno desarrollo, especialmente las áreas relacionadas con el control de impulsos y la regulación emocional. Esto no significa que tu hijo o hija esté actuando mal a propósito: es parte natural de su crecimiento. Entender esto ayuda a bajar la tensión en casa y a construir puentes de comunicación en vez de muros.",
        "tip": "La próxima vez que una respuesta te parezca cortante, respira antes de reaccionar: probablemente no es personal, es parte de su desarrollo.",
        "preguntaReflexion": "¿En qué momento del día se te complica más comunicarte con tu hijo o hija? ¿Qué podrías cambiar en ese momento?",
        "checkRapido": {
          "pregunta": "El comportamiento impulsivo en la adolescencia se debe principalmente a…",
          "opciones": [
            "Falta de disciplina en casa",
            "El desarrollo natural del cerebro adolescente",
            "Mala influencia de amistades"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 2,
        "titulo": "Escucha activa: más que solo oír",
        "contenido": "Escuchar activamente significa prestar atención completa, sin interrumpir ni preparar la respuesta mientras la otra persona habla. Involucra mantener contacto visual, asentir, y reflejar lo que escuchaste antes de opinar. Practicar esto en casa hace que tu hijo o hija sienta que su punto de vista importa, incluso cuando no estés de acuerdo.",
        "tip": "Antes de responder, intenta repetir con tus palabras lo que entendiste: 'Entonces sientes que...'. Verás que la conversación cambia de tono.",
        "preguntaReflexion": "Piensa en tu última conversación difícil. ¿Escuchaste para entender o para responder?",
        "checkRapido": {
          "pregunta": "Un ejemplo de escucha activa es…",
          "opciones": [
            "Interrumpir para dar tu opinión de inmediato",
            "Reflejar lo que la otra persona dijo antes de opinar",
            "Cambiar el tema si no te gusta lo que escuchas"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 3,
        "titulo": "Momentos cotidianos para conectar",
        "contenido": "No siempre se necesita una 'gran conversación'. Compartir la mesa, un trayecto en coche o una actividad en común suelen abrir espacios de comunicación más naturales que sentarse a 'hablar en serio'. Aprovechar estos momentos reduce la presión y fortalece el vínculo poco a poco.",
        "tip": "Los trayectos en coche funcionan muy bien: no hay contacto visual directo, lo que baja la presión para hablar de temas incómodos.",
        "preguntaReflexion": "¿Qué momento cotidiano podrías aprovechar esta semana para conectar sin presión?",
        "checkRapido": {
          "pregunta": "¿Por qué funcionan bien las conversaciones informales (coche, mesa, etc.)?",
          "opciones": [
            "Porque bajan la presión de una 'conversación seria'",
            "Porque duran más tiempo",
            "Porque siempre llegan a una solución"
          ],
          "correcta": 0
        }
      },
      {
        "orden": 4,
        "titulo": "Cuando la conversación se vuelve difícil",
        "contenido": "Es normal que algunas conversaciones se tensen. Reconocer las propias emociones, hacer una pausa si es necesario, y volver al tema con calma suele dar mejores resultados que insistir en el momento de mayor tensión. El objetivo no es ganar la discusión, sino mantener abierta la relación.",
        "tip": "Frases como 'hablemos de esto en un rato, ahorita los dos estamos alterados' no son evasión: son una herramienta válida.",
        "preguntaReflexion": "¿Cómo sueles reaccionar cuando una conversación con tu hijo o hija se tensa?",
        "checkRapido": {
          "pregunta": "¿Cuál es el objetivo principal al manejar una conversación tensa?",
          "opciones": [
            "Ganar la discusión",
            "Mantener abierta la relación",
            "Terminar la conversación lo antes posible"
          ],
          "correcta": 1
        }
      }
    ],
    "preguntas": [
      {
        "texto": "El comportamiento impulsivo en la adolescencia se debe principalmente a…",
        "opciones": [
          "Falta de disciplina en casa",
          "El desarrollo natural del cerebro adolescente",
          "Mala influencia de amistades",
          "Falta de reglas claras"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "La escucha activa implica principalmente…",
        "opciones": [
          "Preparar tu respuesta mientras el otro habla",
          "Reflejar lo que escuchaste antes de opinar",
          "Estar de acuerdo con todo",
          "Hablar más que la otra persona"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "¿Por qué los trayectos en coche facilitan hablar de temas incómodos?",
        "opciones": [
          "Porque no hay contacto visual directo",
          "Porque duran más tiempo",
          "Porque siempre hay música",
          "Porque no hay otra opción"
        ],
        "respuestaCorrecta": 0
      },
      {
        "texto": "Cuando una conversación se tensa, lo más recomendable es…",
        "opciones": [
          "Insistir hasta resolverlo en ese momento",
          "Hacer una pausa y retomar con calma",
          "Evitar el tema para siempre",
          "Subir el tono para que entienda"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "El objetivo principal de una conversación difícil con tu hijo o hija es…",
        "opciones": [
          "Ganar la discusión",
          "Mantener abierta la relación",
          "Demostrar que tienes la razón",
          "Terminarla lo antes posible"
        ],
        "respuestaCorrecta": 1
      }
    ]
  },
  {
    "numero": 2,
    "titulo": "Límites y disciplina positiva",
    "descripcion": "Cómo poner reglas claras sin dañar la relación con tu hijo o hija.",
    "secciones": [
      {
        "orden": 1,
        "titulo": "¿Qué es la disciplina positiva?",
        "contenido": "La disciplina positiva busca enseñar y corregir sin recurrir a castigos que generen miedo o resentimiento. Se basa en el respeto mutuo: firme en las expectativas, pero amable en la forma de comunicarlas.",
        "tip": "Firme y amable no son opuestos: puedes sostener una regla sin gritar ni humillar.",
        "preguntaReflexion": "¿Tus reglas actuales se sienten firmes y respetuosas, o más bien impuestas por miedo?",
        "checkRapido": {
          "pregunta": "La disciplina positiva se basa principalmente en…",
          "opciones": [
            "El miedo al castigo",
            "El respeto mutuo",
            "La obediencia sin explicación"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 2,
        "titulo": "Reglas claras y consistentes",
        "contenido": "Los límites funcionan mejor cuando son pocos, claros y se aplican de manera consistente. Explicar el 'por qué' detrás de una regla ayuda a que los adolescentes la comprendan en vez de solo obedecerla por obligación.",
        "tip": "Menos reglas, mejor aplicadas, funcionan más que muchas reglas que no se sostienen siempre.",
        "preguntaReflexion": "¿Hay alguna regla en casa que apliques distinto según el día? ¿Por qué crees que pasa?",
        "checkRapido": {
          "pregunta": "¿Qué hace que un límite sea efectivo?",
          "opciones": [
            "Que sea consistente",
            "Que cambie según el humor del día",
            "Que no se explique"
          ],
          "correcta": 0
        }
      },
      {
        "orden": 3,
        "titulo": "Consecuencias en vez de castigos",
        "contenido": "Una consecuencia lógica está relacionada directamente con la conducta (por ejemplo, perder el uso del coche por no avisar dónde se está). Esto enseña responsabilidad de una forma distinta a un castigo arbitrario.",
        "tip": "Antes de aplicar una consecuencia, pregúntate: '¿esto está relacionado con lo que pasó?'",
        "preguntaReflexion": "Piensa en la última consecuencia que aplicaste. ¿Estaba relacionada con la conducta o fue un castigo general?",
        "checkRapido": {
          "pregunta": "Una consecuencia lógica se diferencia de un castigo porque…",
          "opciones": [
            "Es más severa",
            "Está directamente relacionada con la conducta",
            "La decide el adolescente"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 4,
        "titulo": "Negociar sin perder autoridad",
        "contenido": "Dar espacio para negociar ciertos límites (horarios, actividades) enseña a los adolescentes a argumentar y asumir acuerdos, sin que esto signifique ceder en las reglas realmente importantes para su seguridad.",
        "tip": "Negociar el horario de una fiesta no es lo mismo que negociar una regla de seguridad; distíguelos con claridad.",
        "preguntaReflexion": "¿Qué límites estarías dispuesto/a a negociar, y cuáles no negociarías bajo ninguna circunstancia?",
        "checkRapido": {
          "pregunta": "Negociar ciertos límites con un adolescente ayuda principalmente a…",
          "opciones": [
            "Que aprenda a argumentar y asumir acuerdos",
            "Evitar poner reglas por completo",
            "Que gane siempre la discusión"
          ],
          "correcta": 0
        }
      }
    ],
    "preguntas": [
      {
        "texto": "La disciplina positiva se basa principalmente en…",
        "opciones": [
          "El miedo al castigo",
          "El respeto mutuo",
          "La obediencia sin explicación",
          "Ceder siempre para evitar conflicto"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "¿Qué hace que un límite sea efectivo?",
        "opciones": [
          "Que sea consistente",
          "Que cambie según el humor del día",
          "Que no se explique nunca",
          "Que sea impuesto sin diálogo"
        ],
        "respuestaCorrecta": 0
      },
      {
        "texto": "Una consecuencia lógica se diferencia de un castigo porque…",
        "opciones": [
          "Es más severa",
          "Está directamente relacionada con la conducta",
          "La decide el adolescente",
          "Se aplica sin explicación"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "Negociar ciertos límites con un adolescente ayuda principalmente a…",
        "opciones": [
          "Que aprenda a argumentar y asumir acuerdos",
          "Evitar poner reglas por completo",
          "Que gane siempre la discusión",
          "Que deje de cuestionar todo"
        ],
        "respuestaCorrecta": 0
      },
      {
        "texto": "¿Cuál de estas reglas normalmente NO conviene negociar?",
        "opciones": [
          "El horario de una fiesta",
          "Una regla de seguridad",
          "La hora de dormir un fin de semana",
          "El día de salida con amigos"
        ],
        "respuestaCorrecta": 1
      }
    ]
  },
  {
    "numero": 3,
    "titulo": "Acompañamiento emocional",
    "descripcion": "Cómo apoyar a tu hijo o hija cuando enfrenta estrés, ansiedad o tristeza.",
    "secciones": [
      {
        "orden": 1,
        "titulo": "Reconocer las señales",
        "contenido": "Cambios en el sueño, el apetito, el ánimo o el rendimiento escolar pueden ser señales de que algo está afectando emocionalmente a tu hijo o hija. Prestar atención sin alarmarse es el primer paso para poder acompañar.",
        "tip": "No busques una sola señal aislada; presta atención a patrones que se repiten por varias semanas.",
        "preguntaReflexion": "¿Has notado algún cambio reciente en el sueño, apetito o ánimo de tu hijo o hija?",
        "checkRapido": {
          "pregunta": "¿Qué tipo de cambio es más útil observar en la salud emocional de un adolescente?",
          "opciones": [
            "Un mal día aislado",
            "Patrones que se repiten por semanas",
            "Un comentario negativo puntual"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 2,
        "titulo": "Validar antes de resolver",
        "contenido": "Cuando un adolescente comparte un problema, muchas veces busca sentirse escuchado antes que recibir una solución inmediata. Frases como 'entiendo que esto te frustre' abren más la conversación que saltar directo a los consejos.",
        "tip": "Antes de dar un consejo, prueba preguntar: '¿quieres que te ayude a resolverlo, o solo necesitas contármelo?'",
        "preguntaReflexion": "¿Tiendes a saltar directo a dar soluciones? ¿Cómo reacciona tu hijo o hija cuando lo haces?",
        "checkRapido": {
          "pregunta": "Validar una emoción significa…",
          "opciones": [
            "Estar de acuerdo con todo lo que dice",
            "Reconocer lo que siente antes de dar soluciones",
            "Ignorar el problema hasta que se calme"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 3,
        "titulo": "Manejo del estrés académico",
        "contenido": "La presión escolar es una fuente común de ansiedad en el bachillerato. Ayudar a organizar el tiempo, normalizar el error como parte del aprendizaje, y evitar comparaciones con otros hijos o compañeros reduce esta presión.",
        "tip": "Evita comparar calificaciones con hermanos o compañeros, incluso 'en broma': suele pesar más de lo que parece.",
        "preguntaReflexion": "¿Cómo reacciona tu hijo o hija cuando saca una calificación baja? ¿Cómo reaccionas tú?",
        "checkRapido": {
          "pregunta": "¿Qué ayuda a reducir la presión académica en casa?",
          "opciones": [
            "Comparar resultados con otros compañeros",
            "Normalizar el error como parte de aprender",
            "Exigir siempre calificaciones perfectas"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 4,
        "titulo": "Cuándo buscar ayuda profesional",
        "contenido": "Si las señales de malestar emocional persisten por varias semanas o afectan claramente la vida diaria, buscar apoyo con un profesional de salud mental es una decisión responsable, no un signo de fracaso como familia.",
        "tip": "Buscar ayuda profesional a tiempo suele evitar que una dificultad se agrave; no es necesario esperar una 'crisis' para hacerlo.",
        "preguntaReflexion": "¿Sabes a dónde acudir si tu hijo o hija necesitara apoyo psicológico? Si no, ¿qué podrías investigar esta semana?",
        "checkRapido": {
          "pregunta": "Buscar ayuda profesional cuando hay señales persistentes es…",
          "opciones": [
            "Un signo de fracaso familiar",
            "Una decisión responsable",
            "Solo necesario en emergencias"
          ],
          "correcta": 1
        }
      }
    ],
    "preguntas": [
      {
        "texto": "¿Qué tipo de cambio es más útil observar en la salud emocional de un adolescente?",
        "opciones": [
          "Un mal día aislado",
          "Patrones que se repiten por semanas",
          "Un comentario negativo puntual",
          "Un cambio de look"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "Validar una emoción significa…",
        "opciones": [
          "Estar de acuerdo con todo lo que dice",
          "Reconocer lo que siente antes de dar soluciones",
          "Ignorar el problema hasta que se calme",
          "Minimizar lo que siente"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "¿Qué ayuda a reducir la presión académica en casa?",
        "opciones": [
          "Comparar resultados con otros compañeros",
          "Normalizar el error como parte de aprender",
          "Exigir siempre calificaciones perfectas",
          "Castigar cada calificación baja"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "Buscar ayuda profesional cuando hay señales persistentes es…",
        "opciones": [
          "Un signo de fracaso familiar",
          "Una decisión responsable",
          "Solo necesario en emergencias graves",
          "Algo que hay que evitar"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "Antes de dar consejos, suele ayudar preguntar…",
        "opciones": [
          "'¿Por qué actúas así?'",
          "'¿Quieres ayuda para resolverlo o solo contármelo?'",
          "'¿Ya se te va a pasar?'",
          "Nada, es mejor dar el consejo directo"
        ],
        "respuestaCorrecta": 1
      }
    ]
  },
  {
    "numero": 4,
    "titulo": "Proyecto de vida y adolescencia",
    "descripcion": "Cómo acompañar a tu hijo o hija a pensar en su futuro sin imponerlo.",
    "secciones": [
      {
        "orden": 1,
        "titulo": "¿Qué es un proyecto de vida?",
        "contenido": "Un proyecto de vida es la forma en que una persona empieza a imaginar su futuro: estudios, trabajo, relaciones y valores. En el bachillerato, muchos adolescentes empiezan a explorar estas preguntas por primera vez de forma consciente.",
        "tip": "No se trata de tener todo resuelto, sino de empezar a hacerse las preguntas correctas.",
        "preguntaReflexion": "¿Qué preguntas sobre el futuro ha compartido contigo tu hijo o hija últimamente, si acaso alguna?",
        "checkRapido": {
          "pregunta": "Un proyecto de vida incluye principalmente…",
          "opciones": [
            "Solo la carrera que se va a estudiar",
            "Estudios, trabajo, relaciones y valores",
            "Únicamente el primer empleo"
          ],
          "correcta": 1
        }
      },
      {
        "orden": 2,
        "titulo": "Acompañar sin imponer",
        "contenido": "Compartir la propia experiencia es valioso, pero es importante distinguir entre orientar y decidir por el hijo o hija. Las decisiones vividas como propias suelen sostenerse mejor en el tiempo que las impuestas.",
        "tip": "Antes de dar tu opinión sobre su futuro, pregunta primero: '¿tú qué piensas?'",
        "preguntaReflexion": "¿Alguna vez has decidido algo importante 'por' tu hijo o hija en vez de 'con' él o ella?",
        "checkRapido": {
          "pregunta": "Las decisiones que un adolescente vive como propias suelen…",
          "opciones": [
            "Sostenerse mejor con el tiempo",
            "Abandonarse más rápido",
            "Depender siempre del padre/madre"
          ],
          "correcta": 0
        }
      },
      {
        "orden": 3,
        "titulo": "Explorar opciones sin presión",
        "contenido": "Visitar universidades, hablar con profesionales de distintas áreas o probar actividades nuevas ayuda a que el adolescente descubra intereses reales, en vez de elegir solo por presión familiar o social.",
        "tip": "Una plática informal con alguien que ya ejerce una carrera suele decir más que un folleto universitario.",
        "preguntaReflexion": "¿Qué actividad o plática podrías organizar para que tu hijo o hija explore una opción de futuro?",
        "checkRapido": {
          "pregunta": "Explorar opciones de carrera sin presión ayuda a…",
          "opciones": [
            "Descubrir intereses reales",
            "Decidir más rápido sin pensarlo",
            "Evitar el tema hasta el último año"
          ],
          "correcta": 0
        }
      },
      {
        "orden": 4,
        "titulo": "La incertidumbre también es parte del proceso",
        "contenido": "No tener claridad total sobre el futuro a los 16 o 17 años es completamente normal. Transmitir esa tranquilidad, en vez de exigir certeza inmediata, ayuda a reducir la ansiedad ante esta etapa de decisiones.",
        "tip": "Frases como 'está bien no saberlo todavía' pueden aliviar más presión de la que imaginas.",
        "preguntaReflexion": "¿Cómo reaccionas cuando tu hijo o hija dice 'no sé qué quiero estudiar'?",
        "checkRapido": {
          "pregunta": "No tener claridad sobre el futuro a los 16-17 años es…",
          "opciones": [
            "Un problema que hay que resolver ya",
            "Completamente normal",
            "Señal de falta de esfuerzo"
          ],
          "correcta": 1
        }
      }
    ],
    "preguntas": [
      {
        "texto": "Un proyecto de vida incluye principalmente…",
        "opciones": [
          "Solo la carrera que se va a estudiar",
          "Estudios, trabajo, relaciones y valores",
          "Únicamente el primer empleo",
          "Solo el aspecto económico"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "Las decisiones que un adolescente vive como propias suelen…",
        "opciones": [
          "Sostenerse mejor con el tiempo",
          "Abandonarse más rápido",
          "Depender siempre del padre/madre",
          "Ser siempre equivocadas"
        ],
        "respuestaCorrecta": 0
      },
      {
        "texto": "Explorar opciones de carrera sin presión ayuda principalmente a…",
        "opciones": [
          "Descubrir intereses reales",
          "Decidir más rápido sin pensarlo",
          "Evitar el tema hasta el último año",
          "Copiar la decisión de un amigo"
        ],
        "respuestaCorrecta": 0
      },
      {
        "texto": "No tener claridad sobre el futuro a los 16-17 años es…",
        "opciones": [
          "Un problema que hay que resolver ya",
          "Completamente normal",
          "Señal de falta de esfuerzo",
          "Algo que solo les pasa a unos pocos"
        ],
        "respuestaCorrecta": 1
      },
      {
        "texto": "Acompañar 'sin imponer' significa principalmente…",
        "opciones": [
          "No opinar nunca",
          "Orientar sin decidir por el hijo o hija",
          "Dejar que decida solo, sin apoyo",
          "Elegir tú la mejor opción"
        ],
        "respuestaCorrecta": 1
      }
    ]
  }
];
