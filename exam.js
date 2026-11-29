// 0530 시험 형식 연습 (모든 지문·문항은 새로 작성)
const EXAM_INFO = {
  papers: [
    { n: 1, name: "Listening", ko: "듣기", time: "약 50분", marks: 40, w: "25%", desc: "짧은 대화·안내방송·인터뷰를 <b>두 번씩</b> 듣고 객관식(A–D) 답하기. 마지막 6분은 답안지 옮겨 적기." },
    { n: 2, name: "Reading", ko: "읽기", time: "1시간", marks: 45, w: "25%", desc: "그림·표지판 고르기 → 글 읽고 X 표시 → <b>스페인어로 짧게 답하기</b> → 사람과 광고 짝짓기 → 긴 글 질문." },
    { n: 3, name: "Speaking", ko: "말하기", time: "10–15분", marks: 40, w: "25%", desc: "롤플레이(5문항, 10점) + 주제 회화 2개(각 5문항, Communication 15 + Quality 15)." },
    { n: 4, name: "Writing", ko: "쓰기", time: "1시간", marks: 45, w: "25%", desc: "Q1 양식 채우기(5점) · Q2 <b>80–90단어</b>, 질문 4개(12점) · Q3 (a)/(b) 중 택1 <b>130–140단어</b>, 질문 5개(28점)." }
  ],
  // June 2025 grade thresholds (Option X: 03, 11, 21, 41) — 공식 발표 자료
  thresholds: { total: 200, A_star: 164, A: 142, B: 120, C: 99, D: 83, E: 67 },
  comp: [
    { c: "Speaking (03)", max: 40, A: 32, C: 24 },
    { c: "Listening (11)", max: 40, A: 29, C: 22 },
    { c: "Reading (21)", max: 45, A: 27, C: 17 },
    { c: "Writing (41)", max: 45, A: 32, C: 20 }
  ],
  // Paper 4 채점 기준 요약 (공식 기준을 한국어로 요약)
  rubricQ2: [
    ["10–12", "모든 질문에 필요한 만큼 답함 · 관련 정보와 의견 · 의미가 분명함 · 기본 어휘·구조 · <b>다양한 간단한 연결어</b>"],
    ["7–9", "대부분의 질문에 답함 · 대체로 관련 있음 · 반복이 조금 있음 · 연결어를 써 보려는 시도"],
    ["4–6", "일부 질문만 답함 · 의미가 가끔 불분명 · 기본 어휘 반복 · y, o 같은 연결어만 반복"],
    ["1–3", "질문 내용이 거의 없음 · 의미 전달이 어려움 · 단어 나열"]
  ],
  rubricQ3: {
    task: [["9–10", "5개 질문 <b>모두</b> 답함 · 자세한 정보 + 의견/반응 + <b>설명(이유)</b> · 전부 관련 있음"], ["7–8", "대부분 답함 · 간단한 정보·의견·설명"], ["5–6", "일부만 답함 · 간단한 설명"], ["3–4", "일부 시도 · 기본 정보와 의견"]],
    range: [["9–10", "길고 잘 연결된 문장을 <b>자주</b> · 간단한+<b>복합 구조</b>를 폭넓게 · 다양한 어휘"], ["7–8", "긴 문장이 어느 정도 · 복합 구조 일부 · 가끔 반복"], ["5–6", "긴 문장이 조금 · 복합 구조 시도"], ["3–4", "간단한 구조만 · 같은 어휘 반복"]],
    acc: [["7–8", "철자·문법 정확(완벽할 필요 X) · 가끔 실수해도 의사소통 OK"], ["5–6", "대체로 정확 · 실수가 가끔 이해를 방해"], ["3–4", "부분적으로 정확 · 실수가 자주 방해"], ["1–2", "거의 부정확"]]
  }
};

