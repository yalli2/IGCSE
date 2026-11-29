MODULES.push(
{
  id: 3, es: "El mundo del trabajo", ko: "학교와 일의 세계", emoji: "💼",
  units: ["¿Qué tal tu cole?", "Las prácticas de trabajo", "El futuro"],
  vocab: [["la asignatura","과목"],["el horario","시간표"],["el recreo","쉬는 시간"],["el uniforme","교복"],["las normas","규칙"],["aprobar / suspender","합격하다 / 낙제하다"],["sacar buenas notas","좋은 점수를 받다"],["las prácticas (laborales)","직업 체험·인턴십"],["el/la jefe/a","상사"],["el sueldo","월급"],["ganar dinero","돈을 벌다"],["el trabajo a tiempo parcial","파트타임 일"],["solicitar un puesto","일자리에 지원하다"],["la entrevista","면접"],["el currículum","이력서"],["la universidad","대학교"],["el año sabático","갭이어"],["ingeniero/a","엔지니어"],["abogado/a","변호사"],["enfermero/a","간호사"]],
  grammar: [
    { id: "3A", es: "Necesidad y obligación", en: "Verbs expressing necessity and obligation", ko: "의무·필요 표현",
      exp: `<b>tener que + 원형</b> (~해야 한다, 개인적 의무): <i>Tengo que llevar uniforme.</i><br>
      <b>hay que + 원형</b> (일반적으로 ~해야 한다): <i>Hay que llegar puntual.</i><br>
      <b>deber + 원형</b> (~해야 한다, 도덕적): <i>Debes respetar a los profesores.</i><br>
      <b>necesitar + 원형/명사</b> · 금지: <b>no se puede / está prohibido + 원형</b>: <i>Está prohibido usar el móvil.</i>`,
      q: [
        "C En mi colegio [*hay que/tengo] llevar corbata.",
        "C Yo [*tengo que/hay que] estudiar para el examen de mañana.",
        "C [*Está prohibido/Prohibido es] comer en clase.",
        "G Los alumnos {deben} (deber) hacer los deberes.",
        "G Mañana mi hermano {tiene que} levantarse muy temprano.",
        "G En la biblioteca no se {puede} hablar.",
        "T You have to be punctual in the job. => Hay que ser puntual en el trabajo. | Tienes que ser puntual en el trabajo.",
        "T We mustn't use our phones in class. => No debemos usar el móvil en clase. | No podemos usar el móvil en clase. | No debemos usar los móviles en clase."
      ] },
    { id: "3B", es: "Concordancia de los adjetivos", en: "Agreement of adjectives", ko: "형용사 일치 심화",
      exp: `학교 묘사에서 실수가 많아요. 명사의 성을 먼저 확인!<br>
      ⚠️ -a로 끝나도 남성인 명사: <b>el</b> día, <b>el</b> problema, <b>el</b> idioma, <b>el</b> mapa → <i>un idioma difícil<b>o</b>?</i> ❌ → <i>un idioma <b>difícil</b></i>; <i>el problema es seri<b>o</b></i><br>
      -o로 끝나도 여성: <b>la</b> mano, <b>la</b> foto, <b>la</b> moto<br>
      색 명사로 된 형용사(naranja, rosa)는 보통 변화 없음: <i>camisas <b>naranja</b></i>`,
      q: [
        "C Las matemáticas son [*difíciles/difícil] pero [*útiles/útil].",
        "C El idioma más [*bonito/bonita] es el español.",
        "C Tenemos un problema muy [*serio/seria].",
        "C Mi uniforme es [*feo/fea] y los zapatos son [*negros/negras].",
        "G Las instalaciones de mi colegio son {modernas} (moderno).",
        "G La profesora de química es muy {estricta} (estricto).",
        "T The science labs are big and well equipped. => Los laboratorios de ciencias son grandes y están bien equipados.",
        "T My favourite subjects are history and French. => Mis asignaturas favoritas son la historia y el francés. | Mis asignaturas preferidas son la historia y el francés."
      ] },
    { id: "3C", es: "Los pronombres", en: "Pronouns", ko: "목적격 대명사",
      exp: `반복을 피하는 대명사 — <b>동사 앞</b>에 놓거나, 원형·현재분사·긍정명령 <b>끝에 붙여요</b>.<br>
      직접목적(~을): <b>me, te, lo/la, nos, os, los/las</b> · 간접목적(~에게): <b>me, te, le, nos, os, les</b><br>
      <i>¿El informe? <b>Lo</b> escribo mañana. / Voy a escribir<b>lo</b>.</i><br>
      간접+직접 둘 다: <b>le/les → se</b>: <i>Le doy el libro → <b>Se lo</b> doy.</i>`,
      q: [
        "C ¿Dónde está mi carpeta? No [*la/lo/le] encuentro.",
        "C Los deberes, [*los/las] hago después de cenar.",
        "C Mi jefe [*me/mi] dio una tarea interesante.",
        "C ¿El currículum? Voy a enviar[*lo/la] hoy.",
        "G A mis compañeros {les} gusta el recreo.",
        "X 대명사로 바꾸기 :: Compro el uniforme en el centro. => Lo compro en el centro.",
        "X se lo로 :: Le doy el regalo a mi profesora. => Se lo doy.",
        "T I'm going to call her tomorrow. => Voy a llamarla mañana. | La voy a llamar mañana."
      ] },
    { id: "3D", es: "Imperfecto y pretérito indefinido", en: "Imperfect and preterite tenses", ko: "불완료과거 vs 단순과거",
      exp: `<b>불완료과거</b> = 배경·묘사·습관 (영화의 무대) · <b>단순과거</b> = 일어난 사건 (줄거리)<br>
      <i>Cuando <b>estaba</b> en la oficina (배경), <b>sonó</b> el teléfono (사건).</i><br>
      묘사(날씨·감정·시간·나이): <i>Hacía sol, eran las nueve, estaba nerviosa.</i><br>
      직업 체험 쓰기 공식: <i>El primer día <b>llegué</b> a las ocho. La oficina <b>era</b> grande y mis compañeros <b>eran</b> amables.</i>`,
      q: [
        "C Cuando [*llegué/llegaba] a la empresa, mi jefa me saludó.",
        "C La oficina [fue/*era] moderna y [*tenía/tuvo] mucha luz.",
        "C Mientras yo [*trabajaba/trabajé], mi compañero llegó.",
        "C El año pasado [*hice/hacía] mis prácticas en un hotel.",
        "G Mis compañeros {eran} (ser) muy simpáticos.",
        "G Un día {tuve} (tener) que contestar el teléfono en inglés.",
        "G Cada día {empezaba} (empezar) a las nueve y {terminaba} (terminar) a las tres.",
        "T It was raining when I left the office. => Llovía cuando salí de la oficina. | Estaba lloviendo cuando salí de la oficina.",
        "T On the first day I was very nervous. => El primer día estaba muy nervioso. | El primer día estaba muy nerviosa."
      ] },
    { id: "3E", es: "El futuro inmediato", en: "Immediate future", ko: "가까운 미래 (ir a + 원형)",
      exp: `<b>ir (voy, vas, va, vamos, vais, van) + a + 원형</b> = ~할 것이다 (계획)<br>
      <i>El año que viene <b>voy a estudiar</b> bachillerato.</i><br>
      시간 표현: <i>mañana, esta tarde, el próximo verano, la semana que viene, después de los exámenes</i>`,
      q: [
        "G Después de los exámenes, {voy a} descansar.",
        "G Mis amigos {van a} trabajar en un campamento este verano.",
        "C ¿Qué [*vas a/vas] hacer el año que viene?",
        "C Nosotros vamos [*a hacer/hacer] prácticas en un banco.",
        "X ir a 미래로 :: Estudio medicina. (El año que viene…) => El año que viene voy a estudiar medicina.",
        "T My sister is going to look for a part-time job. => Mi hermana va a buscar un trabajo a tiempo parcial.",
        "T What are you going to do after school? => ¿Qué vas a hacer después del colegio? | ¿Qué vas a hacer después de clase?"
      ] },
    { id: "3F", es: "El futuro simple", en: "Future tense", ko: "단순미래 (~할 것이다)",
      exp: `<b>원형 전체 + 어미</b>: -é, -ás, -á, -emos, -éis, -án (모든 동사 공통!)<br>
      trabajar<b>é</b>, trabajar<b>ás</b>, trabajar<b>á</b>, trabajar<b>emos</b>, trabajar<b>éis</b>, trabajar<b>án</b><br>
      <i>En el futuro <b>viviré</b> en el extranjero y <b>hablaré</b> tres idiomas.</i><br>
      💡 IGCSE 쓰기에서 ir a + 원형과 섞어 쓰면 Range 점수에 좋아요.`,
      q: [
        "G En el futuro {trabajaré} (trabajar) en un hospital.",
        "G Mi hermano {estudiará} (estudiar) en la universidad.",
        "G ¿Dónde {vivirás} (vivir) dentro de diez años?",
        "G Nosotros {viajaremos} (viajar) por todo el mundo.",
        "C El año que viene mis padres [*comprarán/compraron] una casa nueva.",
        "X 단순미래로 :: Voy a ganar mucho dinero. => Ganaré mucho dinero.",
        "T One day I will be a famous engineer. => Un día seré un ingeniero famoso. | Un día seré una ingeniera famosa. | Algún día seré un ingeniero famoso.",
        "T Will you study abroad? => ¿Estudiarás en el extranjero?"
      ] },
    { id: "3G", es: "Raíces irregulares en el futuro", en: "Verbs with irregular stems in future", ko: "미래형 불규칙 어간",
      exp: `어미는 같고 <b>어간</b>만 바뀌어요.<br>
      tener → <b>tendr</b>é · poner → <b>pondr</b>é · salir → <b>saldr</b>é · venir → <b>vendr</b>é · poder → <b>podr</b>é · saber → <b>sabr</b>é · querer → <b>querr</b>é · haber → <b>habr</b>á · hacer → <b>har</b>é · decir → <b>dir</b>é`,
      q: [
        "G En el futuro {tendré} (tener) una familia grande.",
        "G ¿Qué {harás} (hacer) después de la universidad?",
        "G Mis amigos {podrán} (poder) viajar en el año sabático.",
        "G {Habrá} (haber) más trabajos relacionados con la tecnología.",
        "G Nosotros {saldremos} (salir) del colegio en junio.",
        "C Mañana te [*diré/deciré] la verdad.",
        "T I will have to work hard. => Tendré que trabajar mucho. | Tendré que trabajar duro.",
        "T What will you do next year? => ¿Qué harás el año que viene? | ¿Qué harás el próximo año?"
      ] },
    { id: "3H", es: "El condicional", en: "Conditional tense", ko: "조건법 (~할 텐데 / ~하고 싶다)",
      exp: `<b>원형 + -ía, -ías, -ía, -íamos, -íais, -ían</b> (미래와 같은 어간!)<br>
      <i>Me gust<b>aría</b> ser médica. Sería genial trabajar en el extranjero.</i><br>
      공손한 부탁: <i>¿Podr<b>ía</b> ayudarme?</i> · 조언: <i>Deber<b>ías</b> estudiar más.</i><br>
      🔵 고급 구조: <b>Si + 접속법 과거, + 조건법</b>: <i>Si tuviera dinero, viajar<b>ía</b>.</i> (5I 참고)`,
      q: [
        "G Me {gustaría} (gustar) trabajar con animales.",
        "G Con más dinero, mis padres {comprarían} (comprar) un coche eléctrico.",
        "G Yo nunca {trabajaría} (trabajar) en una oficina.",
        "C ¿[*Podrías/Podrás] enviarme tu currículum, por favor? (공손)",
        "C Tú [*deberías/deberás] hablar con el profesor. (조언)",
        "X 조건법으로 :: Quiero ser periodista. => Me gustaría ser periodista. | Querría ser periodista.",
        "T It would be interesting to work in another country. => Sería interesante trabajar en otro país.",
        "T I would like to do a gap year. => Me gustaría tomar un año sabático. | Me gustaría hacer un año sabático."
      ] },
    { id: "3I", es: "Irregulares en futuro y condicional", en: "Irregular verbs in the future and conditional", ko: "미래·조건 불규칙 종합",
      exp: `미래형과 조건법은 <b>같은 불규칙 어간</b>을 써요.<br>
      <table class="mini"><tr><th>원형</th><th>미래</th><th>조건</th></tr><tr><td>tener</td><td>tendré</td><td>tendría</td></tr><tr><td>hacer</td><td>haré</td><td>haría</td></tr><tr><td>decir</td><td>diré</td><td>diría</td></tr><tr><td>poder</td><td>podré</td><td>podría</td></tr><tr><td>salir</td><td>saldré</td><td>saldría</td></tr><tr><td>querer</td><td>querré</td><td>querría</td></tr><tr><td>saber</td><td>sabré</td><td>sabría</td></tr><tr><td>haber</td><td>habrá</td><td>habría</td></tr></table>`,
      q: [
        "G Si pudiera, {haría} (hacer — 조건) un voluntariado en Perú.",
        "G Mi amiga dice que {vendrá} (venir — 미래) a la fiesta.",
        "G Yo no {sabría} (saber — 조건) qué hacer sin mi móvil.",
        "G ¿{Podrías} (poder — 조건) repetir la pregunta?",
        "C En 2040 [*habrá/haberá] robots en todas las casas.",
        "C Con un buen sueldo, [*tendríamos/teneríamos] una vida cómoda.",
        "T I would say that teaching is a difficult job. => Diría que enseñar es un trabajo difícil. | Diría que ser profesor es un trabajo difícil.",
        "T They will come back in July. => Volverán en julio."
      ] },
    { id: "3J", es: "Los adverbios (2)", en: "Adverbs", ko: "부사 심화 (시간·순서)",
      exp: `글을 매끄럽게 잇는 <b>순서·시간 부사</b> — 쓰기 Range 점수에 직결!<br>
      <b>primero, luego, después, más tarde, entonces, por fin, finalmente</b><br>
      <b>ya</b> (이미) · <b>todavía / aún</b> (아직) · <b>pronto</b> (곧) · <b>enseguida</b> (곧바로) · <b>recientemente</b> · <b>actualmente</b> (현재 ⚠️ ‘실제로’ 아님!)<br>
      <i><b>Primero</b> archivé documentos, <b>luego</b> atendí a los clientes y <b>por fin</b> volví a casa.</i>`,
      q: [
        "C [*Actualmente/Actual] trabajo los sábados en una tienda.",
        "C ¿Has terminado [*ya/todavía] el informe? — No, [ya/*todavía] no.",
        "C [*Primero/Primer] leí el correo, luego llamé al cliente.",
        "G Llegué tarde, pero mi jefe me ayudó {enseguida}.",
        "G {Recientemente} (reciente) he empezado un curso de informática.",
        "T First I did the photocopies and then I went to a meeting. => Primero hice las fotocopias y luego fui a una reunión. | Primero hice las fotocopias y después fui a una reunión.",
        "T I still don't know what I want to study. => Todavía no sé qué quiero estudiar. | Aún no sé qué quiero estudiar."
      ] }
  ]
},
{
  id: 4, es: "El mundo es un pañuelo", ko: "세상은 좁다 (여행·교통·날씨)", emoji: "✈️",
  units: ["El transporte", "De vacaciones", "El tiempo"],
  vocab: [["el billete de ida y vuelta","왕복표"],["el andén","승강장"],["la estación de autobuses","버스터미널"],["el vuelo","항공편"],["perder el tren","기차를 놓치다"],["el atasco","교통체증"],["a pie / en bici / en metro","걸어서 / 자전거로 / 지하철로"],["el alojamiento","숙소"],["el albergue juvenil","유스호스텔"],["el camping","캠핑장"],["la habitación doble","더블룸"],["con vistas al mar","바다 전망의"],["hacer turismo","관광하다"],["el paisaje","풍경"],["la maleta","여행가방"],["hace sol / hace frío","해가 난다 / 춥다"],["llueve / nieva","비가 온다 / 눈이 온다"],["está nublado","흐리다"],["la tormenta","폭풍우"],["el pronóstico del tiempo","일기예보"]],
  grammar: [
    { id: "4A", es: "Las negaciones (2)", en: "Negatives", ko: "부정 표현 심화",
      exp: `여행 불평 쓰기에 유용! <b>no… nada / nadie / nunca / ningún / ni… ni / tampoco</b><br>
      <b>ningún</b>(남성 단수 명사 앞) · <b>ninguna</b> · 복수형은 거의 안 써요: <i>No hay <b>ningún</b> hotel barato.</i><br>
      부정어가 문장 맨 앞이면 no 없이: <i><b>Nadie</b> me ayudó.</i> / <i>No me ayudó <b>nadie</b>.</i>`,
      q: [
        "C No había [*ninguna/ningún] habitación libre.",
        "C [*Nadie/Nada] habló inglés en la recepción.",
        "C No fuimos ni a la playa [o/*ni] a la montaña.",
        "G El tren no llegó {nunca}. ¡Qué desastre!",
        "G No compré {nada} en el aeropuerto.",
        "X 부정문으로 :: Alguien nos ayudó con las maletas. => Nadie nos ayudó con las maletas.",
        "T There was nothing to do in the village. => No había nada que hacer en el pueblo.",
        "T I don't like flying either. => A mí tampoco me gusta volar. | Tampoco me gusta volar."
      ] },
    { id: "4B", es: "Los interrogativos (2)", en: "Interrogatives", ko: "의문문 심화 (여행 상황)",
      exp: `역·호텔·관광안내소에서 쓰는 질문 — 롤플레이 필수!<br>
      <i>¿<b>A qué hora</b> sale el próximo tren? · ¿<b>De qué</b> andén sale? · ¿<b>Cuánto</b> cuesta un billete? · ¿<b>Cuánto tiempo</b> dura el viaje? · ¿<b>Para cuántas</b> noches? · ¿<b>Con quién</b> viajas? · ¿<b>De dónde</b> eres?</i><br>
      전치사는 의문사 <b>앞</b>에 와요 (영어처럼 문장 끝 X): <i>¿<b>Con quién</b> vas?</i>`,
      q: [
        "C ¿[*A qué hora/Qué hora] llega el autobús a Sevilla?",
        "C ¿[*De qué/Qué de] andén sale el tren?",
        "C ¿[Quién con/*Con quién] fuiste de vacaciones?",
        "G ¿{Cuánto} cuesta una habitación doble?",
        "G ¿{Cuánto} tiempo dura el vuelo?",
        "X 밑줄 부분을 묻기 :: El tren sale a las diez. (a las diez) => ¿A qué hora sale el tren?",
        "T Where is the nearest bus stop? => ¿Dónde está la parada de autobús más cercana?",
        "T How long are you staying? => ¿Cuánto tiempo te quedas? | ¿Cuánto tiempo vas a quedarte? | ¿Cuánto tiempo se queda?"
      ] },
    { id: "4C", es: "Las preposiciones (2)", en: "Prepositions", ko: "전치사 심화 (por / para, 교통)",
      exp: `교통수단: <b>en</b> tren / avión / coche · 단, <b>a pie</b>, <b>a caballo</b><br>
      <b>para</b> = 목적·목적지·기한: <i>un billete <b>para</b> Valencia, <b>para</b> descansar</i><br>
      <b>por</b> = 경유·이유·교환·기간: <i>pasear <b>por</b> la playa, gracias <b>por</b>, 20 euros <b>por</b> noche, <b>por</b> la mañana</i><br>
      <b>de… a…</b> / <b>desde… hasta…</b> (~부터 ~까지)`,
      q: [
        "C Fuimos al hotel [*en/a] taxi.",
        "C Voy al colegio [en/*a] pie.",
        "C Paseamos [para/*por] el casco antiguo.",
        "C Este regalo es [*para/por] mi abuela.",
        "C La habitación cuesta 60 euros [para/*por] noche.",
        "G El vuelo {de} Seúl {a} Madrid dura trece horas.",
        "T We travelled by boat to the island. => Viajamos en barco a la isla. | Fuimos en barco a la isla.",
        "T Thank you for your help. => Gracias por tu ayuda. | Gracias por su ayuda."
      ] },
    { id: "4D", es: "El futuro inmediato (2)", en: "Immediate future tense", ko: "여행 계획 (ir a + 원형 심화)",
      exp: `여행 계획 말하기: <b>voy a + 원형</b> + 시간 표현 + 장소 + 함께하는 사람 + 이유<br>
      <i>El verano que viene <b>vamos a ir</b> a Perú porque mi madre quiere ver Machu Picchu. <b>Vamos a quedarnos</b> en un albergue.</i><br>
      재귀동사는 끝에 붙이기: <i>vamos a <b>alojarnos</b></i>`,
      q: [
        "G Este verano mi familia y yo {vamos a} ir a Colombia.",
        "G Mi hermana {va a} alojarse en un albergue juvenil.",
        "C ¿Dónde [*vais a/vais] pasar las vacaciones?",
        "C Voy a [quedo/*quedarme] en casa de mis tíos.",
        "X ir a 미래로 :: Visitamos museos. (Mañana…) => Mañana vamos a visitar museos.",
        "T Next summer we are going to go camping in the mountains. => El verano que viene vamos a ir de camping a la montaña. | El próximo verano vamos a ir de camping a la montaña. | El próximo verano vamos a hacer camping en la montaña.",
        "T Are you going to travel by plane? => ¿Vas a viajar en avión?"
      ] },
    { id: "4E", es: "Tiempos continuos: presente y pasado", en: "Continuous tenses: present and past", ko: "진행형 (estar + -ndo)",
      exp: `<b>estar + 현재분사</b>: -ar → -<b>ando</b>, -er/-ir → -<b>iendo</b><br>
      현재진행: <i>Ahora <b>estoy haciendo</b> la maleta.</i> · 과거진행: <i><b>Estaba tomando</b> el sol cuando empezó a llover.</i><br>
      불규칙: leer → le<b>yendo</b> · dormir → d<b>u</b>rmiendo · pedir → p<b>i</b>diendo · ir → <b>yendo</b><br>
      대명사는 끝에 붙일 수 있어요(악센트 추가): <i>estoy duch<b>á</b>ndo<b>me</b></i>`,
      q: [
        "G Ahora mismo {estoy escribiendo} (escribir) una postal.",
        "G Mis padres {están tomando} (tomar) el sol en la playa.",
        "G Cuando llamaste, yo {estaba durmiendo} (dormir).",
        "G ¿Qué {estás leyendo} (leer)?",
        "C Estábamos [*paseando/paseado] por el puerto cuando vimos a Ana.",
        "T It is raining a lot at the moment. => Está lloviendo mucho en este momento. | Ahora está lloviendo mucho.",
        "T We were having dinner when the storm started. => Estábamos cenando cuando empezó la tormenta."
      ] },
    { id: "4F", es: "Describir el tiempo", en: "Describing the weather", ko: "날씨 표현",
      exp: `<b>hace</b> + 명사: hace sol / calor / frío / viento / buen tiempo / mal tiempo<br>
      <b>está</b> + 형용사: está nublado / despejado · <b>hay</b> + 명사: hay niebla / tormenta<br>
      동사: <b>llueve</b> (llover) · <b>nieva</b> (nevar) · 과거: <i>hizo sol, llovió, nevó / hacía calor</i> · 미래: <i>hará frío, lloverá</i><br>
      <i>Mañana <b>hará</b> sol en el sur, pero <b>habrá</b> tormentas en el norte.</i>`,
      q: [
        "C En verano [*hace/está/hay] mucho calor en Sevilla.",
        "C Hoy [hace/*está] nublado.",
        "C En la montaña [hace/*hay] niebla.",
        "G Ayer {llovió} (llover) todo el día.",
        "G Mañana {hará} (hacer — 미래) buen tiempo.",
        "G En invierno {nieva} (nevar) mucho en los Pirineos.",
        "T When we arrived it was sunny, but then it rained. => Cuando llegamos hacía sol, pero luego llovió. | Cuando llegamos hacía sol, pero después llovió.",
        "T Tomorrow it will be windy in the north. => Mañana hará viento en el norte."
      ] },
    { id: "4G", es: "Los verbos modales", en: "Modal verbs", ko: "조동사 (poder, querer, deber, saber)",
      exp: `<b>조동사 + 원형</b><br>
      <b>poder</b> (할 수 있다/해도 된다): <i>¿Puedo pagar con tarjeta?</i> · <b>querer</b> (원하다): <i>Quiero reservar una mesa.</i><br>
      <b>deber</b> (~해야 한다) · <b>saber</b> (할 줄 안다): <i>Sé nadar.</i> · <b>soler</b> (보통 ~하다, o→ue): <i><b>Suelo</b> viajar en tren.</i>`,
      q: [
        "C ¿[*Puedo/Sé] dejar la maleta en la recepción?",
        "C Mi hermano pequeño no [puede/*sabe] montar en bici todavía. (할 줄 모름)",
        "G {Suelo} (soler) ir de vacaciones en agosto.",
        "G ¿{Quieres} (querer) venir con nosotros a la playa?",
        "G Los turistas {deben} (deber) respetar el medio ambiente.",
        "T Can I have a single room, please? => ¿Puedo tener una habitación individual, por favor? | ¿Me puede dar una habitación individual, por favor? | Quisiera una habitación individual, por favor.",
        "T We usually go to the coast. => Solemos ir a la costa. | Normalmente vamos a la costa."
      ] }
  ]
},
{
  id: 5, es: "Así es mi vida", ko: "건강·쇼핑·외식·삶", emoji: "🥗",
  units: ["Una vida sana", "De compras", "¡A comer fuera!", "¡Vivir a tope!"],
  vocab: [["llevar una vida sana","건강한 생활을 하다"],["la comida basura","정크푸드"],["dormir lo suficiente","충분히 자다"],["el estrés","스트레스"],["fumar","담배 피우다"],["la dieta equilibrada","균형 잡힌 식단"],["los grandes almacenes","백화점"],["la talla","사이즈"],["probarse","입어 보다"],["devolver","반품하다"],["la rebaja","세일"],["el/la camarero/a","종업원"],["la cuenta","계산서"],["el plato del día","오늘의 요리"],["de primero / de segundo / de postre","전채 / 메인 / 디저트"],["el medio ambiente","환경"],["el voluntariado","자원봉사"],["reciclar","재활용하다"],["la igualdad","평등"],["los derechos","권리"]],
  grammar: [
    { id: "5A", es: "El imperativo", en: "Imperatives", ko: "명령형 (tú / vosotros)",
      exp: `<b>tú 긍정</b> = 현재 3인칭 단수: <i>¡Come fruta! ¡Bebe agua!</i> · 불규칙: <b>haz, ten, ven, pon, sal, di, ve, sé</b><br>
      <b>vosotros 긍정</b> = 원형의 -r → <b>-d</b>: <i>¡Comed! ¡Bebed! ¡Id!</i><br>
      대명사는 끝에 붙이고 악센트: <i>¡Levánt<b>ate</b>! ¡Dí<b>melo</b>!</i><br>
      ⚠️ 부정명령은 접속법(5H): <i>¡<b>No comas</b> eso!</i>`,
      q: [
        "G ¡{Bebe} (beber, tú) dos litros de agua al día!",
        "G ¡{Haz} (hacer, tú) ejercicio todos los días!",
        "G ¡{Ven} (venir, tú) aquí, por favor!",
        "G Chicos, ¡{escuchad} (escuchar, vosotros) al profesor!",
        "C ¡[*Acuéstate/Acuestate/Te acuestas] temprano!",
        "C ¡[*Pon/Pone] la mesa, por favor!",
        "T Eat more vegetables! (tú) => ¡Come más verduras!",
        "T Tell me the truth! (tú) => ¡Dime la verdad!"
      ] },
    { id: "5B", es: "Dar instrucciones y consejos", en: "Giving instructions and advice", ko: "조언·지시하기",
      exp: `조언 표현 모음 (건강 쓰기 과제에 필수):<br>
      <b>Debes / Deberías + 원형</b> · <b>Tienes que + 원형</b> · <b>Es importante + 원형</b> · <b>Hay que + 원형</b><br>
      <b>Te aconsejo / Te recomiendo + 원형</b> · <b>Es mejor + 원형</b> · <b>Lo más importante es + 원형</b><br>
      🔵 고급: <b>Es importante que + 접속법</b>: <i>Es importante que <b>duermas</b> ocho horas.</i>`,
      q: [
        "C Para estar en forma, [*deberías/deberás] caminar más.",
        "C [*Es importante/Importante es] desayunar bien.",
        "C Te [*recomiendo/recomendo] dormir ocho horas.",
        "G {Hay} que evitar la comida basura.",
        "G Es mejor {beber} (beber) agua que refrescos.",
        "T You should do more exercise. => Deberías hacer más ejercicio.",
        "T It is important to sleep well. => Es importante dormir bien."
      ] },
    { id: "5C", es: "Los verbos impersonales", en: "Impersonal verbs", ko: "비인칭 표현 (se, gustar류)",
      exp: `<b>se + 3인칭</b> = (사람들이) ~한다 / ~된다: <i><b>Se habla</b> español. <b>Se venden</b> pisos. Aquí no <b>se puede</b> fumar.</i><br>
      gustar류 (간접목적어 + 동사): <b>doler</b>(아프다), <b>quedar</b>(어울리다/남다), <b>faltar</b>(부족하다), <b>importar</b>, <b>molestar</b><br>
      <i>Me <b>duele</b> la cabeza. Me <b>duelen</b> los pies. Esta camisa te <b>queda</b> bien. Me <b>quedan</b> 10 euros.</i>`,
      q: [
        "C Me [duele/*duelen] las piernas.",
        "C Esos pantalones te [*quedan/queda] grandes.",
        "C En este restaurante [*se come/come] muy bien.",
        "G A mi padre le {duele} (doler) la espalda.",
        "G En la tienda se {venden} (vender) zapatillas de deporte.",
        "T My stomach hurts. => Me duele el estómago. | Me duele la barriga.",
        "T Does this dress suit me? => ¿Me queda bien este vestido?"
      ] },
    { id: "5D", es: "El pretérito pluscuamperfecto", en: "Pluperfect tense", ko: "과거완료 (~했었다)",
      exp: `과거보다 <b>더 이전</b>의 일: <b>haber 불완료과거 + 과거분사</b><br>
      había, habías, había, habíamos, habíais, habían + comido / visto / hecho…<br>
      <i>Cuando llegué al restaurante, mis amigos ya <b>habían pedido</b>.</i> (내가 도착했을 때 이미 주문했었다)<br>
      💡 쓰기 Range 9–10 밴드의 ‘복합 구조’로 좋아요.`,
      q: [
        "G Cuando llegamos, la tienda ya {había cerrado} (cerrar).",
        "G Nunca {había probado} (probar — yo) la comida peruana antes de ese viaje.",
        "G Mis padres {habían reservado} (reservar) una mesa para las nueve.",
        "C Me dolía el estómago porque [*había comido/he comido] demasiado.",
        "C Ella me dijo que ya [*había visto/vio antes] esa película.",
        "T I had never eaten paella before. => Nunca había comido paella antes. | No había comido nunca paella antes.",
        "T When I arrived, the film had already started. => Cuando llegué, la película ya había empezado. | Cuando llegué, la película ya había comenzado."
      ] },
    { id: "5E", es: "Los números ordinales", en: "Ordinal numbers", ko: "서수",
      exp: `primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo<br>
      형용사처럼 일치: <i>la segund<b>a</b> planta</i> · 남성 단수 앞 <b>primer, tercer</b>: <i>el <b>primer</b> piso, el <b>tercer</b> día</i><br>
      백화점: <i>La ropa de mujer está en la <b>cuarta</b> planta.</i>`,
      q: [
        "C La sección de deportes está en la [*tercera/tercer] planta.",
        "C Es mi [primero/*primer] día de rebajas.",
        "G Los zapatos están en la {quinta} (5ª) planta.",
        "G Vivo en el {segundo} (2º) piso.",
        "G Es la {primera} (1ª) vez que vengo a esta tienda.",
        "T The toilets are on the first floor. => Los servicios están en la primera planta. | Los aseos están en la primera planta. | Los baños están en el primer piso."
      ] },
    { id: "5F", es: "Los pronombres disyuntivos", en: "Disjunctive pronouns", ko: "전치격 대명사 (para mí…)",
      exp: `전치사 뒤 대명사: <b>mí, ti, él, ella, usted, nosotros, vosotros, ellos, ellas, ustedes</b><br>
      <i>para <b>mí</b>, sin <b>ti</b>, con <b>ella</b></i> · ⚠️ <b>con + mí = conmigo</b>, <b>con + ti = contigo</b><br>
      강조: <i><b>A mí</b> me gusta el pescado, pero <b>a él</b> no.</i> (mí에는 악센트! mi = 나의)`,
      q: [
        "C ¿Quieres venir [con mí/*conmigo] al mercado?",
        "C Este regalo es para [*ti/tí/te].",
        "C [*A mí/A mi] me encanta la comida mexicana.",
        "G No puedo ir sin {ti}. (너 없이)",
        "G ¿Vas al restaurante con {nosotros}?",
        "T I'll go with you (tú) to the shopping centre. => Voy contigo al centro comercial. | Iré contigo al centro comercial.",
        "T For me, health is the most important thing. => Para mí, la salud es lo más importante."
      ] },
    { id: "5G", es: "Dar opiniones (2)", en: "Giving opinions", ko: "의견 심화 (근거·반론)",
      exp: `🔵 A등급 의견 표현 — 두 관점을 비교하고 결론 내리기:<br>
      <b>Por un lado… por otro lado…</b> · <b>Sin embargo</b> · <b>Además</b> · <b>Aunque</b> · <b>Por eso / Por lo tanto</b><br>
      <b>Estoy de acuerdo / No estoy de acuerdo con…</b> · <b>Es verdad que…</b> · <b>A mi parecer…</b><br>
      ⚠️ 부정 의견 + 접속법: <i><b>No creo que</b> la comida rápida <b>sea</b> sana.</i>`,
      q: [
        "C [*Por un lado/Por uno lado], la comida rápida es barata; por otro lado, no es sana.",
        "C Me gusta el deporte; [*sin embargo/por eso], no tengo tiempo.",
        "C No creo que [es/*sea] buena idea.",
        "G Estoy de {acuerdo} contigo: hay que comer más fruta.",
        "G Hago ejercicio cada día; {por eso} estoy en forma.",
        "T Although it is expensive, I prefer organic food. => Aunque es cara, prefiero la comida ecológica. | Aunque es cara, prefiero la comida orgánica.",
        "T I don't think that social media is dangerous. => No creo que las redes sociales sean peligrosas."
      ] },
    { id: "5H", es: "Imperativo y presente de subjuntivo", en: "Imperative and present subjunctive", ko: "부정명령·접속법 현재",
      exp: `접속법 현재 = <b>yo 현재형에서 -o를 떼고 반대 모음</b>: hablo → habl<b>e</b> · como → com<b>a</b> · tengo → teng<b>a</b> · hago → hag<b>a</b><br>
      불규칙: ser → <b>sea</b> · ir → <b>vaya</b> · estar → <b>esté</b> · saber → <b>sepa</b> · dar → <b>dé</b><br>
      쓰임: ① <b>부정명령</b> <i>¡No <b>fumes</b>! ¡No <b>comáis</b> tanto!</i> ② <b>Quiero que / Espero que / Es importante que + 접속법</b> ③ <b>Cuando + 접속법</b> (미래): <i>Cuando <b>sea</b> mayor, viviré en Chile.</i>`,
      q: [
        "G ¡No {bebas} (beber, tú) tantos refrescos!",
        "G Espero que {haga} (hacer) buen tiempo el sábado.",
        "G Mis padres quieren que yo {estudie} (estudiar) medicina.",
        "G Cuando {sea} (ser) mayor, trabajaré en una ONG.",
        "C ¡No [*vayas/vas] a ese restaurante, es carísimo!",
        "C Es importante que [comemos/*comamos] de forma equilibrada.",
        "T Don't eat so much junk food! (tú) => ¡No comas tanta comida basura!",
        "T I hope that you (tú) feel better soon. => Espero que te sientas mejor pronto. | Espero que te mejores pronto."
      ] },
    { id: "5I", es: "El imperfecto de subjuntivo", en: "Imperfect subjunctive", ko: "접속법 과거 (Si tuviera…)",
      exp: `<b>단순과거 3인칭 복수</b>에서 -ron을 떼고 <b>-ra</b>: tuvie<b>ron</b> → tuvie<b>ra</b> · fue<b>ron</b> → fue<b>ra</b> · pudie<b>ron</b> → pudie<b>ra</b><br>
      -ra, -ras, -ra, <b>-ramos</b>(악센트!), -rais, -ran: tuviéramos<br>
      ⭐ <b>Si + 접속법 과거, + 조건법</b> (가정): <i>Si <b>tuviera</b> más tiempo, <b>haría</b> más deporte.</i><br>
      <i>Me gustaría que <b>hubiera</b> menos contaminación.</i>`,
      q: [
        "G Si {tuviera} (tener) mucho dinero, ayudaría a los pobres.",
        "G Si {pudiera} (poder) cambiar algo, reduciría la contaminación.",
        "G Si mi ciudad {fuera} (ser) más verde, sería más sana.",
        "G Me gustaría que {hubiera} (haber) más carriles bici.",
        "C Si [*ganara/gano] la lotería, [*viajaría/viajaré] por el mundo.",
        "C Si nosotros [*hiciéramos/hacíamos] más ejercicio, estaríamos en forma.",
        "T If I were rich, I would build a hospital. => Si fuera rico, construiría un hospital. | Si fuera rica, construiría un hospital.",
        "T If I had time, I would do volunteering. => Si tuviera tiempo, haría voluntariado. | Si tuviera tiempo, haría un voluntariado."
      ] }
  ]
});
