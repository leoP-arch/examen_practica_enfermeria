// script.js
const questionDB = [
    {
        "id": 1,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.1 de la NOM-019 respecto a 'cuidado', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "acción encaminada a hacer por alguien lo que no puede hacer por sí sola con respecto a sus necesidades básicas, incluye explicación para mejorar la salud y facilitar expresión de sentimientos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "acción encaminada a hacer por alguien lo que no puede hacer por sí sola con respecto a sus necesidades básicas, incluye explicación para mejorar la salud y facilitar expresión de sentimientos."
        ]
    },
    {
        "id": 2,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.2 de la NOM-019 respecto a 'cuidados de alta complejidad', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "requiere atención especializada, individualizado, se apoya en equipos biomédicos de tecnología avanzada.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "requiere atención especializada, individualizado, se apoya en equipos biomédicos de tecnología avanzada."
        ]
    },
    {
        "id": 3,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.3 de la NOM-019 respecto a 'cuidados de baja complejidad', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "paciente en estado de alerta y hemodinámicamente estable, riesgo vital mínimo, enfocado a necesidades básicas.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "paciente en estado de alerta y hemodinámicamente estable, riesgo vital mínimo, enfocado a necesidades básicas."
        ]
    },
    {
        "id": 4,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.4 de la NOM-019 respecto a 'cuidados de mediana complejidad', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "proceso mórbido que no requiere alta tecnología, se relaciona con el grado de dependencia.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "proceso mórbido que no requiere alta tecnología, se relaciona con el grado de dependencia."
        ]
    },
    {
        "id": 5,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.5 de la NOM-019 respecto a 'diagnóstico de enfermería', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "juicio clínico sobre las respuestas de la persona ante procesos vitales reales o potenciales.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "juicio clínico sobre las respuestas de la persona ante procesos vitales reales o potenciales."
        ]
    },
    {
        "id": 6,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.6 de la NOM-019 respecto a 'enfermera(o)', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "concluido estudios de nivel superior, expedida cédula con efectos de patente.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "concluido estudios de nivel superior, expedida cédula con efectos de patente."
        ]
    },
    {
        "id": 7,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.7.1 de la NOM-019 respecto a 'intervenciones dependientes', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "actividades realizadas por prescripción de otro profesional de la salud en el tratamiento.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "actividades realizadas por prescripción de otro profesional de la salud en el tratamiento."
        ]
    },
    {
        "id": 8,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.7.2 de la NOM-019 respecto a 'intervenciones independientes', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "dirigidas a la atención de las respuestas humanas, legalmente autorizado sin prescripción médica.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "dirigidas a la atención de las respuestas humanas, legalmente autorizado sin prescripción médica."
        ]
    },
    {
        "id": 9,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.7.3 de la NOM-019 respecto a 'intervenciones interdependientes', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "llevadas a cabo junto a otros miembros del equipo de salud (multidisciplinarias).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "llevadas a cabo junto a otros miembros del equipo de salud (multidisciplinarias)."
        ]
    },
    {
        "id": 10,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.8 de la NOM-019 respecto a 'función administrativa', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "gestionar los recursos materiales, científicos y técnicos para otorgar los cuidados.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "gestionar los recursos materiales, científicos y técnicos para otorgar los cuidados."
        ]
    },
    {
        "id": 11,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.9 de la NOM-019 respecto a 'función asistencial', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "cuidado directo o indirecto de las personas, familias o comunidades.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "cuidado directo o indirecto de las personas, familias o comunidades."
        ]
    },
    {
        "id": 12,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.10 de la NOM-019 respecto a 'función de investigación', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "aplicar método científico para producción, reafirmación y validación del conocimiento.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "aplicar método científico para producción, reafirmación y validación del conocimiento."
        ]
    },
    {
        "id": 13,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.11 de la NOM-019 respecto a 'función docente', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "educación para la salud, educación continua y formación de recursos humanos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "educación para la salud, educación continua y formación de recursos humanos."
        ]
    },
    {
        "id": 14,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.13.1 de la NOM-019 respecto a 'enfermera general', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "título de licenciatura en enfermería y cédula profesional.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "título de licenciatura en enfermería y cédula profesional."
        ]
    },
    {
        "id": 15,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.13.2 de la NOM-019 respecto a 'enfermera especialista', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "licenciado más diploma de especialización y cédula de especialidad.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "licenciado más diploma de especialización y cédula de especialidad."
        ]
    },
    {
        "id": 16,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.13.3 de la NOM-019 respecto a 'enfermera con maestría', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "grado de maestría, cédula de maestría.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "grado de maestría, cédula de maestría."
        ]
    },
    {
        "id": 17,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.13.4 de la NOM-019 respecto a 'enfermera con doctorado', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "grado de doctorado, cédula de doctorado.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "grado de doctorado, cédula de doctorado."
        ]
    },
    {
        "id": 18,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.14.1 de la NOM-019 respecto a 'técnico en enfermería', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "estudios de tipo medio superior (técnico) y cédula.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "estudios de tipo medio superior (técnico) y cédula."
        ]
    },
    {
        "id": 19,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.14.2 de la NOM-019 respecto a 'técnico especializado', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "estudios medio superior más diploma de especialidad.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "estudios medio superior más diploma de especialidad."
        ]
    },
    {
        "id": 20,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.15.1 de la NOM-019 respecto a 'auxiliar de enfermería', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "constancia de conclusión de curso de duración mínima de un año.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "constancia de conclusión de curso de duración mínima de un año."
        ]
    },
    {
        "id": 21,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.15.2 de la NOM-019 respecto a 'estudiante de enfermería', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "en proceso de formación en nivel medio superior o superior.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "en proceso de formación en nivel medio superior o superior."
        ]
    },
    {
        "id": 22,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.15.3 de la NOM-019 respecto a 'pasante de enfermería', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "cumplido créditos académicos, cuenta con constancia de adscripción de la Secretaría de Salud.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "cumplido créditos académicos, cuenta con constancia de adscripción de la Secretaría de Salud."
        ]
    },
    {
        "id": 23,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 4.17 de la NOM-019 respecto a 'proceso de atención de enfermería', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "herramienta metodológica, cinco etapas: valoración, diagnóstico, planeación, ejecución y evaluación.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "herramienta metodológica, cinco etapas: valoración, diagnóstico, planeación, ejecución y evaluación."
        ]
    },
    {
        "id": 24,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 5.2 de la NOM-019 respecto a 'límites de complejidad', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "actividades no son limitativas para mayor grado académico, pero sí limitativas para quienes no tienen el grado mínimo.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "actividades no son limitativas para mayor grado académico, pero sí limitativas para quienes no tienen el grado mínimo."
        ]
    },
    {
        "id": 25,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 5.4 de la NOM-019 respecto a 'estudios en el extranjero', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "deberán contar con el documento de revalidación emitido por autoridad competente.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "deberán contar con el documento de revalidación emitido por autoridad competente."
        ]
    },
    {
        "id": 26,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 5.7.1 de la NOM-019 respecto a 'certificación', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "procurar que el personal cuente con certificación vigente por organismos colegiados idóneos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "procurar que el personal cuente con certificación vigente por organismos colegiados idóneos."
        ]
    },
    {
        "id": 27,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 5.7.2 de la NOM-019 respecto a 'inducción al puesto', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "dar inducción a todo personal de nuevo ingreso o sujeto a movimiento.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "dar inducción a todo personal de nuevo ingreso o sujeto a movimiento."
        ]
    },
    {
        "id": 28,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 5.7.3 de la NOM-019 respecto a 'funciones fuera de competencia', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "evitar emplear fuera de competencia salvo urgencia, a título provisional, con experiencia y supervisión.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "evitar emplear fuera de competencia salvo urgencia, a título provisional, con experiencia y supervisión."
        ]
    },
    {
        "id": 29,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 5.8.1 de la NOM-019 respecto a 'verificación de equipo', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "verificar oportunamente existencia y funcionamiento óptimo del equipo y reportar fallas.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "verificar oportunamente existencia y funcionamiento óptimo del equipo y reportar fallas."
        ]
    },
    {
        "id": 30,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 6.1 de la NOM-019 respecto a 'actividades de higiene y preparación', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "corresponden preferentemente al personal no profesional, cuidados de baja complejidad delegados.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "corresponden preferentemente al personal no profesional, cuidados de baja complejidad delegados."
        ]
    },
    {
        "id": 31,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 6.2 de la NOM-019 respecto a 'técnicos hospitalarios y comunitarios', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "cuidados de mediana complejidad, acciones interdependientes e independientes (asistencial).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "cuidados de mediana complejidad, acciones interdependientes e independientes (asistencial)."
        ]
    },
    {
        "id": 32,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 6.3 de la NOM-019 respecto a 'técnicos especializados', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "cuidados de mediana complejidad determinados en el plan terapéutico.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "cuidados de mediana complejidad determinados en el plan terapéutico."
        ]
    },
    {
        "id": 33,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 6.4 de la NOM-019 respecto a 'licenciado en enfermería', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "predominio de acciones independientes del PAE, valora, ejecuta y evalúa. Investiga a nivel operativo.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "predominio de acciones independientes del PAE, valora, ejecuta y evalúa. Investiga a nivel operativo."
        ]
    },
    {
        "id": 34,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 6.5 de la NOM-019 respecto a 'posgrado (especialidad)', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "cuidados de alta complejidad del plan interdisciplinario. Modelos innovadores.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "cuidados de alta complejidad del plan interdisciplinario. Modelos innovadores."
        ]
    },
    {
        "id": 35,
        "section": "Sección I: Marco Normativo (NOM-019-SSA3-2013)",
        "question": "De acuerdo al apartado 6.6 de la NOM-019 respecto a 'maestría (roles)', ¿cuál de las siguientes afirmaciones describe de forma precisa su fundamentación legal/conceptual?",
        "correct": "educador, investigador, consultor o asesor en temas clínicos, bioéticos o legales.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "educador, investigador, consultor o asesor en temas clínicos, bioéticos o legales."
        ]
    },
    {
        "id": 36,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Contexto histórico' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Nació en Florence, Italia, el 12 de mayo de 1820, hija de William y Frances.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Nació en Florence, Italia, el 12 de mayo de 1820, hija de William y Frances."
        ]
    },
    {
        "id": 37,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Llamado divino' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "En 1837, a los 16 años, manifestó haber recibido un mensaje de Dios para 'servir a los demás'.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "En 1837, a los 16 años, manifestó haber recibido un mensaje de Dios para 'servir a los demás'."
        ]
    },
    {
        "id": 38,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Formación en Kaiserswerth' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "En 1850 visitó la comunidad luterana en Alemania, recibiendo un entrenamiento médico de 4 meses.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "En 1850 visitó la comunidad luterana en Alemania, recibiendo un entrenamiento médico de 4 meses."
        ]
    },
    {
        "id": 39,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Hospital en Scutari' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "A mediados de 1854, viajó con 38 mujeres a Crimea al cuartel de Selimiye en Scutari (Estambul).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "A mediados de 1854, viajó con 38 mujeres a Crimea al cuartel de Selimiye en Scutari (Estambul)."
        ]
    },
    {
        "id": 40,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Impacto epidemiológico' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Sus intervenciones redujeron la mortalidad en los hospitales de campaña del 42% al 2%.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Sus intervenciones redujeron la mortalidad en los hospitales de campaña del 42% al 2%."
        ]
    },
    {
        "id": 41,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Estadística visual' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Desarrolló el diagrama de la Rosa (Rose Diagrams) para explicar las tasas de mortalidad y fundamentar su informe a la Reina.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Desarrolló el diagrama de la Rosa (Rose Diagrams) para explicar las tasas de mortalidad y fundamentar su informe a la Reina."
        ]
    },
    {
        "id": 42,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Educación formal' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "En 1860 inauguró la primera Escuela de Enfermería Laica en el Hospital Santo Tomás.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "En 1860 inauguró la primera Escuela de Enfermería Laica en el Hospital Santo Tomás."
        ]
    },
    {
        "id": 43,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Legado escrito' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Escribió 'Notas de enfermería, que es y que no es' y 'Notas de Hospitales', detallando el control ambiental.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Escribió 'Notas de enfermería, que es y que no es' y 'Notas de Hospitales', detallando el control ambiental."
        ]
    },
    {
        "id": 44,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Reconocimiento en estadística' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Fue la primera mujer en ser aceptada en la Real Asociación Estadística Británica.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Fue la primera mujer en ser aceptada en la Real Asociación Estadística Británica."
        ]
    },
    {
        "id": 45,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Concepto paraguas' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "El ambiente es el concepto central de su teoría, ya que creía que facilitaba la curación natural.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "El ambiente es el concepto central de su teoría, ya que creía que facilitaba la curación natural."
        ]
    },
    {
        "id": 46,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Ventilación' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Mantener el aire limpio y en movimiento para prevenir infecciones y favorecer la respiración.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Mantener el aire limpio y en movimiento para prevenir infecciones y favorecer la respiración."
        ]
    },
    {
        "id": 47,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Calentamiento' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Asegurar que el paciente esté protegido del frío manteniendo una temperatura adecuada.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Asegurar que el paciente esté protegido del frío manteniendo una temperatura adecuada."
        ]
    },
    {
        "id": 48,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Luz' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Exposición a la luz natural suficiente, crucial para el bienestar físico y psicológico.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Exposición a la luz natural suficiente, crucial para el bienestar físico y psicológico."
        ]
    },
    {
        "id": 49,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Ruido' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Reducir ruidos innecesarios, creando un entorno tranquilo propicio para el descanso y recuperación.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Reducir ruidos innecesarios, creando un entorno tranquilo propicio para el descanso y recuperación."
        ]
    },
    {
        "id": 50,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Limpieza del área' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Eliminar la suciedad y contaminantes biológicos de la sala para frenar patógenos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Eliminar la suciedad y contaminantes biológicos de la sala para frenar patógenos."
        ]
    },
    {
        "id": 51,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Salud de las viviendas' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Las habitaciones deben construirse pensando en flujos de aire y salubridad desde sus cimientos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Las habitaciones deben construirse pensando en flujos de aire y salubridad desde sus cimientos."
        ]
    },
    {
        "id": 52,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Cama y ropa' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Renovar y mantener impecable la lencería para evitar la retención de humedad y miasmas.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Renovar y mantener impecable la lencería para evitar la retención de humedad y miasmas."
        ]
    },
    {
        "id": 53,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Higiene personal' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Mantener limpios los poros de la piel del paciente para ayudar al cuerpo en la excreción.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Mantener limpios los poros de la piel del paciente para ayudar al cuerpo en la excreción."
        ]
    },
    {
        "id": 54,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Variedad' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Evitar el tedio mediante estímulos visuales, cambio de posición y alimentación variada y nutritiva.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Evitar el tedio mediante estímulos visuales, cambio de posición y alimentación variada y nutritiva."
        ]
    },
    {
        "id": 55,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Principio: Esperanza y consejo' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Proporcionar apoyo emocional, pero abstenerse de brindar falsas esperanzas que depriman al paciente.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Proporcionar apoyo emocional, pero abstenerse de brindar falsas esperanzas que depriman al paciente."
        ]
    },
    {
        "id": 56,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Impacto en COVID-19' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Estrategias de ventilación, higiene de manos y aislamiento reivindicaron sus principios ambientales básicos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Estrategias de ventilación, higiene de manos y aislamiento reivindicaron sus principios ambientales básicos."
        ]
    },
    {
        "id": 57,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Visión holística' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Concebía al paciente no como un diagnóstico, sino como un ser influenciado por lo físico y lo psicológico.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Concebía al paciente no como un diagnóstico, sino como un ser influenciado por lo físico y lo psicológico."
        ]
    },
    {
        "id": 58,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Cruz Roja Británica' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "En 1870 influyó en su creación y Henri Dunant reconoció su labor en Crimea como inspiración fundamental.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "En 1870 influyó en su creación y Henri Dunant reconoció su labor en Crimea como inspiración fundamental."
        ]
    },
    {
        "id": 59,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Influencia paterna' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Su padre asumió su educación en historia, filosofía, matemáticas y griego, disciplinas inusuales para la mujer de su época.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Su padre asumió su educación en historia, filosofía, matemáticas y griego, disciplinas inusuales para la mujer de su época."
        ]
    },
    {
        "id": 60,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Oposición familiar' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Su interés en la enfermería provocó rechazo inicial por ser considerado impropio para una dama aristócrata.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Su interés en la enfermería provocó rechazo inicial por ser considerado impropio para una dama aristócrata."
        ]
    },
    {
        "id": 61,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Primera publicación' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "En 1851 publicó de forma anónima sus experiencias en la Institución de Kaiserswerth del Rin.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "En 1851 publicó de forma anónima sus experiencias en la Institución de Kaiserswerth del Rin."
        ]
    },
    {
        "id": 62,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Miasmas vs Gérmenes' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Aunque previa a la teoría de los gérmenes de Pasteur, sus controles empíricos lograron frenar brotes epidémicos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Aunque previa a la teoría de los gérmenes de Pasteur, sus controles empíricos lograron frenar brotes epidémicos."
        ]
    },
    {
        "id": 63,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Gestión de cloacas' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Identificó la inadecuada disposición de desechos como causa de tifus y disentería, más letales que la guerra misma.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Identificó la inadecuada disposición de desechos como causa de tifus y disentería, más letales que la guerra misma."
        ]
    },
    {
        "id": 64,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'La dama de la lámpara' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Nombrada así por el periódico The Times (1855) por sus rondas nocturnas observando a los heridos postrados.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Nombrada así por el periódico The Times (1855) por sus rondas nocturnas observando a los heridos postrados."
        ]
    },
    {
        "id": 65,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Reconocimiento de la Corona' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "En 1883 recibió la Real Cruz Roja y en 1907 la Orden de Mérito (primera mujer).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "En 1883 recibió la Real Cruz Roja y en 1907 la Orden de Mérito (primera mujer)."
        ]
    },
    {
        "id": 66,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Muerte y entierro' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Murió en 1910 a los 90 años; su familia rechazó Westminster para enterrarla en Hampshire.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Murió en 1910 a los 90 años; su familia rechazó Westminster para enterrarla en Hampshire."
        ]
    },
    {
        "id": 67,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Enfermedad crónica' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Padeció Síndrome de fatiga Crónica y por ello el 12 de mayo también conmemora esta patología.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Padeció Síndrome de fatiga Crónica y por ello el 12 de mayo también conmemora esta patología."
        ]
    },
    {
        "id": 68,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Primeras egresadas' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Las enfermeras de su escuela en el St. Thomas egresaron en 1865 y expandieron el modelo a nivel mundial.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Las enfermeras de su escuela en el St. Thomas egresaron en 1865 y expandieron el modelo a nivel mundial."
        ]
    },
    {
        "id": 69,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'Impacto en Argentina' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "En 1889, cuatro egresadas del St. Thomas llegaron a Buenos Aires para instaurar su modelo curricular.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "En 1889, cuatro egresadas del St. Thomas llegaron a Buenos Aires para instaurar su modelo curricular."
        ]
    },
    {
        "id": 70,
        "section": "Sección II: Teoría del Entorno e Historia de Florence Nightingale",
        "question": "Analizando el contexto de 'OMS 2020' en la biografía y teoría de Nightingale, ¿cuál es el hecho o fundamento principal asociado a este elemento?",
        "correct": "Nombrado Año de la Enfermera en honor al bicentenario de su nacimiento, reconociendo el papel vital de la profesión.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Nombrado Año de la Enfermera en honor al bicentenario de su nacimiento, reconociendo el papel vital de la profesión."
        ]
    },
    {
        "id": 71,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Enfoque integral y sistémico', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Entiende el cuidado como un fenómeno complejo compuesto por sus partes para modificar la conducta o resultados.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Entiende el cuidado como un fenómeno complejo compuesto por sus partes para modificar la conducta o resultados."
        ]
    },
    {
        "id": 72,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Metaparadigma de Enfermería', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Son cuatro conceptos globales (cuidado, salud, persona, entorno) abstractos, neutrales y universales.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Son cuatro conceptos globales (cuidado, salud, persona, entorno) abstractos, neutrales y universales."
        ]
    },
    {
        "id": 73,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Concepto: Cuidado/Enfermería', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Requiere interacción, afecto, ética (principio de no maleficencia), abarca autonomía y colaboración.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Requiere interacción, afecto, ética (principio de no maleficencia), abarca autonomía y colaboración."
        ]
    },
    {
        "id": 74,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Concepto: Salud', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "OMS 1946: completo estado de bienestar (físico, mental, social), aprovechando al máximo las energías.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "OMS 1946: completo estado de bienestar (físico, mental, social), aprovechando al máximo las energías."
        ]
    },
    {
        "id": 75,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Concepto: Persona', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Individuo, familia, grupo o comunidad desde un marco holístico; una interacción del todo.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Individuo, familia, grupo o comunidad desde un marco holístico; una interacción del todo."
        ]
    },
    {
        "id": 76,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Concepto: Entorno', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Afecta globalmente a la persona, integra el aspecto contextual, histórico y situacional.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Afecta globalmente a la persona, integra el aspecto contextual, histórico y situacional."
        ]
    },
    {
        "id": 77,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Práctica Basada en Evidencia (PBE)', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Aplicación consciente y juiciosa de la mejor evidencia científica, integrando pericia profesional y valores del paciente.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Aplicación consciente y juiciosa de la mejor evidencia científica, integrando pericia profesional y valores del paciente."
        ]
    },
    {
        "id": 78,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Guías de Práctica Clínica (GPC)', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Constituyen un puente entre teoría y práctica, estableciendo recomendaciones fundamentadas para resolver problemas clínicos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Constituyen un puente entre teoría y práctica, estableciendo recomendaciones fundamentadas para resolver problemas clínicos."
        ]
    },
    {
        "id": 79,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Lenguajes Estandarizados', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Las taxonomías NANDA-I, NIC y NOC asocian los problemas que la enfermera identifica, interviene y mide autónomamente.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Las taxonomías NANDA-I, NIC y NOC asocian los problemas que la enfermera identifica, interviene y mide autónomamente."
        ]
    },
    {
        "id": 80,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'PAE', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Herramienta metodológica de 5 etapas (valoración, diagnóstico, planeación, ejecución y evaluación) para otorgar cuidado sistematizado.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Herramienta metodológica de 5 etapas (valoración, diagnóstico, planeación, ejecución y evaluación) para otorgar cuidado sistematizado."
        ]
    },
    {
        "id": 81,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Valoración por Patrones Funcionales', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Desarrollados por M. Gordon, permiten la obtención de datos a través de entrevista, observación y exploración física céfalo-podal.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Desarrollados por M. Gordon, permiten la obtención de datos a través de entrevista, observación y exploración física céfalo-podal."
        ]
    },
    {
        "id": 82,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Escalas estandarizadas en Valoración', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Instrumentos como Braden, Downton, Barthel o Glasgow complementan los datos objetivos obtenidos en la valoración.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Instrumentos como Braden, Downton, Barthel o Glasgow complementan los datos objetivos obtenidos en la valoración."
        ]
    },
    {
        "id": 83,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Diagnóstico de Enfermería (Juicio Clínico)', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Proporcionan la base de las intervenciones del ámbito independiente; la enfermera es responsable del logro del resultado.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Proporcionan la base de las intervenciones del ámbito independiente; la enfermera es responsable del logro del resultado."
        ]
    },
    {
        "id": 84,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Formato PES', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "P (Etiqueta diagnóstica), E (Factores relacionados o de riesgo), S (Características definitorias o sintomatología).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "P (Etiqueta diagnóstica), E (Factores relacionados o de riesgo), S (Características definitorias o sintomatología)."
        ]
    },
    {
        "id": 85,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Diagnóstico enfocado en el problema', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Juicio sobre una respuesta indeseable existente. Estructura: Etiqueta + Factores relacionados + Características definitorias.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Juicio sobre una respuesta indeseable existente. Estructura: Etiqueta + Factores relacionados + Características definitorias."
        ]
    },
    {
        "id": 86,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Diagnóstico de Riesgo', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Juicio sobre la susceptibilidad para desarrollar una respuesta no deseada. Estructura: Etiqueta + Factores de riesgo.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Juicio sobre la susceptibilidad para desarrollar una respuesta no deseada. Estructura: Etiqueta + Factores de riesgo."
        ]
    },
    {
        "id": 87,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Diagnóstico de Promoción de Salud', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Juicio sobre la motivación y disposición para aumentar el bienestar. Estructura: Etiqueta + Características definitorias.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Juicio sobre la motivación y disposición para aumentar el bienestar. Estructura: Etiqueta + Características definitorias."
        ]
    },
    {
        "id": 88,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Diagnóstico de Síndrome', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Grupo específico de diagnósticos que ocurren juntos y se abordan mejor mediante intervenciones similares.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Grupo específico de diagnósticos que ocurren juntos y se abordan mejor mediante intervenciones similares."
        ]
    },
    {
        "id": 89,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Etapa de Planeación (PCE)', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Consta de: establecimiento de prioridades, resultados esperados (NOC), intervenciones (NIC) y documentación.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Consta de: establecimiento de prioridades, resultados esperados (NOC), intervenciones (NIC) y documentación."
        ]
    },
    {
        "id": 90,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Taxonomía NOC', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Incluye indicadores y puntuación diana para medir el logro alcanzado y evaluar resultados de forma cuantitativa.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Incluye indicadores y puntuación diana para medir el logro alcanzado y evaluar resultados de forma cuantitativa."
        ]
    },
    {
        "id": 91,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Taxonomía NIC', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Clasifica las intervenciones basadas en evidencia que la enfermera ejecutará para alcanzar la puntuación diana.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Clasifica las intervenciones basadas en evidencia que la enfermera ejecutará para alcanzar la puntuación diana."
        ]
    },
    {
        "id": 92,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Documentación del PCE', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Es individualizada; evidencia diagnósticos, resultados esperados (diana) e intervenciones de forma trazable.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Es individualizada; evidencia diagnósticos, resultados esperados (diana) e intervenciones de forma trazable."
        ]
    },
    {
        "id": 93,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Registros clínicos de enfermería', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Tienen carácter legal, respaldan el trabajo oportuno, permiten evaluar retrospectivamente la calidad y protegen ante demandas.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Tienen carácter legal, respaldan el trabajo oportuno, permiten evaluar retrospectivamente la calidad y protegen ante demandas."
        ]
    },
    {
        "id": 94,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Modelo Tripartito de Kamitsuru', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Divide las intervenciones en derivadas del diagnóstico médico, del diagnóstico enfermero y de protocolos normativos.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Divide las intervenciones en derivadas del diagnóstico médico, del diagnóstico enfermero y de protocolos normativos."
        ]
    },
    {
        "id": 95,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Intervenciones interdependientes', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Derivadas del diagnóstico médico (colaborativas) y de la evolución de las prescripciones del equipo multidisciplinario.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Derivadas del diagnóstico médico (colaborativas) y de la evolución de las prescripciones del equipo multidisciplinario."
        ]
    },
    {
        "id": 96,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Intervenciones independientes', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Derivadas del diagnóstico enfermero, implican acciones donde la enfermera es legal y operativamente autónoma.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Derivadas del diagnóstico enfermero, implican acciones donde la enfermera es legal y operativamente autónoma."
        ]
    },
    {
        "id": 97,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Intervenciones normativas', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Derivadas de estándares organizacionales (como el tendido de cama, higiene básica y guías institucionales).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Derivadas de estándares organizacionales (como el tendido de cama, higiene básica y guías institucionales)."
        ]
    },
    {
        "id": 98,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Formato S.O.A.P.I.E.', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "S (subjetivo), O (objetivo), A (análisis/diagnóstico), P (planeación), I (implementación) y E (evaluación).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "S (subjetivo), O (objetivo), A (análisis/diagnóstico), P (planeación), I (implementación) y E (evaluación)."
        ]
    },
    {
        "id": 99,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Acrónimo SOAPIE: S y O', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "S documenta los síntomas referidos verbalmente; O documenta los signos observables y medibles clínicamente.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "S documenta los síntomas referidos verbalmente; O documenta los signos observables y medibles clínicamente."
        ]
    },
    {
        "id": 100,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Acrónimo SOAPIE: A', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Corresponde al análisis del estado de salud que da como resultado el enunciado diagnóstico (PES).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Corresponde al análisis del estado de salud que da como resultado el enunciado diagnóstico (PES)."
        ]
    },
    {
        "id": 101,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Etapa de Evaluación', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Determina el progreso del paciente comparando la puntuación diana planeada contra el estado actual para decidir el rumbo del PCE.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Determina el progreso del paciente comparando la puntuación diana planeada contra el estado actual para decidir el rumbo del PCE."
        ]
    },
    {
        "id": 102,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Eficacia del cuidado', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Capacidad de lograr el efecto que se espera, vinculada estrechamente con la resolución del diagnóstico de enfermería.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Capacidad de lograr el efecto que se espera, vinculada estrechamente con la resolución del diagnóstico de enfermería."
        ]
    },
    {
        "id": 103,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Toma de decisiones en evaluación', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Al observar falta de progreso, se exige una nueva valoración y reformulación del plan (revisión de prioridades y NIC).",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Al observar falta de progreso, se exige una nueva valoración y reformulación del plan (revisión de prioridades y NIC)."
        ]
    },
    {
        "id": 104,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Característica de los registros (Normativa)', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Deben llevar firma autógrafa o digital, sin abreviaturas incomprensibles, tachaduras ni enmendaduras, y fecha/hora exacta.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Deben llevar firma autógrafa o digital, sin abreviaturas incomprensibles, tachaduras ni enmendaduras, y fecha/hora exacta."
        ]
    },
    {
        "id": 105,
        "section": "Sección III: Modelo del Cuidado de Enfermería (Metodología PAE)",
        "question": "En el contexto metodológico del PAE y la EBE, respecto a 'Rol Ampliado de Enfermería', indique la conceptualización clínica correcta según el Modelo del Cuidado:",
        "correct": "Escenarios como clínicas de heridas, de catéteres o prescripción autónoma de medicamentos justificados por la PBE.",
        "options": [
            "Se refiere exclusivamente a la delegación de tareas administrativas menores sin relación con el paciente.",
            "Es un proceso que carece de sustento en la evidencia científica y depende puramente de la intuición.",
            "Está limitado por la norma para ser ejecutado únicamente por personal médico, prohibiendo a enfermería intervenir en este ámbito.",
            "Escenarios como clínicas de heridas, de catéteres o prescripción autónoma de medicamentos justificados por la PBE."
        ]
    }
];