const EXAM = {
1: {
  reading: { title: "Mi nuevo barrio", text: [
    "¡Hola! Me llamo Valeria y tengo dieciséis años. Hace seis meses mi familia y yo nos mudamos de Valparaíso a Santiago, la capital de Chile, porque mi madre encontró un trabajo nuevo en un hospital.",
    "Antes vivíamos en una casa vieja con un jardín enorme y desde mi dormitorio se veía el mar. Ahora vivimos en un piso moderno en la octava planta. Es más pequeño, pero tiene un balcón donde mi hermano menor, Tomás, cultiva tomates.",
    "Lo bueno de mi barrio es que hay de todo: un polideportivo, una biblioteca y muchas tiendas. Además, el metro está a dos minutos. Lo malo es el ruido: hay mucho tráfico por la noche y a veces no puedo dormir.",
    "Echo de menos a mis amigos de Valparaíso, pero nos llamamos cada domingo. El mes que viene voy a volver para celebrar el cumpleaños de mi mejor amiga, Camila."
  ], qs: [
    { t: "mc", q: "¿Por qué se mudó la familia de Valeria?", o: ["Porque la casa era vieja", "Por el trabajo de su madre", "Porque querían vivir cerca del mar", "Por los estudios de Valeria"], a: 1 },
    { t: "mc", q: "¿Qué veía Valeria desde su antiguo dormitorio?", o: ["Un jardín", "La montaña", "El mar", "Un hospital"], a: 2 },
    { t: "sa", q: "¿Qué hace Tomás en el balcón?", k: ["tomate", "cultiva", "planta"], model: "Cultiva tomates." },
    { t: "sa", q: "Menciona una ventaja del nuevo barrio.", k: ["polideportivo", "biblioteca", "tienda", "metro"], model: "Hay un polideportivo / una biblioteca / muchas tiendas / el metro está cerca." },
    { t: "sa", q: "¿Qué problema tiene Valeria por la noche?", k: ["ruido", "tráfico", "dormir"], model: "Hay mucho ruido / tráfico y no puede dormir." },
    { t: "mc", q: "¿Qué va a hacer Valeria el mes que viene?", o: ["Mudarse otra vez", "Visitar a su madre en el hospital", "Ir a una fiesta de cumpleaños en Valparaíso", "Llamar a Camila"], a: 2 }
  ] },
  listening: { title: "Una llamada de Marcos", intro: "Vas a oír una conversación entre Lucía y su primo Marcos sobre su nueva casa. Vas a oír la conversación dos veces.", lines: [
    ["F", "¡Hola, Marcos! ¿Qué tal la casa nueva?"],
    ["M", "¡Hola, Lucía! Muy bien. Es una casa adosada en las afueras. Tiene tres dormitorios y por fin tengo una habitación para mí solo."],
    ["F", "¡Qué suerte! ¿Y hay jardín?"],
    ["M", "Sí, uno pequeño. Mi padre quiere poner una mesa para comer fuera en verano. Lo peor es que el colegio está lejos: tardo cuarenta minutos en autobús."],
    ["F", "¿Y cómo es el barrio?"],
    ["M", "Es muy tranquilo. No hay mucho para los jóvenes, pero el sábado van a abrir un centro comercial con cine. ¿Por qué no vienes a visitarme?"]
  ], qs: [
    { q: "¿Qué tipo de vivienda tiene Marcos ahora?", o: ["Un piso en el centro", "Una casa adosada", "Un apartamento con jardín", "Una casa en el campo"], a: 1 },
    { q: "¿Qué es lo nuevo para Marcos?", o: ["Tiene un perro", "Tiene un dormitorio propio", "Tiene un jardín grande", "Va al colegio a pie"], a: 1 },
    { q: "¿Qué quiere hacer su padre?", o: ["Comprar un coche", "Pintar la casa", "Poner una mesa en el jardín", "Plantar flores"], a: 2 },
    { q: "¿Cuánto tarda Marcos en llegar al colegio?", o: ["14 minutos", "20 minutos", "40 minutos", "4 minutos"], a: 2 },
    { q: "¿Qué van a abrir el sábado?", o: ["Un polideportivo", "Un cine en un centro comercial", "Una biblioteca", "Un parque"], a: 1 }
  ] },
  form: { title: "Ficha de intercambio escolar", intro: "Te llamas Sofía Ruiz. Vas a participar en un intercambio. Completa la ficha en español.", fields: [
    ["Número de personas en tu familia", "cuatro / 4"], ["Una mascota que tienes (o quieres)", "un perro"], ["Tipo de vivienda", "un piso"], ["Dos adjetivos para describirte", "simpática y habladora"], ["Un lugar en tu barrio", "un parque"]
  ] },
  w2: { title: "Mi casa", bullets: ["¿Dónde vives y con quién?", "¿Cómo es tu casa? Describe tu habitación.", "¿Qué te gusta hacer en tu barrio? ¿Por qué?", "¿Cómo sería tu casa ideal en el futuro?"],
    model: "Vivo en un piso en Seúl con mis padres y mi hermano menor. Mi piso es bastante moderno y tiene tres dormitorios. Mi habitación es pequeña, pero muy cómoda: hay una cama, un escritorio y muchos libros. En mi barrio me gusta ir al parque con mis amigos porque es tranquilo y podemos jugar al baloncesto. Además, hay una cafetería muy bonita. En el futuro, mi casa ideal sería grande, con un jardín y una piscina, y estaría cerca de la playa." },
  w3: [
    { title: "Mi familia", context: "Escribe un correo electrónico a tu nuevo amigo/nueva amiga por correspondencia sobre tu familia.", bullets: ["Describe a las personas de tu familia.", "¿Con quién te llevas mejor? ¿Por qué?", "Describe una actividad que hiciste con tu familia recientemente.", "¿Es mejor ser hijo único o tener hermanos? Explica tu opinión.", "¿Qué harás con tu familia el próximo verano?"],
      model: "¡Hola, Pablo! Te escribo para hablarte de mi familia. Somos cuatro: mis padres, mi hermana mayor y yo. Mi padre es alto y muy divertido, mientras que mi madre es más seria, aunque es muy cariñosa. Me llevo mejor con mi hermana porque siempre me escucha y compartimos la misma pasión por la música. El fin de semana pasado fuimos todos a la montaña; hizo muchísimo frío, pero lo pasamos genial y cenamos en un restaurante típico. En mi opinión, es mejor tener hermanos porque nunca te sientes solo, aunque a veces discutimos por tonterías. Si fuera hijo único, me aburriría mucho. El próximo verano iremos a la costa a visitar a mis abuelos y espero que haga buen tiempo para ir a la playa. ¿Y tú? ¿Cómo es tu familia? Un abrazo, Minho" },
    { title: "Mi ciudad", context: "Escribe un artículo para la revista de tu colegio sobre tu ciudad.", bullets: ["¿Cómo es tu ciudad?", "¿Qué se puede hacer allí para los jóvenes?", "¿Cómo era tu ciudad hace diez años?", "¿Qué te gustaría cambiar en tu ciudad? ¿Por qué?", "¿Dónde vivirás en el futuro?"] }
  ],
  speaking: { topic: "Mi familia y mi casa", qs: [
    { q: "¿Cuántas personas hay en tu familia?", model: "Somos cuatro: mis padres, mi hermano menor y yo." },
    { q: "¿Cómo es tu casa?", model: "Vivo en un piso moderno con tres dormitorios y un balcón pequeño." },
    { q: "¿Qué es lo que más te gusta de tu barrio? ¿Por qué?", alt: "¿Te gusta tu barrio? ¿Por qué (no)?", model: "Lo que más me gusta es el parque porque es tranquilo y, además, puedo hacer deporte allí." },
    { q: "¿Qué hiciste con tu familia el fin de semana pasado?", alt: "Háblame de una actividad reciente con tu familia.", model: "El sábado pasado fuimos a casa de mis abuelos y comimos juntos; fue muy agradable, aunque el viaje fue largo." },
    { q: "¿Cómo sería tu casa ideal?", alt: "En el futuro, ¿dónde te gustaría vivir? ¿Por qué?", model: "Mi casa ideal sería grande, con jardín, y estaría cerca del mar porque me encanta nadar." }
  ] }
},
2: {
  reading: { title: "Mi ídolo: una deportista paralímpica", text: [
    "Me llamo Diego y quiero hablar de la persona que más admiro: Teresa Perales, una nadadora española. A los diecinueve años, Teresa perdió la movilidad de las piernas a causa de una enfermedad. Al principio estaba muy triste, pero decidió aprender a nadar.",
    "Desde entonces ha participado en seis Juegos Paralímpicos y ha ganado veintisiete medallas. Además, ha escrito libros y da charlas en colegios para motivar a los jóvenes.",
    "La admiro porque nunca se rinde y porque demuestra que los límites están en la mente. Yo juego al baloncesto en silla de ruedas desde hace tres años y, gracias a ella, he aprendido a ser más positivo.",
    "Me enteré de su historia en un documental que vi en internet. Ahora la sigo en las redes sociales. Mi sueño es conocerla algún día y, si pudiera, le preguntaría cómo se prepara antes de una competición."
  ], qs: [
    { t: "mc", q: "¿Qué le pasó a Teresa a los diecinueve años?", o: ["Ganó su primera medalla", "Perdió la movilidad de las piernas", "Empezó a escribir libros", "Fue a los Juegos Paralímpicos"], a: 1 },
    { t: "sa", q: "¿Cuántas medallas ha ganado Teresa?", k: ["27", "veintisiete"], model: "Veintisiete (27)." },
    { t: "sa", q: "Además de nadar, ¿qué hace Teresa? (Menciona una cosa.)", k: ["libro", "escrib", "charla", "colegio", "motiv"], model: "Escribe libros / da charlas en colegios." },
    { t: "mc", q: "¿Por qué la admira Diego?", o: ["Porque es famosa", "Porque es rica", "Porque nunca se rinde", "Porque es su profesora"], a: 2 },
    { t: "sa", q: "¿Cómo se enteró Diego de la historia de Teresa?", k: ["documental", "internet"], model: "En un documental en internet." },
    { t: "mc", q: "¿Qué le gustaría hacer a Diego en el futuro?", o: ["Ser nadador", "Escribir un libro", "Conocer a Teresa", "Ver otro documental"], a: 2 }
  ] },
  listening: { title: "Planes para el sábado", intro: "Vas a oír a dos amigos, Andrés y Carla, que hablan de sus planes. Vas a oír la conversación dos veces.", lines: [
    ["M", "Carla, ¿quieres ir al cine el sábado? Ponen una película de ciencia ficción nueva."],
    ["F", "Mmm, no me gustan mucho las películas de ciencia ficción. Prefiero las comedias. ¿Por qué no vamos al concierto en el parque? Es gratis."],
    ["M", "¡Buena idea! ¿A qué hora empieza?"],
    ["F", "A las seis y media. Podemos quedar a las seis delante de la biblioteca."],
    ["M", "Vale. Pero antes tengo que terminar un proyecto de historia. Ayer no pude porque estuve en el partido de mi hermano."],
    ["F", "No pasa nada. Después del concierto podemos cenar unas hamburguesas. Yo invito, que el mes pasado pagaste tú."]
  ], qs: [
    { q: "¿Qué tipo de películas prefiere Carla?", o: ["De ciencia ficción", "De terror", "Comedias", "Documentales"], a: 2 },
    { q: "¿Cuánto cuesta el concierto?", o: ["Seis euros", "Es gratis", "Diez euros", "No se sabe"], a: 1 },
    { q: "¿Dónde van a quedar?", o: ["En el parque", "Delante del cine", "Delante de la biblioteca", "En casa de Carla"], a: 2 },
    { q: "¿Por qué Andrés no terminó el proyecto ayer?", o: ["Estaba enfermo", "Fue a un partido", "Fue al cine", "Trabajó"], a: 1 },
    { q: "¿Quién va a pagar la cena?", o: ["Andrés", "Carla", "Los dos", "Los padres de Carla"], a: 1 }
  ] },
  form: { title: "Encuesta sobre el tiempo libre", intro: "Te llamas Daniel Pérez. Completa la encuesta en español.", fields: [
    ["Deporte que practicas", "el tenis"], ["Instrumento que tocas (o te gustaría tocar)", "la guitarra"], ["Tu aplicación favorita", "YouTube"], ["Dos tipos de programas que ves", "series y documentales"], ["Persona que admiras", "mi abuela"]
  ] },
  w2: { title: "El tiempo libre", bullets: ["¿Qué haces normalmente en tu tiempo libre?", "¿Qué tipo de música te gusta? ¿Por qué?", "¿Qué hiciste el fin de semana pasado?", "¿Qué actividad nueva te gustaría probar?"],
    model: "En mi tiempo libre normalmente juego al fútbol con mis amigos y leo cómics. También me encanta escuchar música, sobre todo el pop coreano, porque las canciones son alegres y los bailes son increíbles. El fin de semana pasado fui al cine con mi prima y vimos una película de aventuras que fue muy emocionante. Después cenamos en una pizzería. En el futuro me gustaría aprender a tocar la batería porque creo que sería muy divertido y podría tocar en un grupo con mis amigos." },
  w3: [
    { title: "Las redes sociales", context: "Escribe un artículo para tu blog sobre las redes sociales.", bullets: ["¿Qué redes sociales usas y para qué?", "¿Cuáles son las ventajas de las redes sociales?", "Describe una vez que las redes sociales te ayudaron.", "¿Por qué (no) son peligrosas para los jóvenes?", "¿Cómo usarás la tecnología en el futuro?"],
      model: "Hoy quiero hablar de las redes sociales. Uso Instagram para compartir fotos y WhatsApp para hablar con mis amigos; además, veo vídeos en YouTube casi todos los días. Por un lado, las redes sociales son muy útiles porque te permiten estar en contacto con gente que vive lejos y enterarte de las noticias rápidamente. El año pasado, por ejemplo, perdí mi gato y gracias a una publicación en Instagram una vecina lo encontró en dos horas. ¡Fue increíble! Por otro lado, pienso que pueden ser peligrosas, porque algunos jóvenes pasan demasiado tiempo conectados y comparan su vida con la de los famosos. Por eso, es importante que los padres hablen con sus hijos. En el futuro usaré la tecnología de forma más responsable: si tuviera más fuerza de voluntad, apagaría el móvil cada noche a las diez." },
    { title: "Una persona que admiro", context: "Escribe un correo electrónico a tu profesor/profesora sobre una persona que admiras.", bullets: ["¿Quién es la persona que admiras?", "Describe su personalidad.", "¿Qué hizo esta persona que te impresionó?", "¿Por qué es importante tener un modelo a seguir?", "¿Qué te gustaría hacer como esta persona en el futuro?"] }
  ],
  speaking: { topic: "El tiempo libre y los medios", qs: [
    { q: "¿Qué haces en tu tiempo libre?", model: "Normalmente juego al baloncesto y veo series con mi hermana." },
    { q: "¿Qué aplicación usas más?", model: "Uso sobre todo YouTube para escuchar música y ver tutoriales." },
    { q: "¿Qué opinas de los videojuegos? ¿Por qué?", alt: "¿Te gustan los videojuegos? ¿Por qué (no)?", model: "Pienso que son divertidos, pero si juegas demasiado puedes olvidarte de hacer deporte." },
    { q: "¿Qué película viste recientemente? ¿Te gustó?", alt: "Háblame de la última película que viste.", model: "La semana pasada vi una comedia española en el cine y me reí muchísimo, aunque era un poco larga." },
    { q: "¿A quién te gustaría conocer? ¿Por qué?", alt: "En el futuro, ¿qué famoso te gustaría conocer?", model: "Me gustaría conocer a Rafa Nadal porque es muy trabajador y le preguntaría cómo se motiva." }
  ] }
},
3: {
  reading: { title: "Mis prácticas en una clínica veterinaria", text: [
    "El mes pasado hice dos semanas de prácticas en una clínica veterinaria en Málaga. Siempre me han encantado los animales y quería saber si este trabajo era para mí.",
    "Cada día empezaba a las ocho y media. Por la mañana limpiaba las jaulas y daba de comer a los perros y gatos. Por la tarde ayudaba en la recepción: contestaba el teléfono y organizaba las citas en el ordenador.",
    "Lo más difícil fue el tercer día, cuando llegó un perro herido después de un accidente de tráfico. Tuve que mantener la calma mientras la veterinaria lo operaba. Afortunadamente, el perro se recuperó y su dueña me regaló una caja de bombones.",
    "Mis compañeros eran muy pacientes y me explicaban todo. No me pagaron, pero aprendí muchísimo. Después del bachillerato, estudiaré Veterinaria en la universidad, aunque sé que tendré que sacar muy buenas notas."
  ], qs: [
    { t: "mc", q: "¿Por qué eligió el autor estas prácticas?", o: ["Porque estaban cerca de casa", "Porque le encantan los animales", "Porque pagaban bien", "Porque su madre es veterinaria"], a: 1 },
    { t: "sa", q: "¿Qué hacía por las mañanas? (Menciona una cosa.)", k: ["jaula", "limpi", "comer", "perro", "gato"], model: "Limpiaba las jaulas / daba de comer a los animales." },
    { t: "sa", q: "¿Qué hacía en la recepción? (Menciona una cosa.)", k: ["teléfono", "telefono", "cita", "ordenador"], model: "Contestaba el teléfono / organizaba las citas." },
    { t: "mc", q: "¿Qué pasó el tercer día?", o: ["Llegó tarde", "Llegó un perro herido", "Se perdió un gato", "Tuvo un accidente"], a: 1 },
    { t: "sa", q: "¿Qué le regaló la dueña del perro?", k: ["bombon", "bombón", "chocolate"], model: "Una caja de bombones." },
    { t: "mc", q: "¿Qué dice sobre el futuro?", o: ["Quiere trabajar en una recepción", "Estudiará Veterinaria", "No quiere ir a la universidad", "Va a tomar un año sabático"], a: 1 }
  ] },
  listening: { title: "Una entrevista de trabajo", intro: "Vas a oír una entrevista para un trabajo de verano en un campamento. Vas a oír la entrevista dos veces.", lines: [
    ["F", "Buenos días. ¿Por qué quieres trabajar en nuestro campamento?"],
    ["M", "Buenos días. Porque me encanta trabajar con niños. Tengo dos hermanos pequeños y siempre los ayudo con los deberes."],
    ["F", "¿Tienes experiencia?"],
    ["M", "Sí. El verano pasado trabajé como monitor de natación en la piscina municipal durante un mes."],
    ["F", "Muy bien. Aquí hay que trabajar seis horas al día, de lunes a viernes. ¿Hablas otros idiomas?"],
    ["M", "Hablo inglés bastante bien y estoy aprendiendo francés. Además, sé tocar la guitarra, así que podría organizar actividades de música por la noche."]
  ], qs: [
    { q: "¿Por qué quiere el chico este trabajo?", o: ["Por el dinero", "Le encanta trabajar con niños", "Quiere aprender a nadar", "Sus amigos trabajan allí"], a: 1 },
    { q: "¿Qué experiencia tiene?", o: ["Monitor de natación", "Camarero", "Profesor de música", "Recepcionista"], a: 0 },
    { q: "¿Cuántas horas al día tendría que trabajar?", o: ["Cuatro", "Cinco", "Seis", "Ocho"], a: 2 },
    { q: "¿Qué idioma está aprendiendo?", o: ["Inglés", "Francés", "Alemán", "Italiano"], a: 1 },
    { q: "¿Qué actividad podría organizar?", o: ["Deportes", "Actividades de música", "Excursiones", "Clases de inglés"], a: 1 }
  ] },
  form: { title: "Solicitud de trabajo de verano", intro: "Te llamas Leo Kim. Quieres trabajar en una tienda. Completa la solicitud en español.", fields: [
    ["Asignatura favorita", "las matemáticas"], ["Dos cualidades personales", "responsable y puntual"], ["Experiencia laboral", "cuidar niños"], ["Días disponibles", "los sábados y domingos"], ["Trabajo ideal en el futuro", "ingeniero"]
  ] },
  w2: { title: "Mi colegio", bullets: ["¿Cómo es tu colegio?", "¿Cuál es tu asignatura favorita? ¿Por qué?", "¿Qué hiciste ayer en el colegio?", "¿Qué vas a estudiar el año que viene?"],
    model: "Mi colegio es un instituto internacional bastante grande, con laboratorios modernos y un polideportivo enorme. Mi asignatura favorita es la biología porque es muy interesante y la profesora explica todo con mucha paciencia. Ayer tuvimos un examen de matemáticas por la mañana y, en el recreo, jugué al fútbol con mis compañeros. Por la tarde hicimos un experimento en el laboratorio que fue muy divertido. El año que viene voy a estudiar química y física porque en el futuro me gustaría ser médica." },
  w3: [
    { title: "El trabajo y el futuro", context: "Escribe un correo electrónico a tu amigo/amiga sobre tus planes para el futuro.", bullets: ["¿Qué trabajo te gustaría hacer en el futuro? ¿Por qué?", "Describe un trabajo o unas prácticas que hiciste.", "¿Es importante ganar mucho dinero? Explica tu opinión.", "¿Qué piensas de tomar un año sabático?", "¿Dónde vivirás dentro de diez años?"],
      model: "¡Hola, Lucía! ¿Qué tal? Te cuento mis planes para el futuro. Me gustaría ser arquitecta porque me encanta dibujar y, además, me interesan mucho los edificios antiguos. El verano pasado hice unas prácticas en una oficina de arquitectos: al principio estaba nerviosa, pero mis compañeros eran muy amables y aprendí a usar programas de diseño. En mi opinión, ganar dinero es importante, pero no es lo más importante; prefiero tener un trabajo que me haga feliz. Por otro lado, creo que tomar un año sabático sería una experiencia fantástica, porque podría viajar y conocer otras culturas antes de empezar la universidad. Si tuviera la oportunidad, iría a Latinoamérica para mejorar mi español. Dentro de diez años viviré en una ciudad grande, quizá en Barcelona, y trabajaré en mi propio estudio. ¿Y tú? ¿Qué planes tienes? Un beso, Jiwoo" },
    { title: "Las normas del colegio", context: "Escribe un artículo para la revista escolar sobre las normas de tu colegio.", bullets: ["¿Cuáles son las normas de tu colegio?", "¿Qué norma te parece injusta? ¿Por qué?", "Describe un día en que alguien no respetó una norma.", "¿Por qué (no) es importante llevar uniforme?", "¿Qué cambiarás si un día eres director/directora?"] }
  ],
  speaking: { topic: "El colegio y el futuro", qs: [
    { q: "¿Cuál es tu asignatura favorita?", model: "Mi asignatura favorita es la historia porque el profesor la explica muy bien." },
    { q: "¿Cómo vas al colegio?", model: "Voy en autobús y tardo veinte minutos." },
    { q: "¿Qué opinas del uniforme escolar? ¿Por qué?", alt: "¿Te gusta llevar uniforme? ¿Por qué (no)?", model: "Creo que es práctico porque no tienes que elegir ropa cada día, aunque el nuestro es bastante feo." },
    { q: "¿Has trabajado alguna vez? ¿Qué hiciste?", alt: "Háblame de un trabajo o unas prácticas que hiciste.", model: "El verano pasado trabajé en la tienda de mis tíos; atendía a los clientes y aprendí mucho." },
    { q: "¿Qué harás cuando termines el colegio? ¿Por qué?", alt: "En el futuro, ¿qué trabajo te gustaría hacer?", model: "Cuando termine el colegio, estudiaré ingeniería porque me interesan las ciencias." }
  ] }
},
4: {
  reading: { title: "Unas vacaciones inolvidables", text: [
    "En agosto mi familia y yo hicimos un viaje a Costa Rica. Volamos de Madrid a San José; el vuelo duró once horas y llegamos muy cansados, pero muy emocionados.",
    "Primero pasamos tres días en un hotel cerca del volcán Arenal. Hacía mucho calor y casi todas las tardes llovía, pero no nos importaba porque nos bañábamos en las aguas termales.",
    "Después fuimos en autobús a la costa del Pacífico. Allí nos alojamos en un camping al lado de la playa. Un día, mientras estábamos haciendo surf, vimos unas tortugas enormes. ¡Fue el mejor momento del viaje!",
    "Lo único negativo fue que perdimos una maleta en el aeropuerto y mi hermana tuvo que comprar ropa nueva. El año que viene queremos visitar Perú, aunque mi padre prefiere quedarse en España porque dice que los vuelos son demasiado caros."
  ], qs: [
    { t: "sa", q: "¿Cuánto tiempo duró el vuelo?", k: ["once", "11"], model: "Once horas." },
    { t: "mc", q: "¿Qué tiempo hacía cerca del volcán?", o: ["Hacía frío", "Nevaba", "Hacía calor y llovía por la tarde", "Hacía viento"], a: 2 },
    { t: "mc", q: "¿Cómo viajaron a la costa?", o: ["En avión", "En coche", "En barco", "En autobús"], a: 3 },
    { t: "sa", q: "¿Dónde se alojaron en la costa?", k: ["camping"], model: "En un camping al lado de la playa." },
    { t: "sa", q: "¿Qué vieron mientras hacían surf?", k: ["tortuga"], model: "Unas tortugas enormes." },
    { t: "mc", q: "¿Por qué el padre no quiere ir a Perú?", o: ["Hace demasiado calor", "Los vuelos son caros", "No le gusta viajar", "Perdió la maleta"], a: 1 }
  ] },
  listening: { title: "En la estación de tren", intro: "Vas a oír una conversación en una estación de tren en Madrid. Vas a oír la conversación dos veces.", lines: [
    ["F", "Buenas tardes. Quisiera un billete para Barcelona, por favor."],
    ["M", "¿De ida o de ida y vuelta?"],
    ["F", "De ida y vuelta. Vuelvo el domingo por la noche."],
    ["M", "El próximo tren sale a las cinco y cuarto del andén siete. Son ochenta y cinco euros."],
    ["F", "Vale. ¿Cuánto tiempo dura el viaje?"],
    ["M", "Unas dos horas y media. Hay cafetería en el vagón tres, y no olvide que no se puede viajar con animales grandes."]
  ], qs: [
    { q: "¿Adónde quiere ir la chica?", o: ["Valencia", "Sevilla", "Barcelona", "Bilbao"], a: 2 },
    { q: "¿Qué tipo de billete compra?", o: ["De ida", "De ida y vuelta", "Un abono mensual", "De primera clase"], a: 1 },
    { q: "¿A qué hora sale el tren?", o: ["A las 5:15", "A las 5:45", "A las 7:00", "A las 4:15"], a: 0 },
    { q: "¿Cuánto cuesta el billete?", o: ["58 €", "75 €", "85 €", "95 €"], a: 2 },
    { q: "¿Dónde está la cafetería?", o: ["En el andén siete", "En el vagón tres", "En la estación", "No hay cafetería"], a: 1 }
  ] },
  form: { title: "Reserva en un albergue juvenil", intro: "Te llamas Ana Lee. Quieres reservar un albergue. Completa el formulario en español.", fields: [
    ["Número de noches", "tres"], ["Medio de transporte para llegar", "en tren"], ["Tipo de habitación", "habitación doble"], ["Una actividad que quieres hacer", "visitar el museo"], ["Comida que no comes", "el marisco"]
  ] },
  w2: { title: "Las vacaciones", bullets: ["¿Adónde vas de vacaciones normalmente?", "¿Cómo prefieres viajar? ¿Por qué?", "¿Qué hiciste en tus últimas vacaciones?", "¿Adónde te gustaría ir en el futuro?"],
    model: "Normalmente voy de vacaciones a la isla de Jeju con mi familia, porque mis abuelos viven allí. Prefiero viajar en avión porque es rápido y cómodo, aunque a veces es caro. En mis últimas vacaciones fui a Japón con mis padres: visitamos templos antiguos en Kioto y comimos sushi riquísimo. Hizo sol todos los días y lo pasé fenomenal. En el futuro me gustaría ir a México porque me encanta la cultura mexicana y podría practicar mi español con la gente de allí." },
  w3: [
    { title: "Un viaje desastroso", context: "Escribe un artículo para tu blog sobre unas vacaciones que salieron mal.", bullets: ["¿Adónde fuiste y con quién?", "Describe el alojamiento.", "¿Qué problemas tuviste durante el viaje?", "¿Prefieres viajar con tu familia o con tus amigos? ¿Por qué?", "¿Cómo serán tus vacaciones ideales?"],
      model: "El verano pasado fui a Italia con mis tíos y mis primos, y fue un viaje desastroso. Nos alojamos en un hotel que, según la página web, estaba cerca de la playa, pero en realidad estaba a media hora en autobús. Además, la habitación era pequeñísima y el aire acondicionado no funcionaba, así que hacía un calor horrible. El segundo día perdimos el tren a Roma porque había un atasco enorme y, cuando por fin llegamos, el museo ya había cerrado. ¡Qué mala suerte! Para mí, es mejor viajar con mis amigos porque podemos hacer lo que queremos; sin embargo, con mi familia no tengo que pagar nada. Mis vacaciones ideales serían en una isla tranquila del Caribe: me alojaría en una cabaña en la playa y haría submarinismo todos los días. Espero que el próximo viaje sea mucho mejor." },
    { title: "El transporte en mi ciudad", context: "Escribe un correo electrónico al ayuntamiento sobre el transporte en tu ciudad.", bullets: ["¿Cómo es el transporte público en tu ciudad?", "¿Cómo vas normalmente al colegio?", "Describe un problema que tuviste con el transporte.", "¿Por qué es importante usar menos el coche?", "¿Qué deberá cambiar el ayuntamiento?"] }
  ],
  speaking: { topic: "Los viajes y el transporte", qs: [
    { q: "¿Cómo vas al colegio normalmente?", model: "Normalmente voy en metro con mi mejor amiga." },
    { q: "¿Dónde pasas las vacaciones normalmente?", model: "Paso las vacaciones en la costa, en casa de mis abuelos." },
    { q: "¿Prefieres viajar en tren o en avión? ¿Por qué?", alt: "¿Qué medio de transporte prefieres? ¿Por qué?", model: "Prefiero el tren porque es más cómodo y puedes ver el paisaje, aunque el avión es más rápido." },
    { q: "Háblame de tus últimas vacaciones. ¿Qué hiciste?", alt: "¿Adónde fuiste en tus últimas vacaciones?", model: "El verano pasado fui a Vietnam con mi familia; visitamos Hanói y nos bañamos en el mar. ¡Lo pasé genial!" },
    { q: "Si pudieras viajar a cualquier país, ¿adónde irías? ¿Por qué?", alt: "¿Qué país te gustaría visitar en el futuro?", model: "Si pudiera, iría a Argentina porque me fascinan el tango y los paisajes de la Patagonia." }
  ] }
},
5: {
  reading: { title: "Cómo cambié mi vida", text: [
    "Hace un año yo llevaba una vida muy poco sana. Comía comida basura casi todos los días, bebía muchos refrescos y pasaba horas delante de la pantalla. Siempre estaba cansado y mis notas eran bastante malas.",
    "Todo cambió cuando mi médica me dijo que tenía que hacer algo. Primero, empecé a ir al colegio en bici en lugar de ir en coche con mi padre. Luego, me apunté a un club de escalada con mi primo.",
    "Ahora como mucha más fruta y verdura, y ayudo a mi madre a cocinar los fines de semana. Mi plato favorito es una ensalada de quinoa que aprendimos a preparar en un taller del ayuntamiento.",
    "Lo más difícil fue dejar el móvil por la noche, pero ahora duermo ocho horas y me siento mucho mejor. Si mis amigos me hubieran dicho hace un año que iba a cambiar tanto, no lo habría creído. Mi próximo reto es correr una media maratón en primavera."
  ], qs: [
    { t: "sa", q: "Menciona un mal hábito que tenía el autor hace un año.", k: ["basura", "refresco", "pantalla", "hora"], model: "Comía comida basura / bebía refrescos / pasaba horas delante de la pantalla." },
    { t: "mc", q: "¿Quién le dijo que tenía que cambiar?", o: ["Su padre", "Su médica", "Su primo", "Su profesor"], a: 1 },
    { t: "mc", q: "¿Cómo va ahora al colegio?", o: ["En coche", "A pie", "En bici", "En autobús"], a: 2 },
    { t: "sa", q: "¿Dónde aprendió a preparar la ensalada de quinoa?", k: ["taller", "ayuntamiento"], model: "En un taller del ayuntamiento." },
    { t: "mc", q: "¿Qué fue lo más difícil para él?", o: ["Comer verdura", "Dejar el móvil por la noche", "Ir en bici", "Hacer escalada"], a: 1 },
    { t: "sa", q: "¿Cuál es su próximo reto?", k: ["maratón", "maraton", "correr"], model: "Correr una media maratón en primavera." }
  ] },
  listening: { title: "En el restaurante", intro: "Vas a oír una conversación en un restaurante. Vas a oír la conversación dos veces.", lines: [
    ["M", "Buenas noches. ¿Qué van a tomar?"],
    ["F", "De primero, quiero la sopa de verduras, por favor. ¿El plato del día lleva carne?"],
    ["M", "Sí, es pollo asado con patatas. Si es vegetariana, le recomiendo la paella de verduras."],
    ["F", "Perfecto, la paella entonces. Y para beber, agua sin gas."],
    ["M", "¿Algo de postre?"],
    ["F", "No, gracias. Bueno… ¡un flan! Y la cuenta, por favor. ¿Se puede pagar con tarjeta?"],
    ["M", "Lo siento, hoy la máquina no funciona. Solo en efectivo."]
  ], qs: [
    { q: "¿Qué pide la clienta de primero?", o: ["Ensalada", "Sopa de verduras", "Pollo asado", "Paella"], a: 1 },
    { q: "¿Qué lleva el plato del día?", o: ["Pescado", "Pollo", "Verduras", "Cerdo"], a: 1 },
    { q: "¿Por qué el camarero recomienda la paella de verduras?", o: ["Es más barata", "La clienta es vegetariana", "Es la especialidad", "Es rápida"], a: 1 },
    { q: "¿Qué toma de postre?", o: ["Nada", "Fruta", "Un flan", "Un helado"], a: 2 },
    { q: "¿Cómo tiene que pagar?", o: ["Con tarjeta", "En efectivo", "Con el móvil", "No tiene que pagar"], a: 1 }
  ] },
  form: { title: "Ficha del club de salud", intro: "Te llamas Pablo Ortiz. Te apuntas a un club de salud. Completa la ficha en español.", fields: [
    ["Deporte que practicas", "la natación"], ["Comida sana que te gusta", "la fruta"], ["Un hábito poco sano que tienes", "como dulces"], ["Horas que duermes", "siete"], ["Tu objetivo", "estar en forma"]
  ] },
  w2: { title: "La vida sana", bullets: ["¿Qué comes normalmente?", "¿Qué deporte practicas? ¿Por qué?", "¿Qué hiciste ayer para estar sano/a?", "¿Qué cambiarás en tu vida para ser más sano/a?"],
    model: "Normalmente como bastante sano: desayuno cereales con fruta y, en el colegio, como arroz con verduras y pescado. Sin embargo, me encantan los dulces y a veces como demasiados. Practico la natación tres veces por semana porque es relajante y me ayuda a dormir mejor. Ayer fui al colegio a pie, bebí mucha agua y por la noche me acosté temprano. En el futuro voy a comer menos chocolate y dormiré ocho horas cada noche, porque quiero tener más energía para estudiar." },
  w3: [
    { title: "El medio ambiente", context: "Escribe un artículo para la revista de tu colegio sobre el medio ambiente.", bullets: ["¿Cuáles son los problemas medioambientales en tu ciudad?", "¿Qué haces tú para proteger el planeta?", "Describe una actividad ecológica que hiciste en el colegio.", "¿Por qué es importante que los jóvenes participen?", "¿Cómo será el mundo dentro de cincuenta años?"],
      model: "En mi ciudad, el problema más grave es la contaminación del aire, porque hay demasiados coches y fábricas. Además, la gente no recicla lo suficiente y hay mucha basura en las calles. Intento hacer lo que puedo: separo el plástico, el papel y el vidrio, y voy al colegio en bici en lugar de ir en coche. El mes pasado mi clase organizó una jornada de limpieza en la playa; recogimos cincuenta bolsas de basura y, al final, plantamos árboles cerca del colegio. ¡Fue agotador, pero muy gratificante! Creo que es fundamental que los jóvenes participen, porque somos nosotros quienes viviremos en el futuro. Si todos hiciéramos pequeños cambios, el planeta estaría mucho mejor. Dentro de cincuenta años espero que haya más energías renovables y que las ciudades sean más verdes, aunque temo que el cambio climático sea irreversible." },
    { title: "De compras", context: "Escribe un correo electrónico a tu amigo/amiga sobre las compras.", bullets: ["¿Dónde prefieres comprar ropa? ¿Por qué?", "¿Qué opinas de las compras por internet?", "Describe la última vez que fuiste de compras.", "¿Es importante llevar ropa de marca? Explica tu opinión.", "¿Qué comprarás con tu próximo dinero?"] }
  ],
  speaking: { topic: "La salud y la vida", qs: [
    { q: "¿Qué desayunas normalmente?", model: "Normalmente desayuno tostadas con aguacate y un zumo de naranja." },
    { q: "¿Qué deporte practicas?", model: "Practico el bádminton dos veces por semana en el colegio." },
    { q: "¿Crees que llevas una vida sana? ¿Por qué (no)?", alt: "¿Es sana tu dieta? ¿Por qué (no)?", model: "Creo que sí, porque hago deporte y como verdura, aunque a veces duermo poco por los exámenes." },
    { q: "¿Qué comiste la última vez que fuiste a un restaurante?", alt: "Háblame de la última vez que comiste fuera de casa.", model: "La última vez fui a un restaurante mexicano con mis amigos y pedí unos tacos que estaban riquísimos." },
    { q: "¿Qué harías para ayudar al medio ambiente si fueras el alcalde?", alt: "En el futuro, ¿qué harás para proteger el planeta?", model: "Si fuera el alcalde, pondría más carriles bici y prohibiría los plásticos de un solo uso." }
  ] }
}
};
