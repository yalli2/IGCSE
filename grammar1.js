// IGCSE Español 0530 — 문법 연습 (Cambridge IGCSE Workbook의 모듈·문법 구성을 따르되 문장은 새로 작성)
// 문항 형식
//  C  고르기   : 문장 속 [보기1/*정답/보기3]  (* = 정답, 한 문장에 여러 개 가능)
//  G  빈칸     : 문장 속 {정답|다른정답}  (괄호 안 동사원형 등 힌트)
//  T  영작     : English => Español | 다른 답
//  X  바꿔 쓰기 : 지시 :: 원문 => 정답 | 다른 답
const MODULES = [
{
  id: 1, es: "Así soy yo", ko: "나는 이런 사람", emoji: "🙋",
  units: ["Mi familia y yo", "¿Cómo es tu casa?", "Mi barrio"],
  vocab: [["la familia","가족"],["los padres","부모님"],["el hermano mayor / menor","형·오빠 / 남동생"],["el/la primo/a","사촌"],["los abuelos","조부모"],["hijo único / hija única","외동"],["llevarse bien con","~와 사이가 좋다"],["el piso / el apartamento","아파트"],["la casa adosada","연립주택"],["el dormitorio","침실"],["la cocina","부엌"],["el salón","거실"],["el cuarto de baño","욕실"],["el jardín","정원"],["las afueras","교외"],["el barrio","동네"],["tranquilo/a ↔ ruidoso/a","조용한 ↔ 시끄러운"],["el ayuntamiento","시청"],["el polideportivo","종합체육관"],["la contaminación","오염"]],
  grammar: [
    { id: "1A", es: "Palabras interrogativas", en: "Question words", ko: "의문사",
      exp: `의문사에는 <b>항상 악센트</b>가 붙고, 질문은 <b>¿ … ?</b>로 감싸요.<br>
      <table class="mini"><tr><td>¿Cómo?</td><td>어떻게</td><td>¿Cuándo?</td><td>언제</td></tr><tr><td>¿Dónde? / ¿Adónde?</td><td>어디 / 어디로</td><td>¿Por qué?</td><td>왜</td></tr><tr><td>¿Qué?</td><td>무엇</td><td>¿Quién(es)?</td><td>누구</td></tr><tr><td>¿Cuál(es)?</td><td>어느 것</td><td>¿Cuánto/a/os/as?</td><td>얼마나·몇</td></tr></table>
      ⚠️ <b>¿Cuánto?</b>는 뒤 명사의 성·수에 맞춰요: ¿Cuánt<b>as</b> hermanas? ¿Cuánt<b>o</b> dinero?<br>
      평서문 → 의문문: 어순을 바꾸거나(¿Tiene Ana un gato?) 억양만 올려요(¿Ana tiene un gato?).`,
      q: [
        "C ¿[*Cuántos/Cuántas] primos tienes?",
        "C ¿[Cuánto/*Cuánta] leche bebes al día?",
        "C ¿[Dónde/*Adónde] vas los sábados?",
        "C ¿[Qué/*Cuál] es tu número de teléfono?",
        "G ¿{Cómo} te llamas? — Me llamo Lucía.",
        "G ¿{Cuándo} es tu cumpleaños? — Es el 3 de mayo.",
        "G ¿{Por qué} estudias español? — Porque me encanta.",
        "G ¿{Quién} es tu profesor favorito? — El señor Gómez.",
        "X 의문문으로 바꾸기 :: Tu hermano trabaja en un banco. => ¿Tu hermano trabaja en un banco? | ¿Trabaja tu hermano en un banco?",
        "T How many people are there in your family? => ¿Cuántas personas hay en tu familia? | ¿Cuántas personas sois en tu familia?"
      ] },
    { id: "1B", es: "Presente de cuatro verbos clave", en: "Present tense of four key verbs", ko: "핵심 동사 4개 현재형",
      exp: `자기소개의 기본 4동사: <b>ser</b>(~이다), <b>tener</b>(가지다), <b>vivir</b>(살다), <b>llamarse</b>(이름이 ~이다)
      <table class="mini conj"><tr><th></th><th>ser</th><th>tener</th><th>vivir</th><th>llamarse</th></tr>
      <tr><td>yo</td><td>soy</td><td>tengo</td><td>vivo</td><td>me llamo</td></tr><tr><td>tú</td><td>eres</td><td>tienes</td><td>vives</td><td>te llamas</td></tr><tr><td>él/ella/usted</td><td>es</td><td>tiene</td><td>vive</td><td>se llama</td></tr><tr><td>nosotros</td><td>somos</td><td>tenemos</td><td>vivimos</td><td>nos llamamos</td></tr><tr><td>vosotros</td><td>sois</td><td>tenéis</td><td>vivís</td><td>os llamáis</td></tr><tr><td>ellos/ellas/ustedes</td><td>son</td><td>tienen</td><td>viven</td><td>se llaman</td></tr></table>
      스페인어는 주어를 자주 생략해요: <i>Tengo 15 años.</i> (나이는 <b>tener</b>!)`,
      q: [
        "G Mi hermana {tiene} (tener) diecisiete años.",
        "G Nosotros {vivimos} (vivir) en las afueras de Madrid.",
        "G ¿Cómo {se llaman} (llamarse) tus abuelos?",
        "G Vosotros {sois} (ser) muy simpáticos.",
        "G Yo no {tengo} (tener) mascotas.",
        "C Mis padres [*son/están/tienen] de Corea del Sur.",
        "C ¿Dónde [vives/*vive] tu mejor amiga?",
        "T My name is Daniel and I am fifteen years old. => Me llamo Daniel y tengo quince años.",
        "T We live in a small flat. => Vivimos en un piso pequeño. | Vivimos en un apartamento pequeño.",
        "T Are you (tú) Spanish? => ¿Eres español? | ¿Eres española?"
      ] },
    { id: "1C", es: "Los adjetivos", en: "Adjectives", ko: "형용사 (성·수 일치)",
      exp: `형용사는 꾸미는 명사의 <b>성(남/여)</b>과 <b>수(단/복)</b>에 맞춰요. 보통 명사 <b>뒤</b>에 놓아요.
      <table class="mini"><tr><th>유형</th><th>남단</th><th>여단</th><th>남복</th><th>여복</th></tr>
      <tr><td>-o</td><td>alto</td><td>alta</td><td>altos</td><td>altas</td></tr><tr><td>-e</td><td>inteligente</td><td>inteligente</td><td>inteligentes</td><td>inteligentes</td></tr><tr><td>자음</td><td>azul</td><td>azul</td><td>azules</td><td>azules</td></tr><tr><td>-or / 국적</td><td>trabajador / inglés</td><td>trabajadora / inglesa</td><td>trabajadores / ingleses</td><td>trabajadoras / inglesas</td></tr></table>
      남녀가 섞이면 <b>남성 복수</b>: <i>Mi padre y mi madre son altos.</i>`,
      q: [
        "C Mi abuela es muy [*divertida/divertido/divertidas].",
        "C Tengo los ojos [verde/*verdes] y el pelo [*rizado/rizada].",
        "C Mis primas son [*habladoras/hablador/habladores].",
        "C La casa de mis tíos es [*azul/azula/azules].",
        "G Mi hermano es {perezoso} (perezoso), pero mi hermana es {trabajadora} (trabajador).",
        "G Las profesoras de mi colegio son muy {pacientes} (paciente).",
        "G Mi mejor amiga es {inglesa} (inglés).",
        "T My brothers are tall and funny. => Mis hermanos son altos y divertidos.",
        "T She has short, straight hair. => Tiene el pelo corto y liso.",
        "X 여성형 문장으로 :: Mi tío es alto, delgado y muy hablador. => Mi tía es alta, delgada y muy habladora."
      ] },
    { id: "1D", es: "¿Desde cuándo? ¿Cuánto tiempo hace?", en: "How long?", ko: "~한 지 얼마나 됐나 (desde hace)",
      exp: `지금도 계속되는 일의 기간은 <b>현재형</b>으로 말해요! (영어의 have been ~ing)<br>
      ① <b>현재형 + desde hace + 기간</b>: <i>Vivo aquí <b>desde hace</b> cinco años.</i> 여기 산 지 5년 됐어요.<br>
      ② <b>Hace + 기간 + que + 현재형</b>: <i><b>Hace</b> cinco años <b>que</b> vivo aquí.</i><br>
      ③ <b>desde + 시점</b>: <i>Estudio español <b>desde</b> 2022.</i><br>
      질문: <i>¿Desde cuándo vives aquí?</i> / <i>¿Cuánto tiempo hace que estudias español?</i>`,
      q: [
        "C Vivo en Seúl [*desde hace/hace/desde] diez años.",
        "C [*Hace/Desde/Desde hace] dos años que toco el piano.",
        "C Juego al tenis [hace/*desde] 2021.",
        "G Mi padre trabaja en el hospital {desde hace} tres años.",
        "G ¿Cuánto tiempo {hace} que conoces a Marta?",
        "X ‘desde hace’ 문장으로 :: Hace seis meses que aprendo coreano. => Aprendo coreano desde hace seis meses.",
        "T I have been living in this house for four years. => Vivo en esta casa desde hace cuatro años. | Hace cuatro años que vivo en esta casa.",
        "T How long have you been learning Spanish? => ¿Cuánto tiempo hace que aprendes español? | ¿Desde cuándo aprendes español? | ¿Cuánto tiempo hace que estudias español?"
      ] },
    { id: "1E", es: "Las preposiciones", en: "Using prepositions", ko: "전치사 (위치)",
      exp: `집·동네 묘사에 꼭 필요한 위치 표현:<br>
      <b>en</b> (안에·위에) · <b>encima de</b> (위에) · <b>debajo de</b> (아래) · <b>delante de</b> (앞) · <b>detrás de</b> (뒤) · <b>al lado de</b> (옆) · <b>enfrente de</b> (맞은편) · <b>entre</b> (사이) · <b>cerca de / lejos de</b> (가까이/멀리) · <b>a la derecha / izquierda de</b> (오른쪽/왼쪽)<br>
      ⚠️ <b>de + el = del</b>, <b>a + el = al</b>: <i>al lado <b>del</b> parque</i>, <i>Voy <b>al</b> cine.</i>`,
      q: [
        "C El gato duerme [*debajo de/entre/en] la cama.",
        "C Mi casa está al lado [de el/*del] supermercado.",
        "C La farmacia está [*entre/encima] el banco y el café.",
        "C Los domingos vamos [a el/*al] polideportivo.",
        "G El colegio está muy {cerca} de mi casa: solo cinco minutos a pie.",
        "G Hay un espejo {encima} del lavabo.",
        "T The bank is opposite the station. => El banco está enfrente de la estación.",
        "T My bedroom is next to the bathroom. => Mi dormitorio está al lado del cuarto de baño. | Mi habitación está al lado del baño. | Mi dormitorio está al lado del baño."
      ] },
    { id: "1F", es: "Los verbos reflexivos", en: "Reflexive verbs", ko: "재귀동사 (일과)",
      exp: `자기 자신에게 하는 동작: 동사 앞에 <b>me, te, se, nos, os, se</b>.<br>
      <i>levantarse</i> → <b>me levanto</b>, te levantas, se levanta, nos levantamos, os levantáis, se levantan<br>
      일과 동사: despertarse(e→ie), levantarse, ducharse, lavarse los dientes, vestirse(e→i), acostarse(o→ue)<br>
      원형과 함께면 끝에 붙여도 돼요: <i>Voy a <b>ducharme</b>.</i> = <i><b>Me</b> voy a duchar.</i>`,
      q: [
        "G Yo {me levanto} (levantarse) a las siete.",
        "G Mi hermano {se ducha} (ducharse) por la noche.",
        "G Nosotros {nos acostamos} (acostarse) a las once.",
        "G ¿A qué hora {te despiertas} (despertarse) los domingos?",
        "C Mis padres [*se/me/nos] visten muy rápido.",
        "C Antes de salir, voy a [lavo/*lavarme] los dientes.",
        "T I get up at half past seven. => Me levanto a las siete y media.",
        "T Then I have a shower and get dressed. => Luego me ducho y me visto. | Después me ducho y me visto."
      ] },
    { id: "1G", es: "Ser, estar y hay", en: "Ser, estar and hay", ko: "ser / estar / hay 구별",
      exp: `<b>ser</b> = 본질·특징·국적·직업·시간 (<i>Mi barrio <b>es</b> tranquilo.</i>)<br>
      <b>estar</b> = <b>위치</b>와 일시적 상태 (<i>El parque <b>está</b> cerca. Estoy cansado.</i>)<br>
      <b>hay</b> = ~이 있다 (존재, 단·복수 모두 hay) (<i><b>Hay</b> un cine y dos parques.</i>)<br>
      💡 hay + 부정관사/숫자, estar + 정관사: <i>Hay <b>un</b> museo. <b>El</b> museo está en el centro.</i>`,
      q: [
        "C En mi barrio [*hay/está/es] muchas tiendas.",
        "C Madrid [está/*es] la capital de España.",
        "C El polideportivo [es/*está] al lado del instituto.",
        "C Hoy mi madre [es/*está] enferma.",
        "C Mi ciudad [*es/está] grande y moderna.",
        "G {Hay} dos supermercados cerca de mi casa.",
        "G La biblioteca {está} enfrente del ayuntamiento.",
        "T There is a big park in my town, but there isn't a cinema. => Hay un parque grande en mi ciudad, pero no hay cine. | En mi ciudad hay un parque grande, pero no hay cine. | Hay un parque grande en mi pueblo, pero no hay cine.",
        "T The shops are near the beach. => Las tiendas están cerca de la playa."
      ] },
    { id: "1H", es: "El pretérito imperfecto", en: "Imperfect tense", ko: "불완료과거 (예전에 ~하곤 했다)",
      exp: `과거의 <b>습관·묘사·배경</b>: “어렸을 때 ~했었다 / ~였다”<br>
      -ar: habl<b>aba</b>, -abas, -aba, -ábamos, -abais, -aban · -er/-ir: com<b>ía</b>, -ías, -ía, -íamos, -íais, -ían<br>
      불규칙은 3개뿐! <b>ser</b>: era… · <b>ir</b>: iba… · <b>ver</b>: veía…<br>
      신호어: <i>cuando era pequeño/a, antes, siempre, todos los días, de niño/a</i><br>
      <i>Cuando <b>era</b> pequeña, <b>vivía</b> en un pueblo y <b>había</b> un río.</i>`,
      q: [
        "G Cuando {era} (ser) pequeño, {vivía} (vivir) en Busan.",
        "G Antes mi barrio {tenía} (tener) más tiendas.",
        "G De niños, mis primos y yo {jugábamos} (jugar) en el parque.",
        "G Mi abuela siempre {iba} (ir) al mercado los sábados.",
        "C Antes [*había/hubo/hay] un cine en la plaza.",
        "C Cuando tenía diez años, [*veía/vi] dibujos animados todos los días.",
        "X 불완료과거로 :: Ahora vivo en una ciudad ruidosa. (Antes…) => Antes vivía en una ciudad ruidosa.",
        "T When I was little, I used to live in the countryside. => Cuando era pequeño, vivía en el campo. | Cuando era pequeña, vivía en el campo. | De pequeño vivía en el campo.",
        "T There used to be a lot of noise. => Había mucho ruido."
      ] }
  ]
},
{
  id: 2, es: "Gente joven", ko: "청소년의 삶", emoji: "🎧",
  units: ["El tiempo libre", "¿Cómo te enteras?", "¿A quién admiras?"],
  vocab: [["el tiempo libre","여가 시간"],["el ocio","여가 활동"],["salir con amigos","친구들과 놀러 나가다"],["ir de compras","쇼핑하다"],["tocar un instrumento","악기를 연주하다"],["practicar deporte","운동하다"],["la serie","드라마"],["la película de terror / de ciencia ficción","공포 / SF 영화"],["las noticias","뉴스"],["el periódico","신문"],["las redes sociales","SNS"],["descargar","다운로드하다"],["enterarse de","~을 알게 되다"],["el/la cantante","가수"],["el/la deportista","운동선수"],["admirar","존경하다"],["el modelo a seguir","롤모델"],["valiente","용감한"],["generoso/a","너그러운"],["la fama","명성"]],
  grammar: [
    { id: "2A", es: "Presente de los verbos regulares", en: "Present tense of regular verbs", ko: "규칙동사 현재형",
      exp: `어미를 떼고 인칭 어미를 붙여요.
      <table class="mini conj"><tr><th></th><th>-ar (bailar)</th><th>-er (leer)</th><th>-ir (escribir)</th></tr>
      <tr><td>yo</td><td>bailo</td><td>leo</td><td>escribo</td></tr><tr><td>tú</td><td>bailas</td><td>lees</td><td>escribes</td></tr><tr><td>él/ella</td><td>baila</td><td>lee</td><td>escribe</td></tr><tr><td>nosotros</td><td>bailamos</td><td>leemos</td><td>escribimos</td></tr><tr><td>vosotros</td><td>bailáis</td><td>leéis</td><td>escribís</td></tr><tr><td>ellos</td><td>bailan</td><td>leen</td><td>escriben</td></tr></table>`,
      q: [
        "G Los fines de semana {escucho} (escuchar) música y {leo} (leer) cómics.",
        "G Mi hermana {chatea} (chatear) con sus amigas todas las noches.",
        "G ¿Tú {bebes} (beber) café?",
        "G Mis amigos y yo {montamos} (montar) en bici los domingos.",
        "G Vosotros {vivís} (vivir) muy lejos del centro.",
        "C Mis padres [*ven/veis/vemos] las noticias a las nueve.",
        "T My friends and I watch films on Fridays. => Mis amigos y yo vemos películas los viernes.",
        "T Do you (tú) use social media every day? => ¿Usas las redes sociales todos los días?"
      ] },
    { id: "2B", es: "Verbos con cambio de raíz", en: "Radical-changing verbs", ko: "어간변화 동사",
      exp: `강세 받는 어간 모음이 바뀌어요 — 단 <b>nosotros·vosotros는 그대로!</b> (“신발 모양” 동사)<br>
      <b>e→ie</b>: querer → qu<b>ie</b>ro · preferir · empezar · pensar · entender<br>
      <b>o→ue</b>: poder → p<b>ue</b>do · dormir · volver · costar · encontrar<br>
      <b>u→ue</b>: jugar → j<b>ue</b>go · <b>e→i</b>: pedir → p<b>i</b>do · repetir · vestirse<br>
      <i>Juego al fútbol, pero mis amigos y yo jugamos al baloncesto.</i>`,
      q: [
        "G Yo {prefiero} (preferir) las películas de acción.",
        "G Mi hermano {juega} (jugar) a los videojuegos demasiado.",
        "G Nosotros {podemos} (poder) salir hasta las diez.",
        "G ¿Cuánto {cuesta} (costar) la entrada del cine?",
        "G Siempre {pido} (pedir) una pizza cuando salgo con mis amigos.",
        "C Mis amigos [*quieren/queren] ir al concierto, pero yo no [*quiero/quero].",
        "C Vosotros [duermen/*dormís] muy poco.",
        "T The film starts at eight. => La película empieza a las ocho.",
        "T I can't go out tonight because I have to study. => No puedo salir esta noche porque tengo que estudiar."
      ] },
    { id: "2C", es: "Presente de los verbos irregulares", en: "Present tense of irregular verbs", ko: "불규칙동사 현재형",
      exp: `특히 <b>yo</b>형이 불규칙인 동사가 많아요.<br>
      <b>-go</b>: hacer → ha<b>go</b> · salir → sal<b>go</b> · poner → pon<b>go</b> · traer → trai<b>go</b> · tener → ten<b>go</b> · venir → ven<b>go</b> · decir → di<b>go</b><br>
      <b>-oy</b>: ser → s<b>oy</b> · estar → est<b>oy</b> · ir → v<b>oy</b> · dar → d<b>oy</b><br>
      기타: saber → s<b>é</b> · conocer → cono<b>zco</b> · ver → v<b>eo</b><br>
      <b>ir</b>: voy, vas, va, vamos, vais, van`,
      q: [
        "G Los sábados {salgo} (salir) con mis amigos.",
        "G Yo {hago} (hacer) los deberes después de cenar.",
        "G No {sé} (saber) nadar muy bien.",
        "G Mis padres {van} (ir) al gimnasio los martes.",
        "G ¿{Conoces} (conocer) a la nueva profesora?",
        "C Yo [*pongo/pono] la mesa y mi hermano lava los platos.",
        "C ¿Qué [haces/*hacéis] vosotros esta tarde?",
        "T I always tell the truth. => Siempre digo la verdad.",
        "T We go to the beach in summer. => Vamos a la playa en verano."
      ] },
    { id: "2D", es: "El pretérito indefinido", en: "Preterite tense", ko: "단순과거 (끝난 일)",
      exp: `과거 특정 시점에 <b>끝난 일</b>: ayer, el fin de semana pasado, en 2023, hace dos días…<br>
      -ar: habl<b>é</b>, -aste, <b>-ó</b>, -amos, -asteis, -aron · -er/-ir: com<b>í</b>, -iste, <b>-ió</b>, -imos, -isteis, -ieron<br>
      불규칙: <b>ir/ser</b> fui, fuiste, fue, fuimos, fuisteis, fueron · <b>hacer</b> hice, hiciste, <b>hizo</b>… · <b>tener</b> tuve · <b>estar</b> estuve · <b>ver</b> vi, vio<br>
      철자 변화(yo): jugar → ju<b>gué</b> · llegar → lle<b>gué</b> · tocar → to<b>qué</b> · empezar → empe<b>cé</b>`,
      q: [
        "G Ayer {vi} (ver) una película de terror con mi primo.",
        "G El sábado pasado mis amigos {fueron} (ir) a un concierto.",
        "G ¿Qué {hiciste} (hacer) el fin de semana?",
        "G Yo {jugué} (jugar) al voleibol en la playa.",
        "G Mi madre {leyó} (leer) el periódico en el tren.",
        "C Anoche nosotros [*cenamos/cenábamos] en un restaurante italiano. (끝난 한 번의 일)",
        "C El concierto [*fue/era] increíble.",
        "T Last summer I went to Mexico with my family. => El verano pasado fui a México con mi familia.",
        "T We watched the news and then I read a book. => Vimos las noticias y luego leí un libro. | Vimos las noticias y después leí un libro."
      ] },
    { id: "2E", es: "Expresar opiniones", en: "Expressing opinions", ko: "의견 말하기",
      exp: `IGCSE 쓰기·말하기 점수의 핵심! 의견 + <b>이유</b>를 꼭 함께.<br>
      <b>Me gusta / Me encanta / Me interesa / Me aburre</b> + 단수·원형 · <b>Me gustan / Me encantan</b> + 복수<br>
      <b>Pienso que / Creo que / En mi opinión / Para mí / Me parece que</b> …<br>
      <b>Lo que más me gusta es…</b> (내가 가장 좋아하는 건) · <b>Lo bueno / Lo malo es que…</b><br>
      다른 사람: <b>A mi hermano le</b> gusta… · <b>A mis padres les</b> encantan…`,
      q: [
        "C Me [gusta/*gustan] las series de comedia.",
        "C A mi padre [*le/les/me] encanta el fútbol.",
        "C A mis amigos [le/*les] interesa la música.",
        "C [*Lo que/Que] más me gusta es salir con mis amigos.",
        "G {Pienso} que las redes sociales son útiles, pero peligrosas.",
        "G A mí no me {gustan} (gustar) los programas de telerrealidad.",
        "T In my opinion, documentaries are interesting because you learn a lot. => En mi opinión, los documentales son interesantes porque aprendes mucho. | En mi opinión, los documentales son interesantes porque se aprende mucho.",
        "T My sister loves horror films. => A mi hermana le encantan las películas de terror."
      ] },
    { id: "2F", es: "Usar el infinitivo", en: "Using infinitives", ko: "동사원형 활용",
      exp: `동사원형(-ar/-er/-ir)이 쓰이는 자리:<br>
      ① 동사 + 원형: <i>Me gusta <b>nadar</b>. Quiero <b>ir</b>. Prefiero <b>quedarme</b> en casa.</i><br>
      ② 전치사 + 원형: <i>antes de <b>salir</b>, después de <b>comer</b>, sin <b>hablar</b>, para <b>aprender</b></i><br>
      ③ 주어처럼: <i><b>Leer</b> es relajante.</i> (~하는 것은)<br>
      ④ <b>al + 원형</b> = ~할 때: <i>Al <b>llegar</b> a casa, ceno.</i>`,
      q: [
        "C Después de [*cenar/ceno], veo la tele.",
        "C Me encanta [toco/*tocar] la guitarra.",
        "C [*Hacer/Hago] deporte es bueno para la salud.",
        "G Uso internet para {buscar} (buscar) información.",
        "G Antes de {salir} (salir), siempre miro el móvil.",
        "X 원형을 주어로 :: Es divertido cuando bailo. => Bailar es divertido.",
        "T I prefer to stay at home on Sundays. => Prefiero quedarme en casa los domingos.",
        "T Before going to bed, I read for half an hour. => Antes de acostarme, leo media hora. | Antes de ir a la cama, leo media hora."
      ] },
    { id: "2G", es: "Las negaciones", en: "Negatives", ko: "부정 표현",
      exp: `동사 앞에 <b>no</b>. 다른 부정어는 동사 뒤에 오면 <b>no + 동사 + 부정어</b> (이중 부정 OK!)<br>
      <b>nunca / jamás</b> (절대·한 번도) · <b>nada</b> (아무것도) · <b>nadie</b> (아무도) · <b>ni… ni…</b> (~도 ~도 아닌) · <b>tampoco</b> (~도 역시 아니다) · <b>ningún/ninguna</b><br>
      <i><b>No</b> veo <b>nunca</b> la tele. = <b>Nunca</b> veo la tele.</i> · <i><b>No</b> me gusta <b>ni</b> el rap <b>ni</b> el reguetón.</i>`,
      q: [
        "C No leo [*nunca/siempre] el periódico.",
        "C No hay [*nadie/nada] en el parque.",
        "C No me gusta el jazz. — A mí [también/*tampoco].",
        "G No tengo {ningún} videojuego nuevo.",
        "G No como {ni} carne {ni} pescado.",
        "X 부정문으로 :: Siempre escucho la radio. => Nunca escucho la radio. | No escucho nunca la radio.",
        "T Nobody in my family watches TV. => Nadie en mi familia ve la tele. | Nadie de mi familia ve la televisión. | Nadie en mi familia ve la televisión.",
        "T I don't do anything at the weekend. => No hago nada el fin de semana. | No hago nada los fines de semana."
      ] },
    { id: "2H", es: "Los adverbios", en: "Using adverbs", ko: "부사 (빈도·방식)",
      exp: `형용사 <b>여성형 + -mente</b> = 부사: rápida → rápida<b>mente</b> · fácil → fácil<b>mente</b><br>
      둘을 나열하면 앞 것은 -mente 생략: <i>lenta y cuidadosa<b>mente</b></i><br>
      빈도: <b>siempre, a menudo, a veces, de vez en cuando, casi nunca, nunca, todos los días, una vez a la semana</b><br>
      불규칙: bien(잘), mal(못), mucho, poco, demasiado`,
      q: [
        "G Mi hermano habla {rápidamente} (rápido).",
        "G {Normalmente} (normal) me levanto a las siete.",
        "G Ella resolvió el problema {fácilmente} (fácil).",
        "C Juego al tenis [*bien/bueno].",
        "C Voy al cine [*de vez en cuando/demasiado cuando].",
        "T I usually go to the gym twice a week. => Normalmente voy al gimnasio dos veces a la semana. | Normalmente voy al gimnasio dos veces por semana.",
        "T She sings really well. => Canta muy bien. | Ella canta muy bien."
      ] },
    { id: "2I", es: "Los comparativos", en: "Using comparatives", ko: "비교급",
      exp: `<b>más + 형용사 + que</b> (더 ~한) · <b>menos … que</b> (덜 ~한) · <b>tan … como</b> (~만큼 ~한)<br>
      명사 비교: <b>tanto/a/os/as + 명사 + como</b>: <i>tantos libros como tú</i><br>
      불규칙: <b>mejor</b>(더 좋은) · <b>peor</b>(더 나쁜) · <b>mayor</b>(나이 더 많은) · <b>menor</b>(나이 더 어린)<br>
      <i>El cine es <b>más</b> caro <b>que</b> el streaming, pero es <b>mejor</b>.</i>`,
      q: [
        "C Leer es [*más/tan] relajante que ver la tele.",
        "C Mi hermana es [más mayor/*mayor] que yo.",
        "C El fútbol es tan popular [que/*como] el baloncesto.",
        "G Este móvil es {mejor} (bueno) que el otro.",
        "G Tengo {tantos} amigos como mi hermano.",
        "T Video games are less boring than documentaries. => Los videojuegos son menos aburridos que los documentales.",
        "T My cousin is as tall as me. => Mi primo es tan alto como yo. | Mi prima es tan alta como yo."
      ] },
    { id: "2J", es: "Más sobre los adjetivos", en: "More about adjectives", ko: "형용사 더 알기 (위치·어미 탈락)",
      exp: `명사 <b>앞</b>에 올 때 어미가 짧아지는 형용사 (남성 단수 앞):<br>
      bueno → <b>buen</b> amigo · malo → <b>mal</b> día · primero → <b>primer</b> día · tercero → <b>tercer</b> piso · alguno → <b>algún</b> · ninguno → <b>ningún</b><br>
      <b>grande → gran</b> (단수 남·여 모두 앞): <i>una <b>gran</b> cantante</i> (위대한) vs <i>una casa <b>grande</b></i> (큰)<br>
      지시형용사: <b>este/esta/estos/estas</b> (이) · <b>ese/esa…</b> (그) · <b>aquel/aquella…</b> (저)`,
      q: [
        "C Shakira es una [grande/*gran] artista.",
        "C Hoy es un [malo/*mal] día para salir.",
        "C [*Esta/Este] película es muy emocionante.",
        "C Es mi [primero/*primer] concierto.",
        "G Mi tío es un {buen} (bueno) actor.",
        "G ¿Tienes {algún} (alguno) libro de aventuras?",
        "T These songs are better than those ones. => Estas canciones son mejores que esas. | Estas canciones son mejores que aquellas.",
        "T He is a great footballer. => Es un gran futbolista."
      ] },
    { id: "2K", es: "El pretérito perfecto", en: "Perfect tense", ko: "현재완료 (~한 적 있다 / 방금 ~했다)",
      exp: `<b>haber 현재형 + 과거분사</b>: he, has, ha, hemos, habéis, han + habl<b>ado</b> / com<b>ido</b> / viv<b>ido</b><br>
      불규칙 과거분사: hacer → <b>hecho</b> · ver → <b>visto</b> · escribir → <b>escrito</b> · decir → <b>dicho</b> · poner → <b>puesto</b> · volver → <b>vuelto</b> · abrir → <b>abierto</b> · romper → <b>roto</b><br>
      신호어: <i>hoy, esta semana, este año, alguna vez, nunca, ya, todavía no</i><br>
      <i>¿<b>Has visto</b> alguna vez una película española?</i>`,
      q: [
        "G Esta semana {he visto} (ver) dos partidos de fútbol.",
        "G ¿{Has estado} (estar) alguna vez en Argentina?",
        "G Mis amigos todavía no {han vuelto} (volver) del viaje.",
        "G Hoy nosotros {hemos escrito} (escribir) un blog en clase.",
        "C ¿Qué [*has hecho/has hacido] hoy?",
        "C Este año mi hermano [*ha leído/leía] cinco novelas.",
        "T I have never been to a concert. => Nunca he ido a un concierto. | No he ido nunca a un concierto. | Nunca he estado en un concierto.",
        "T Have you (tú) already done your homework? => ¿Ya has hecho los deberes? | ¿Has hecho ya los deberes? | ¿Ya hiciste los deberes?"
      ] },
    { id: "2L", es: "El superlativo", en: "Superlative", ko: "최상급",
      exp: `<b>el/la/los/las + (명사) + más/menos + 형용사 (+ de)</b><br>
      <i>Es <b>la</b> cantante <b>más</b> famosa <b>del</b> mundo.</i> · <i>Es <b>el mejor</b> día <b>de</b> mi vida.</i><br>
      절대최상급 <b>-ísimo</b> (아주아주): guapo → guap<b>ísimo</b> · fácil → facil<b>ísimo</b> · rico → ri<b>quísimo</b> · largo → lar<b>guísimo</b>`,
      q: [
        "C Messi es [*el/la] jugador más famoso [*de/que] Argentina.",
        "C Es la [más mejor/*mejor] película del año.",
        "G Mi abuelo es la persona {más} generosa de mi familia.",
        "G La paella de mi madre está {riquísima} (rico + -ísimo).",
        "G El examen fue {facilísimo} (fácil + -ísimo).",
        "T She is the most hard-working person in the class. => Es la persona más trabajadora de la clase. | Ella es la persona más trabajadora de la clase.",
        "T It was the worst day of the holidays. => Fue el peor día de las vacaciones."
      ] }
  ]
}
];