// Function to shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Initialize Exam
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('questions-container');
    let currentSection = '';

    questionDB.forEach((q, index) => {
        if (q.section !== currentSection) {
            currentSection = q.section;
            const sectionTitle = document.createElement('h2');
            sectionTitle.className = 'section-title';
            sectionTitle.textContent = currentSection;
            container.appendChild(sectionTitle);
        }

        const card = document.createElement('div');
        card.className = 'question-card';

        const qText = document.createElement('div');
        qText.className = 'question-text';
        qText.textContent = `${index + 1}. ${q.question}`;
        card.appendChild(qText);

        const optionsGroup = document.createElement('div');
        optionsGroup.className = 'options-group';

        // Shuffle options for this question
        const shuffledOptions = shuffleArray([...q.options]);

        shuffledOptions.forEach((opt) => {
            const label = document.createElement('label');
            label.className = 'option-label';

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = `q_${q.id}`;
            input.value = opt; 
            input.required = true;

            const textSpan = document.createElement('span');
            textSpan.className = 'option-text';
            textSpan.textContent = opt;

            label.appendChild(input);
            label.appendChild(textSpan);
            optionsGroup.appendChild(label);
        });

        card.appendChild(optionsGroup);
        container.appendChild(card);
    });

    // Handle form submission
    document.getElementById('exam-form').addEventListener('submit', function(e) {
        e.preventDefault();

        // Calculate score silently
        let correctCount = 0;
        let detailLog = "\n--- DETALLE DE RESPUESTAS ---\n";
        const totalQuestions = questionDB.length;

        questionDB.forEach(q => {
            const selected = document.querySelector(`input[name="q_${q.id}"]:checked`);
            if (selected) {
                if (selected.value === q.correct) {
                    correctCount++;
                    detailLog += `Pregunta ${q.id}: CORRECTA\n`;
                } else {
                    detailLog += `Pregunta ${q.id}: INCORRECTA (Eligió: ${selected.value})\n`;
                }
            } else {
                detailLog += `Pregunta ${q.id}: NO RESPONDIDA\n`;
            }
        });

        const scorePercentage = ((correctCount / totalQuestions) * 100).toFixed(2);
        const finalScoreText = `${correctCount} de ${totalQuestions} (${scorePercentage}%)`;

        // Populate hidden fields
        document.getElementById('score-input').value = finalScoreText;
        document.getElementById('details-input').value = detailLog;

        // Show loading
        document.getElementById('loading-overlay').style.display = 'flex';
        document.getElementById('submit-btn').disabled = true;

        // Prepare FormData
        const formData = new FormData(this);

        // Send to Web3Forms
        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            document.getElementById('loading-overlay').style.display = 'none';
            if (data.success) {
                document.getElementById('exam-container').style.display = 'none';
                document.getElementById('success-message').style.display = 'block';
                window.scrollTo(0,0);
            } else {
                alert('Hubo un error al enviar el examen. Por favor intente nuevamente.');
                document.getElementById('submit-btn').disabled = false;
            }
        })
        .catch(error => {
            document.getElementById('loading-overlay').style.display = 'none';
            alert('Error de red al conectar con el servidor.');
            document.getElementById('submit-btn').disabled = false;
            console.error('Error:', error);
        });
    });
});