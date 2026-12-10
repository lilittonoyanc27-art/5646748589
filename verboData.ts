import { BiText, ExamQuestion, ExerciseGroup, TheorySection } from './types';

export const verboModuleIntro: {
  title: BiText;
  subtitle: BiText;
  description: BiText;
} = {
  title: {
    es: 'El verbo y el análisis morfológico',
    hy: 'Բայը և ձևաբանական վերլուծությունը',
  },
  subtitle: {
    es: 'Preparación para el examen · 1.º ESO (7.º curso)',
    hy: 'Քննության նախապատրաստում · 1.º ESO (7-րդ դասարան)',
  },
  description: {
    es: 'El tema incluye el modo, el tiempo, la persona, el número, la voz, el aspecto, la conjugación y las perífrasis verbales. En el examen el alumno debe ser capaz no solo de reconocer el verbo, sino también de realizar su análisis morfológico completo.',
    hy: 'Թեման ներառում է բայի եղանակը, ժամանակը, դեմքը, թիվը, սեռը, կերպը, խոնարհումը և բայական կառույցները։ Քննության ժամանակ աշակերտը պետք է կարողանա ոչ միայն ճանաչել բայը, այլև կատարել դրա ամբողջական ձևաբանական վերլուծությունը՝ análisis morfológico։',
  },
};

export const verboSections: TheorySection[] = [
  {
    id: 'modo-indicativo',
    number: '1',
    title: {
      es: 'El modo indicativo',
      hy: 'Սահմանական եղանակ',
    },
    blocks: [
      {
        kind: 'paragraph',
        lead: { es: 'Definición:', hy: 'Սահմանում․' },
        text: {
          es: 'El modo indicativo se utiliza para expresar hechos, acciones reales, información objetiva y situaciones que ocurren en el presente, pasado o futuro.',
          hy: 'Սահմանական եղանակն օգտագործվում է իրական գործողություններ, փաստեր և իրավիճակներ արտահայտելու համար՝ ներկա, անցյալ կամ ապառնի ժամանակներում։',
        },
      },
      {
        kind: 'table',
        caption: {
          es: 'Ejemplos en modo indicativo',
          hy: 'Օրինակներ սահմանական եղանակով',
        },
        headers: [
          { es: 'Ejemplo', hy: 'Օրինակ' },
          { es: 'Tiempo verbal', hy: 'Ժամանակ' },
        ],
        rows: [
          [
            { es: 'Estudio español.', hy: 'Ես իսպաներեն եմ սովորում։' },
            { es: 'Presente', hy: 'Ներկա ժամանակ' },
          ],
          [
            { es: 'Ayer estudié.', hy: 'Երեկ սովորեցի։' },
            { es: 'Pretérito perfecto simple', hy: 'Պարզ ավարտված անցյալ' },
          ],
          [
            { es: 'Antes estudiaba mucho.', hy: 'Նախկինում շատ էի սովորում։' },
            { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար ժամանակ' },
          ],
          [
            { es: 'Hoy he estudiado.', hy: 'Այսօր սովորել եմ։' },
            { es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ ժամանակ' },
          ],
          [
            { es: 'Mañana estudiaré.', hy: 'Վաղը կսովորեմ։' },
            { es: 'Futuro simple', hy: 'Ապառնի ժամանակ' },
          ],
        ],
      },
      {
        kind: 'note',
        label: { es: 'Recuerda', hy: 'Հիշի՛ր' },
        body: {
          es: 'En todos estos ejemplos el verbo está en modo indicativo.',
          hy: 'Բոլոր այս օրինակներում բայը modo indicativo եղանակով է։',
        },
        tone: 'info',
      },
      {
        kind: 'table',
        caption: {
          es: 'Los tres modos verbales',
          hy: 'Բայի երեք եղանակները',
        },
        headers: [
          { es: 'Modo', hy: 'Եղանակ' },
          { es: 'Uso', hy: 'Կիրառություն' },
          { es: 'Ejemplo', hy: 'Օրինակ' },
        ],
        rows: [
          [
            { es: 'Indicativo', hy: 'Սահմանական' },
            { es: 'Acción real, hecho', hy: 'Իրական գործողություն, փաստ' },
            { es: 'Pedro estudia.', hy: 'Պեդրոն սովորում է։' },
          ],
          [
            { es: 'Subjuntivo', hy: 'Ստորադասական' },
            { es: 'Deseo, duda, posibilidad', hy: 'Ցանկություն, կասկած, հնարավորություն' },
            { es: 'Espero que Pedro estudie.', hy: 'Հուսով եմ՝ Պեդրոն կսովորի։' },
          ],
          [
            { es: 'Imperativo', hy: 'Հրամայական' },
            { es: 'Orden, petición', hy: 'Հրաման, խնդրանք' },
            { es: '¡Estudia, Pedro!', hy: 'Սովորի՛ր, Պեդրո՛։' },
          ],
        ],
      },
    ],
  },
  {
    id: 'infinitivo',
    number: '2',
    title: {
      es: 'El infinitivo y las conjugaciones',
      hy: 'Բայի անորոշ ձևը և խոնարհումները',
    },
    blocks: [
      {
        kind: 'paragraph',
        lead: { es: 'Definición:', hy: 'Սահմանում․' },
        text: {
          es: 'El infinitivo es una forma no personal del verbo. No expresa por sí mismo persona, número ni tiempo verbal. Ejemplos: hablar, comer, vivir, escribir, correr.',
          hy: 'Infinitivo-ն բայի անդեմ ձևերից մեկն է։ Այն ինքնուրույն չի ցույց տալիս դեմք, թիվ կամ քերականական ժամանակ։ Օրինակ՝ խոսել, ուտել, ապրել, գրել, վազել։',
        },
      },
      {
        kind: 'table',
        caption: {
          es: 'Las tres conjugaciones',
          hy: 'Երեք խոնարհումները',
        },
        headers: [
          { es: 'Conjugación', hy: 'Խոնարհում' },
          { es: 'Terminación', hy: 'Վերջավորություն' },
          { es: 'Ejemplos', hy: 'Օրինակներ' },
        ],
        rows: [
          [
            { es: 'Primera conjugación', hy: 'Առաջին խոնարհում' },
            { es: '-AR', hy: '-AR վերջավորություն' },
            { es: 'hablar, estudiar, jugar', hy: 'խոսել, սովորել, խաղալ' },
          ],
          [
            { es: 'Segunda conjugación', hy: 'Երկրորդ խոնարհում' },
            { es: '-ER', hy: '-ER վերջավորություն' },
            { es: 'comer, beber, correr', hy: 'ուտել, խմել, վազել' },
          ],
          [
            { es: 'Tercera conjugación', hy: 'Երրորդ խոնարհում' },
            { es: '-IR', hy: '-IR վերջավորություն' },
            { es: 'vivir, escribir, salir', hy: 'ապրել, գրել, դուրս գալ' },
          ],
        ],
      },
      {
        kind: 'list',
        title: {
          es: '¿Cómo determinar la conjugación?',
          hy: 'Ինչպե՞ս որոշել խոնարհումը։',
        },
        items: [
          { es: 'Escribió → escribir → tercera conjugación.', hy: 'Գրեց → գրել → երրորդ խոնարհում։' },
          { es: 'Jugábamos → jugar → primera conjugación.', hy: 'Խաղում էինք → խաղալ → առաջին խոնարհում։' },
          { es: 'Comieron → comer → segunda conjugación.', hy: 'Կերան → ուտել → երկրորդ խոնարհում։' },
          { es: 'Vivían → vivir → tercera conjugación.', hy: 'Ապրում էին → ապրել → երրորդ խոնարհում։' },
          { es: 'Cantaste → cantar → primera conjugación.', hy: 'Երգեցիր → երգել → առաջին խոնարհում։' },
        ],
      },
      {
        kind: 'note',
        label: { es: 'Importante', hy: 'Կարևոր է' },
        body: {
          es: 'Para determinar la conjugación es necesario encontrar el infinitivo del verbo.',
          hy: 'Խոնարհումը որոշելու համար անհրաժեշտ է գտնել բայի infinitivo ձևը։',
        },
        tone: 'warning',
      },
    ],
  },
  {
    id: 'formas-no-personales',
    number: '3',
    title: {
      es: 'Las formas no personales del verbo',
      hy: 'Բայի անդեմ ձևերը',
    },
    blocks: [
      {
        kind: 'paragraph',
        text: {
          es: 'En español existen tres formas no personales principales del verbo: infinitivo (-ar / -er / -ir), gerundio (-ando / -iendo) y participio (-ado / -ido).',
          hy: 'Իսպաներենում գոյություն ունի բայի երեք հիմնական անդեմ ձև՝ անորոշ դերբայ (-ar / -er / -ir), gerundio (-ando / -iendo) և participio (-ado / -ido)։',
        },
      },
      {
        kind: 'table',
        headers: [
          { es: 'Infinitivo', hy: 'Անորոշ ձև' },
          { es: 'Gerundio', hy: 'Գերունդիո' },
          { es: 'Participio', hy: 'Դերբայ (Participio)' },
        ],
        rows: [
          [
            { es: 'Hablar', hy: 'խոսել' },
            { es: 'Hablando', hy: 'խոսելով / խոսելիս' },
            { es: 'Hablado', hy: 'խոսած' },
          ],
          [
            { es: 'Comer', hy: 'ուտել' },
            { es: 'Comiendo', hy: 'ուտելով / ուտելիս' },
            { es: 'Comido', hy: 'կերած' },
          ],
          [
            { es: 'Vivir', hy: 'ապրել' },
            { es: 'Viviendo', hy: 'ապրելով / ապրելիս' },
            { es: 'Vivido', hy: 'ապրած' },
          ],
          [
            { es: 'Escribir', hy: 'գրել' },
            { es: 'Escribiendo', hy: 'գրելով / գրելիս' },
            { es: 'Escrito', hy: 'գրված / գրած' },
          ],
          [
            { es: 'Hacer', hy: 'անել' },
            { es: 'Haciendo', hy: 'անելով / անելիս' },
            { es: 'Hecho', hy: 'արված / արած' },
          ],
          [
            { es: 'Abrir', hy: 'բացել' },
            { es: 'Abriendo', hy: 'բացելով / բացելիս' },
            { es: 'Abierto', hy: 'բացված / բացած' },
          ],
          [
            { es: 'Jugar', hy: 'խաղալ' },
            { es: 'Jugando', hy: 'խաղալով / խաղալիս' },
            { es: 'Jugado', hy: 'խաղացած' },
          ],
        ],
      },
      {
        kind: 'list',
        title: { es: 'Ejemplos de uso', hy: 'Կիրառության օրինակներ' },
        items: [
          { es: 'Infinitivo (-ar / -er / -ir): Quiero comer.', hy: 'Ես ուզում եմ ուտել։' },
          { es: 'Gerundio (-ando / -iendo): Estoy comiendo.', hy: 'Ես հիմա ուտում եմ։' },
          { es: 'Participio (-ado / -ido): He comido.', hy: 'Ես կերել եմ։' },
        ],
      },
      {
        kind: 'note',
        label: { es: 'Participios irregulares', hy: 'Անկանոն participio-ներ' },
        body: {
          es: 'Algunos participios son irregulares: escrito, hecho, dicho, visto, puesto, abierto, roto, vuelto.',
          hy: 'Որոշ participio-ներ անկանոն են՝ գրված (escrito), արված (hecho), ասված (dicho), տեսած (visto), դրված (puesto), բացված (abierto), կոտրված (roto), վերադարձած (vuelto)։',
        },
        tone: 'warning',
      },
    ],
  },
  {
    id: 'persona-numero',
    number: '4',
    title: {
      es: 'Persona y número',
      hy: 'Դեմք և թիվ',
    },
    blocks: [
      {
        kind: 'table',
        caption: { es: 'Pronombres personales', hy: 'Անձնական դերանուններ' },
        headers: [
          { es: 'Pronombre', hy: 'Դերանուն' },
          { es: 'Persona', hy: 'Դեմք' },
          { es: 'Número', hy: 'Թիվ' },
        ],
        rows: [
          [
            { es: 'Yo', hy: 'Ես' },
            { es: 'Primera persona', hy: 'Առաջին դեմք' },
            { es: 'Singular', hy: 'Եզակի' },
          ],
          [
            { es: 'Tú', hy: 'Դու' },
            { es: 'Segunda persona', hy: 'Երկրորդ դեմք' },
            { es: 'Singular', hy: 'Եզակի' },
          ],
          [
            { es: 'Él / Ella / Usted', hy: 'Նա / Դուք (հարգալից)' },
            { es: 'Tercera persona', hy: 'Երրորդ դեմք' },
            { es: 'Singular', hy: 'Եզակի' },
          ],
          [
            { es: 'Nosotros / Nosotras', hy: 'Մենք' },
            { es: 'Primera persona', hy: 'Առաջին դեմք' },
            { es: 'Plural', hy: 'Հոգնակի' },
          ],
          [
            { es: 'Vosotros / Vosotras', hy: 'Դուք' },
            { es: 'Segunda persona', hy: 'Երկրորդ դեմք' },
            { es: 'Plural', hy: 'Հոգնակի' },
          ],
          [
            { es: 'Ellos / Ellas / Ustedes', hy: 'Նրանք / Դուք (հոգն.)' },
            { es: 'Tercera persona', hy: 'Երրորդ դեմք' },
            { es: 'Plural', hy: 'Հոգնակի' },
          ],
        ],
      },
      {
        kind: 'table',
        caption: { es: 'Ejemplos con el verbo escribir', hy: 'Օրինակներ escribir բայով' },
        headers: [
          { es: 'Verbo', hy: 'Բայ' },
          { es: 'Persona', hy: 'Դեմք' },
          { es: 'Número', hy: 'Թիվ' },
        ],
        rows: [
          [
            { es: 'Escribí', hy: 'Ես գրեցի' },
            { es: '1.ª persona', hy: '1-ին դեմք' },
            { es: 'Singular', hy: 'Եզակի' },
          ],
          [
            { es: 'Escribiste', hy: 'Դու գրեցիր' },
            { es: '2.ª persona', hy: '2-րդ դեմք' },
            { es: 'Singular', hy: 'Եզակի' },
          ],
          [
            { es: 'Escribió', hy: 'Նա գրեց' },
            { es: '3.ª persona', hy: '3-րդ դեմք' },
            { es: 'Singular', hy: 'Եզակի' },
          ],
          [
            { es: 'Escribimos', hy: 'Մենք գրեցինք' },
            { es: '1.ª persona', hy: '1-ին դեմք' },
            { es: 'Plural', hy: 'Հոգնակի' },
          ],
          [
            { es: 'Escribisteis', hy: 'Դուք գրեցիք' },
            { es: '2.ª persona', hy: '2-րդ դեմք' },
            { es: 'Plural', hy: 'Հոգնակի' },
          ],
          [
            { es: 'Escribieron', hy: 'Նրանք գրեցին' },
            { es: '3.ª persona', hy: '3-րդ դեմք' },
            { es: 'Plural', hy: 'Հոգնակի' },
          ],
        ],
      },
    ],
  },
  {
    id: 'tiempos-verbales',
    number: '5',
    title: {
      es: 'Los tiempos verbales',
      hy: 'Բայի ժամանակները',
    },
    blocks: [
      {
        kind: 'paragraph',
        lead: { es: 'A. Presente de indicativo:', hy: 'Ա. Ներկա ժամանակ․' },
        text: {
          es: 'Expresa una acción presente, habitual o repetitiva. Ejemplo: Todos los días escribo una carta.',
          hy: 'Արտահայտում է ներկա, սովորական կամ կրկնվող գործողություն։ Օրինակ՝ Ամեն օր նամակ եմ գրում։',
        },
      },
      {
        kind: 'table',
        headers: [
          { es: 'Persona', hy: 'Դեմք' },
          { es: 'Hablar', hy: 'Խոսել' },
          { es: 'Comer', hy: 'Ուտել' },
          { es: 'Escribir', hy: 'Գրել' },
        ],
        rows: [
          [{ es: 'Yo', hy: 'Ես' }, { es: 'hablo', hy: 'խոսում եմ' }, { es: 'como', hy: 'ուտում եմ' }, { es: 'escribo', hy: 'գրում եմ' }],
          [{ es: 'Tú', hy: 'Դու' }, { es: 'hablas', hy: 'խոսում ես' }, { es: 'comes', hy: 'ուտում ես' }, { es: 'escribes', hy: 'գրում ես' }],
          [{ es: 'Él / Ella', hy: 'Նա' }, { es: 'habla', hy: 'խոսում է' }, { es: 'come', hy: 'ուտում է' }, { es: 'escribe', hy: 'գրում է' }],
          [{ es: 'Nosotros', hy: 'Մենք' }, { es: 'hablamos', hy: 'խոսում ենք' }, { es: 'comemos', hy: 'ուտում ենք' }, { es: 'escribimos', hy: 'գրում ենք' }],
          [{ es: 'Vosotros', hy: 'Դուք' }, { es: 'habláis', hy: 'խոսում եք' }, { es: 'coméis', hy: 'ուտում եք' }, { es: 'escribís', hy: 'գրում եք' }],
          [{ es: 'Ellos', hy: 'Նրանք' }, { es: 'hablan', hy: 'խոսում են' }, { es: 'comen', hy: 'ուտում են' }, { es: 'escriben', hy: 'գրում են' }],
        ],
      },
      {
        kind: 'paragraph',
        lead: { es: 'B. Pretérito perfecto simple (Indefinido):', hy: 'Բ. Պարզ ավարտված անցյալ․' },
        text: {
          es: 'Expresa una acción terminada en el pasado. Tiene aspecto perfectivo. Ejemplos: Ayer escribió una carta. El domingo jugamos al fútbol.',
          hy: 'Արտահայտում է անցյալում ավարտված գործողություն։ Ունի ավարտված կերպ։ Օրինակ՝ Երեկ նա նամակ գրեց։ Կիրակի օրը մենք ֆուտբոլ խաղացինք։',
        },
      },
      {
        kind: 'table',
        headers: [
          { es: 'Persona', hy: 'Դեմք' },
          { es: 'Hablar', hy: 'Խոսել' },
          { es: 'Comer', hy: 'Ուտել' },
          { es: 'Escribir', hy: 'Գրել' },
        ],
        rows: [
          [{ es: 'Yo', hy: 'Ես' }, { es: 'hablé', hy: 'խոսեցի' }, { es: 'comí', hy: 'կերա' }, { es: 'escribí', hy: 'գրեցի' }],
          [{ es: 'Tú', hy: 'Դու' }, { es: 'hablaste', hy: 'խոսեցիր' }, { es: 'comiste', hy: 'կերար' }, { es: 'escribiste', hy: 'գրեցիր' }],
          [{ es: 'Él / Ella', hy: 'Նա' }, { es: 'habló', hy: 'խոսեց' }, { es: 'comió', hy: 'կերավ' }, { es: 'escribió', hy: 'գրեց' }],
          [{ es: 'Nosotros', hy: 'Մենք' }, { es: 'hablamos', hy: 'խոսեցինք' }, { es: 'comimos', hy: 'կերանք' }, { es: 'escribimos', hy: 'գրեցինք' }],
          [{ es: 'Vosotros', hy: 'Դուք' }, { es: 'hablasteis', hy: 'խոսեցիք' }, { es: 'comisteis', hy: 'կերաք' }, { es: 'escribisteis', hy: 'գրեցիք' }],
          [{ es: 'Ellos', hy: 'Նրանք' }, { es: 'hablaron', hy: 'խոսեցին' }, { es: 'comieron', hy: 'կերան' }, { es: 'escribieron', hy: 'գրեցին' }],
        ],
      },
      {
        kind: 'paragraph',
        lead: { es: 'C. Pretérito imperfecto:', hy: 'Գ. Անցյալ անկատար ժամանակ․' },
        text: {
          es: 'Expresa una acción en desarrollo, habitual, repetitiva o una descripción en el pasado sin destacar su final. Tiene aspecto imperfectivo. Ejemplos: Antes jugábamos al fútbol todos los días. Cuando era pequeño, escribía muchos cuentos.',
          hy: 'Արտահայտում է անցյալում շարունակվող, սովորական, կրկնվող գործողություն կամ նկարագրություն՝ առանց ավարտն ընդգծելու։ Ունի անավարտ կերպ։ Օրինակ՝ Նախկինում ամեն օր ֆուտբոլ էինք խաղում։ Երբ փոքր էի, շատ պատմություններ էի գրում։',
        },
      },
      {
        kind: 'table',
        headers: [
          { es: 'Persona', hy: 'Դեմք' },
          { es: 'Hablar', hy: 'Խոսել' },
          { es: 'Comer', hy: 'Ուտել' },
          { es: 'Escribir', hy: 'Գրել' },
        ],
        rows: [
          [{ es: 'Yo', hy: 'Ես' }, { es: 'hablaba', hy: 'խոսում էի' }, { es: 'comía', hy: 'ուտում էի' }, { es: 'escribía', hy: 'գրում էի' }],
          [{ es: 'Tú', hy: 'Դու' }, { es: 'hablabas', hy: 'խոսում էիր' }, { es: 'comías', hy: 'ուտում էիր' }, { es: 'escribías', hy: 'գրում էիր' }],
          [{ es: 'Él / Ella', hy: 'Նա' }, { es: 'hablaba', hy: 'խոսում էր' }, { es: 'comía', hy: 'ուտում էր' }, { es: 'escribía', hy: 'գրում էր' }],
          [{ es: 'Nosotros', hy: 'Մենք' }, { es: 'hablábamos', hy: 'խոսում էինք' }, { es: 'comíamos', hy: 'ուտում էինք' }, { es: 'escribíamos', hy: 'գրում էինք' }],
          [{ es: 'Vosotros', hy: 'Դուք' }, { es: 'hablabais', hy: 'խոսում էիք' }, { es: 'comíais', hy: 'ուտում էիք' }, { es: 'escribíais', hy: 'գրում էիք' }],
          [{ es: 'Ellos', hy: 'Նրանք' }, { es: 'hablaban', hy: 'խոսում էին' }, { es: 'comían', hy: 'ուտում էին' }, { es: 'escribían', hy: 'գրում էին' }],
        ],
      },
      {
        kind: 'paragraph',
        lead: { es: 'D. Pretérito perfecto compuesto:', hy: 'Դ. Բաղադրյալ անցյալ ժամանակ․' },
        text: {
          es: 'Se forma con haber en presente + participio. Tiene aspecto perfectivo. Ejemplo: Hoy he escrito una carta.',
          hy: 'Կազմվում է haber (ներկա) + participio կառուցվածքով։ Ունի ավարտված կերպ։ Օրինակ՝ Այսօր նամակ եմ գրել։',
        },
      },
      {
        kind: 'table',
        headers: [
          { es: 'Persona', hy: 'Դեմք' },
          { es: 'Escribir', hy: 'Գրել' },
        ],
        rows: [
          [{ es: 'Yo', hy: 'Ես' }, { es: 'he escrito', hy: 'գրել եմ' }],
          [{ es: 'Tú', hy: 'Դու' }, { es: 'has escrito', hy: 'գրել ես' }],
          [{ es: 'Él / Ella', hy: 'Նա' }, { es: 'ha escrito', hy: 'գրել է' }],
          [{ es: 'Nosotros', hy: 'Մենք' }, { es: 'hemos escrito', hy: 'գրել ենք' }],
          [{ es: 'Vosotros', hy: 'Դուք' }, { es: 'habéis escrito', hy: 'գրել եք' }],
          [{ es: 'Ellos', hy: 'Նրանք' }, { es: 'han escrito', hy: 'գրել են' }],
        ],
      },
      {
        kind: 'paragraph',
        lead: { es: 'E. Futuro simple:', hy: 'Ե. Ապառնի ժամանակ․' },
        text: {
          es: 'Expresa una acción futura. Ejemplo: Mañana escribiré una carta.',
          hy: 'Արտահայտում է ապագա գործողություն։ Օրինակ՝ Վաղը նամակ կգրեմ։',
        },
      },
      {
        kind: 'table',
        headers: [
          { es: 'Persona', hy: 'Դեմք' },
          { es: 'Hablar', hy: 'Խոսել' },
          { es: 'Comer', hy: 'Ուտել' },
          { es: 'Escribir', hy: 'Գրել' },
        ],
        rows: [
          [{ es: 'Yo', hy: 'Ես' }, { es: 'hablaré', hy: 'կխոսեմ' }, { es: 'comeré', hy: 'կուտեմ' }, { es: 'escribiré', hy: 'կգրեմ' }],
          [{ es: 'Tú', hy: 'Դու' }, { es: 'hablarás', hy: 'կխոսես' }, { es: 'comerás', hy: 'կուտես' }, { es: 'escribirás', hy: 'կգրես' }],
          [{ es: 'Él / Ella', hy: 'Նա' }, { es: 'hablará', hy: 'կխոսի' }, { es: 'comerá', hy: 'կուտի' }, { es: 'escribirá', hy: 'կգրի' }],
          [{ es: 'Nosotros', hy: 'Մենք' }, { es: 'hablaremos', hy: 'կխոսենք' }, { es: 'comeremos', hy: 'կուտենք' }, { es: 'escribiremos', hy: 'կգրենք' }],
          [{ es: 'Vosotros', hy: 'Դուք' }, { es: 'hablaréis', hy: 'կխոսեք' }, { es: 'comeréis', hy: 'կուտեք' }, { es: 'escribiréis', hy: 'կգրեք' }],
          [{ es: 'Ellos', hy: 'Նրանք' }, { es: 'hablarán', hy: 'կխոսեն' }, { es: 'comerán', hy: 'կուտեն' }, { es: 'escribirán', hy: 'կգրեն' }],
        ],
      },
    ],
  },
  {
    id: 'voz-activa-pasiva',
    number: '6',
    title: {
      es: 'La voz activa y la voz pasiva',
      hy: 'Ներգործական և կրավորական սեռ',
    },
    blocks: [
      {
        kind: 'paragraph',
        lead: { es: 'Voz activa:', hy: 'Ներգործական սեռ․' },
        text: {
          es: 'En la voz activa, el sujeto realiza la acción del verbo. Ejemplo: Pedro escribe una carta.',
          hy: 'Ենթական ինքն է կատարում գործողությունը։ Օրինակ՝ Պեդրոն նամակ է գրում։',
        },
      },
      {
        kind: 'list',
        title: { es: 'Ejemplos de voz activa', hy: 'Ներգործական սեռի օրինակներ' },
        items: [
          { es: 'María prepara la comida.', hy: 'Մարիան ուտելիք է պատրաստում։' },
          { es: 'El niño abre la puerta.', hy: 'Երեխան բացում է դուռը։' },
          { es: 'El profesor explica la lección.', hy: 'Ուսուցիչը բացատրում է դասը։' },
          { es: 'Los alumnos hicieron los ejercicios.', hy: 'Աշակերտները կատարեցին վարժությունները։' },
        ],
      },
      {
        kind: 'paragraph',
        lead: { es: 'Voz pasiva:', hy: 'Կրավորական սեռ․' },
        text: {
          es: 'En la voz pasiva, el sujeto recibe la acción del verbo. La pasiva perifrástica se forma con el verbo SER + PARTICIPIO. Ejemplo: La carta fue escrita por Pedro.',
          hy: 'Ենթական չի կատարում գործողությունը, այլ ենթարկվում է գործողությանը։ Կազմվում է SER + PARTICIPIO կառուցվածքով։ Օրինակ՝ Նամակը գրվեց Պեդրոյի կողմից։',
        },
      },
      {
        kind: 'table',
        caption: { es: 'Transformación de activa a pasiva', hy: 'Փոխակերպում ներգործականից կրավորականի' },
        headers: [
          { es: 'Voz activa', hy: 'Ներգործական սեռ' },
          { es: 'Voz pasiva', hy: 'Կրավորական սեռ' },
        ],
        rows: [
          [{ es: 'Pedro escribe la carta.', hy: 'Պեդրոն գրում է նամակը։' }, { es: 'La carta es escrita por Pedro.', hy: 'Նամակը գրվում է Պեդրոյի կողմից։' }],
          [{ es: 'Pedro escribió la carta.', hy: 'Պեդրոն գրեց նամակը։' }, { es: 'La carta fue escrita por Pedro.', hy: 'Նամակը գրվեց Պեդրոյի կողմից։' }],
          [{ es: 'Pedro escribía la carta.', hy: 'Պեդրոն գրում էր նամակը։' }, { es: 'La carta era escrita por Pedro.', hy: 'Նամակը գրվում էր Պեդրոյի կողմից։' }],
          [{ es: 'Pedro escribirá la carta.', hy: 'Պեդրոն կգրի նամակը։' }, { es: 'La carta será escrita por Pedro.', hy: 'Նամակը կգրվի Պեդրոյի կողմից։' }],
          [{ es: 'Pedro ha escrito la carta.', hy: 'Պեդրոն գրել է նամակը։' }, { es: 'La carta ha sido escrita por Pedro.', hy: 'Նամակը գրվել է Պեդրոյի կողմից։' }],
        ],
      },
      {
        kind: 'table',
        caption: {
          es: 'Concordancia del participio (género y número del sujeto)',
          hy: 'Դերբայի համաձայնեցումը ենթակայի սեռի և թվի հետ',
        },
        headers: [
          { es: 'Sujeto', hy: 'Ենթակա' },
          { es: 'Voz pasiva', hy: 'Կրավորական սեռ' },
        ],
        rows: [
          [{ es: 'El libro', hy: 'Գիրքը (ար. եզ.)' }, { es: 'fue escrito', hy: 'գրվեց' }],
          [{ es: 'La carta', hy: 'Նամակը (իգ. եզ.)' }, { es: 'fue escrita', hy: 'գրվեց' }],
          [{ es: 'Los libros', hy: 'Գրքերը (ար. հոգն.)' }, { es: 'fueron escritos', hy: 'գրվեցին' }],
          [{ es: 'Las cartas', hy: 'Նամակները (իգ. հոգն.)' }, { es: 'fueron escritas', hy: 'գրվեցին' }],
          [{ es: 'La puerta', hy: 'Դուռը (իգ. եզ.)' }, { es: 'fue cerrada', hy: 'փակվեց' }],
          [{ es: 'Las puertas', hy: 'Դռները (իգ. հոգն.)' }, { es: 'fueron cerradas', hy: 'փակվեցին' }],
        ],
      },
      {
        kind: 'note',
        label: { es: '¡Atención en el examen!', hy: 'Ուշադրություն քննության ժամանակ' },
        body: {
          es: 'Solo la terminación -ado o -ido no significa que el verbo esté en voz pasiva: Ha comprado (HABER + participio → voz activa) · Fue comprado (SER + participio → voz pasiva) · Está cerrado (ESTAR + participio → estado).',
          hy: 'Միայն -ado կամ -ido վերջավորությունը չի նշանակում, որ բայը կրավորական սեռով է։ Ha comprado → HABER + participio → ներգործական սեռ։ Fue comprado → SER + participio → կրավորական սեռ։ Está cerrado → ESTAR + participio → վիճակ։',
        },
        tone: 'warning',
      },
    ],
  },
  {
    id: 'aspecto',
    number: '7',
    title: {
      es: 'Aspecto perfectivo e imperfectivo',
      hy: 'Բայի ավարտված և անավարտ կերպ',
    },
    blocks: [
      {
        kind: 'paragraph',
        lead: { es: 'Aspecto perfectivo:', hy: 'Ավարտված կերպ․' },
        text: {
          es: 'La acción se presenta como terminada o como un hecho completo. Ejemplos: Comió, Escribió, Compraron, Jugamos ayer, Terminó los deberes, Ha estudiado.',
          hy: 'Գործողությունը ներկայացվում է որպես ամբողջական, ավարտված իրադարձություն։ Օրինակ՝ Կերավ, Գրեց, Գնեցին, Երեկ խաղացինք, Ավարտեց տնային առաջադրանքները, Սովորել է։',
        },
      },
      {
        kind: 'paragraph',
        lead: { es: 'Aspecto imperfectivo:', hy: 'Անավարտ կերպ․' },
        text: {
          es: 'La acción se presenta en desarrollo, como habitual o sin destacar su final. Ejemplos: Comía, Escribía, Compraban, Jugábamos, Estudiaba, Dormían.',
          hy: 'Գործողությունը ներկայացվում է ընթացքի մեջ, որպես սովորություն կամ առանց դրա ավարտն ընդգծելու։ Օրինակ՝ Ուտում էր, Գրում էր, Գնում էին, Խաղում էինք, Սովորում էր, Քնում էին։',
        },
      },
      {
        kind: 'table',
        caption: { es: 'Comparación directa', hy: 'Համեմատություն' },
        headers: [
          { es: 'Perfectivo', hy: 'Ավարտված կերպ' },
          { es: 'Imperfectivo', hy: 'Անավարտ կերպ' },
        ],
        rows: [
          [{ es: 'Habló', hy: 'խոսեց' }, { es: 'Hablaba', hy: 'խոսում էր' }],
          [{ es: 'Comió', hy: 'կերավ' }, { es: 'Comía', hy: 'ուտում էր' }],
          [{ es: 'Escribió', hy: 'գրեց' }, { es: 'Escribía', hy: 'գրում էր' }],
          [{ es: 'Jugó', hy: 'խաղաց' }, { es: 'Jugaba', hy: 'խաղում էր' }],
          [{ es: 'Compró', hy: 'գնեց' }, { es: 'Compraba', hy: 'գնում էր' }],
          [{ es: 'Durmió', hy: 'քնեց' }, { es: 'Dormía', hy: 'քնում էր' }],
          [{ es: 'Vivió', hy: 'ապրեց' }, { es: 'Vivía', hy: 'ապրում էր' }],
          [{ es: 'Corrió', hy: 'վազեց' }, { es: 'Corría', hy: 'վազում էր' }],
        ],
      },
      {
        kind: 'table',
        caption: { es: 'Aspecto según el tiempo verbal', hy: 'Կերպը՝ ըստ բայի ժամանակի' },
        headers: [
          { es: 'Tiempo verbal', hy: 'Ժամանակ' },
          { es: 'Aspecto', hy: 'Կերպ' },
        ],
        rows: [
          [{ es: 'Presente', hy: 'Ներկա' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
          [{ es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
          [{ es: 'Pretérito perfecto simple', hy: 'Պարզ ավարտված անցյալ' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Pretérito pluscuamperfecto', hy: 'Վաղակատար անցյալ' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Futuro simple', hy: 'Պարզ ապառնի' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
          [{ es: 'Futuro compuesto', hy: 'Բաղադրյալ ապառնի' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Condicional simple', hy: 'Պարզ պայմանական' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
          [{ es: 'Condicional compuesto', hy: 'Բաղադրյալ պայմանական' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
        ],
      },
      {
        kind: 'note',
        label: { es: 'Diferencia clave: voz vs. aspecto', hy: 'Կարևոր տարբերություն․ սեռ և կերպ' },
        body: {
          es: 'Voz y aspecto son conceptos diferentes. Un verbo puede ser activa y perfectivo (Escribió), activa e imperfectivo (Escribía), pasiva y perfectivo (Fue escrito) o pasiva e imperfectivo (Era escrito).',
          hy: 'Voz և aspecto հասկացությունները տարբեր են։ Բայը կարող է միաժամանակ լինել activa և perfectivo (Escribió), activa և imperfectivo (Escribía), pasiva և perfectivo (Fue escrito) կամ pasiva և imperfectivo (Era escrito)։',
        },
        tone: 'info',
      },
    ],
  },
  {
    id: 'perifrasis',
    number: '8',
    title: {
      es: 'Las perífrasis verbales',
      hy: 'Բայական կառույցներ (շրջասույթներ)',
    },
    blocks: [
      {
        kind: 'paragraph',
        lead: { es: 'Definición:', hy: 'Սահմանում․' },
        text: {
          es: 'Una perífrasis verbal es una construcción formada por un verbo auxiliar y un verbo principal en infinitivo, gerundio o participio que funcionan como una unidad verbal.',
          hy: 'Բայական կառույցը կազմված է օժանդակ և հիմնական բայերից, որոնք միասին արտահայտում են մեկ բայական իմաստ։',
        },
      },
      {
        kind: 'formula',
        title: { es: 'Ejemplo de perífrasis de infinitivo', hy: 'Անորոշ դերբայով կառույցի օրինակ' },
        parts: [
          { text: 'Podía', role: { es: 'Verbo auxiliar', hy: 'Օժանդակ բայ' } },
          { text: 'correr', role: { es: 'Infinitivo', hy: 'Անորոշ դերբայ' } },
        ],
        result: {
          es: 'Perífrasis modal de posibilidad o capacidad · «Podía correr»',
          hy: 'Հնարավորության կամ կարողության մոդալ կառույց · «Կարող էր վազել։»',
        },
      },
      {
        kind: 'table',
        caption: { es: 'A. Perífrasis de infinitivo', hy: 'Ա. Անորոշ դերբայով բայական կառույցներ' },
        headers: [
          { es: 'Perífrasis', hy: 'Կառույց' },
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplo', hy: 'Օրինակ' },
        ],
        rows: [
          [{ es: 'Poder + infinitivo', hy: 'Կարողանալ' }, { es: 'Modal de posibilidad / capacidad', hy: 'Հնարավորության / կարողության մոդալ' }, { es: 'Podía correr.', hy: 'Կարող էր վազել։' }],
          [{ es: 'Tener que + infinitivo', hy: 'Ստիպված լինել, պետք է' }, { es: 'Modal de obligación', hy: 'Պարտավորության մոդալ' }, { es: 'Tengo que estudiar.', hy: 'Պետք է սովորեմ։' }],
          [{ es: 'Deber + infinitivo', hy: 'Պարտավոր լինել' }, { es: 'Modal de obligación', hy: 'Պարտավորության մոդալ' }, { es: 'Debemos trabajar.', hy: 'Պարտավոր ենք աշխատել։' }],
          [{ es: 'Hay que + infinitivo', hy: 'Անհրաժեշտ է' }, { es: 'Modal de obligación', hy: 'Պարտավորության մոդալ' }, { es: 'Hay que estudiar.', hy: 'Անհրաժեշտ է սովորել։' }],
          [{ es: 'Ir a + infinitivo', hy: 'Պատրաստվել անել' }, { es: 'Aspectual prospectiva', hy: 'Ապագային ուղղված (հեռանկարային)' }, { es: 'Voy a comprar un libro.', hy: 'Գնելու եմ մի գիրք։' }],
          [{ es: 'Acabar de + infinitivo', hy: 'Հենց նոր անել' }, { es: 'Aspectual de acción reciente', hy: 'Նոր ավարտված գործողության' }, { es: 'Acaba de llegar.', hy: 'Հենց նոր հասավ։' }],
          [{ es: 'Empezar a + infinitivo', hy: 'Սկսել անել' }, { es: 'Aspectual incoativa', hy: 'Սկսման կերպի' }, { es: 'Empezó a llorar.', hy: 'Սկսեց լաց լինել։' }],
          [{ es: 'Volver a + infinitivo', hy: 'Կրկին անել' }, { es: 'Aspectual reiterativa', hy: 'Կրկնության կերպի' }, { es: 'Volvió a jugar.', hy: 'Կրկին խաղաց։' }],
          [{ es: 'Dejar de + infinitivo', hy: 'Դադարել անել' }, { es: 'Aspectual terminativa', hy: 'Ավարտման կերպի' }, { es: 'Dejó de jugar.', hy: 'Դադարեց խաղալ։' }],
        ],
      },
      {
        kind: 'table',
        caption: { es: 'B. Perífrasis de gerundio', hy: 'Բ. Գերունդիոյով բայական կառույցներ' },
        headers: [
          { es: 'Perífrasis', hy: 'Կառույց' },
          { es: 'Ejemplo', hy: 'Օրինակ' },
        ],
        rows: [
          [{ es: 'Estar + gerundio', hy: 'Ենթադրում է ընթացքի մեջ գործողություն' }, { es: 'Está estudiando.', hy: 'Հիմա սովորում է։' }],
          [{ es: 'Seguir + gerundio', hy: 'Շարունակել անել' }, { es: 'Sigue estudiando.', hy: 'Շարունակում է սովորել։' }],
          [{ es: 'Llevar + gerundio', hy: 'Որոշ ժամանակ է՝ անել' }, { es: 'Lleva dos horas estudiando.', hy: 'Երկու ժամ է՝ սովորում է։' }],
          [{ es: 'Ir + gerundio', hy: 'Աստիճանաբար անել' }, { es: 'Va mejorando.', hy: 'Աստիճանաբար բարելավվում է։' }],
        ],
      },
      {
        kind: 'note',
        label: { es: 'C. Perífrasis de participio', hy: 'Գ. Participio-ով բայական կառույցներ' },
        body: {
          es: 'Ejemplo: Lleva escritas tres páginas. Para el examen son especialmente importantes las perífrasis de infinitivo y las de gerundio.',
          hy: 'Օրինակ՝ Արդեն երեք էջ է գրել։ Քննության համար հատկապես կարևոր են perífrasis de infinitivo և perífrasis de gerundio կառույցները։',
        },
        tone: 'info',
      },
    ],
  },
  {
    id: 'analisis-morfologico',
    number: '9',
    title: {
      es: 'Análisis morfológico completo del verbo',
      hy: 'Բայի ամբողջական ձևաբանական վերլուծություն',
    },
    blocks: [
      {
        kind: 'paragraph',
        text: {
          es: 'Para analizar un verbo en el examen hay que determinar 8 características: 1. Infinitivo, 2. Persona, 3. Número, 4. Tiempo verbal, 5. Modo, 6. Voz, 7. Aspecto y 8. Conjugación.',
          hy: 'Քննության ժամանակ բայը վերլուծելու համար պետք է որոշել 8 հատկանիշ՝ 1. Անորոշ ձև, 2. Դեմք, 3. Թիվ, 4. Ժամանակ, 5. Եղանակ, 6. Սեռ, 7. Կերպ, 8. Խոնարհում։',
        },
      },
      {
        kind: 'table',
        caption: { es: 'Modelos resueltos para el examen (Ejemplos 1–8)', hy: 'Քննության լուծված մոդելներ (Օրինակներ 1–8)' },
        headers: [
          { es: 'Forma verbal', hy: 'Բայական ձև' },
          { es: 'Análisis morfológico completo', hy: 'Ամբողջական ձևաբանական վերլուծություն' },
        ],
        rows: [
          [
            { es: '1. Escribió', hy: 'Գրեց' },
            {
              es: '3.ª persona del singular, pretérito perfecto simple de indicativo, voz activa, aspecto perfectivo, 3.ª conjugación (escribir), forma simple.',
              hy: '3-րդ դեմք, եզակի թիվ, պարզ ավարտված անցյալ, սահմանական եղանակ, ներգործական սեռ, ավարտված կերպ, 3-րդ խոնարհում (escribir), պարզ ձև։',
            },
          ],
          [
            { es: '2. Jugábamos', hy: 'Խաղում էինք' },
            {
              es: '1.ª persona del plural, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, 1.ª conjugación (jugar), forma simple.',
              hy: '1-ին դեմք, հոգնակի թիվ, անցյալ անկատար, սահմանական եղանակ, ներգործական սեռ, անավարտ կերպ, 1-ին խոնարհում (jugar), պարզ ձև։',
            },
          ],
          [
            { es: '3. Comió', hy: 'Կերավ' },
            {
              es: '3.ª persona del singular, pretérito perfecto simple de indicativo, voz activa, aspecto perfectivo, 2.ª conjugación (comer).',
              hy: '3-րդ դեմք, եզակի թիվ, պարզ ավարտված անցյալ, սահմանական եղանակ, ներգործական սեռ, ավարտված կերպ, 2-րդ խոնարհում (comer)։',
            },
          ],
          [
            { es: '4. Comía', hy: 'Ուտում էի / Ուտում էր' },
            {
              es: '1.ª o 3.ª persona del singular, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, 2.ª conjugación (comer). Si no hay oración, indica ambas personas.',
              hy: '1-ին կամ 3-րդ դեմք, եզակի թիվ, անցյալ անկատար, սահմանական եղանակ, ներգործական սեռ, անավարտ կերպ, 2-րդ խոնարհում (comer)։ Եթե նախադասություն չկա, նշիր երկու դեմքերը։',
            },
          ],
          [
            { es: '5. Fue escrita', hy: 'Գրվեց (իգ.)' },
            {
              es: '3.ª persona del singular, pretérito perfecto simple de indicativo, voz pasiva (ser + participio), aspecto perfectivo, verbo principal escribir (3.ª conjugación).',
              hy: '3-րդ դեմք, եզակի թիվ, պարզ ավարտված անցյալ, սահմանական եղանակ, կրավորական սեռ (ser + participio), ավարտված կերպ, հիմնական բայ՝ escribir (3-րդ խոնարհում)։',
            },
          ],
          [
            { es: '6. Podía correr', hy: 'Կարող էի / էր վազել' },
            {
              es: 'Perífrasis verbal de infinitivo (modal de posibilidad/capacidad): auxiliar poder (1.ª/3.ª pers. sing., pret. imperfecto indicativo, voz activa, aspecto imperfectivo) + principal correr (2.ª conj.).',
              hy: 'Անորոշ դերբայով բայական կառույց (հնարավորության մոդալ)․ օժանդակ՝ poder (1-ին/3-րդ դեմք եզ., անցյալ անկատար, սահմանական, ներգործական, անավարտ կերպ) + հիմնական՝ correr (2-րդ խոնարհում)։',
            },
          ],
          [
            { es: '7. Han comprado', hy: 'Գնել են' },
            {
              es: '3.ª persona del plural, pretérito perfecto compuesto de indicativo, voz activa, aspecto perfectivo, 1.ª conjugación (comprar), forma compuesta.',
              hy: '3-րդ դեմք, հոգնակի թիվ, բաղադրյալ անցյալ, սահմանական եղանակ, ներգործական սեռ, ավարտված կերպ, 1-ին խոնարհում (comprar), բաղադրյալ ձև։',
            },
          ],
          [
            { es: '8. Estábamos estudiando', hy: 'Սովորում էինք' },
            {
              es: 'Perífrasis verbal de gerundio (aspectual durativa): auxiliar estar (1.ª pers. pl., pret. imperfecto indicativo, voz activa, aspecto imperfectivo) + principal estudiar.',
              hy: 'Գերունդիոյով բայական կառույց (տևական կերպի)․ օժանդակ՝ estar (1-ին դեմք հոգն., անցյալ անկատար, սահմանական, ներգործական, անավարտ կերպ) + հիմնական՝ estudiar։',
            },
          ],
        ],
      },
      {
        kind: 'table',
        caption: { es: 'Resumen para memorizar — Hoja de repaso', hy: 'Ամենակարևոր հուշաթերթիկը քննության համար' },
        headers: [
          { es: 'Verbo', hy: 'Բայ' },
          { es: 'Tiempo', hy: 'Ժամանակ' },
          { es: 'Voz', hy: 'Սեռ' },
          { es: 'Aspecto', hy: 'Կերպ' },
        ],
        rows: [
          [{ es: 'Comió', hy: 'Կերավ' }, { es: 'Indefinido', hy: 'Պարզ ավարտված անցյալ' }, { es: 'Activa', hy: 'Ներգործական' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Comía', hy: 'Ուտում էր' }, { es: 'Imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Activa', hy: 'Ներգործական' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
          [{ es: 'Habló', hy: 'Խոսեց' }, { es: 'Indefinido', hy: 'Պարզ ավարտված անցյալ' }, { es: 'Activa', hy: 'Ներգործական' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Hablaba', hy: 'Խոսում էր' }, { es: 'Imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Activa', hy: 'Ներգործական' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
          [{ es: 'Ha escrito', hy: 'Գրել է' }, { es: 'Perfecto compuesto', hy: 'Բաղադրյալ անցյալ' }, { es: 'Activa', hy: 'Ներգործական' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Fue escrito', hy: 'Գրվեց' }, { es: 'Indefinido', hy: 'Պարզ ավարտված անցյալ' }, { es: 'Pasiva', hy: 'Կրավորական' }, { es: 'Perfectivo', hy: 'Ավարտված' }],
          [{ es: 'Era escrito', hy: 'Գրվում էր' }, { es: 'Imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Pasiva', hy: 'Կրավորական' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
          [{ es: 'Jugábamos', hy: 'Խաղում էինք' }, { es: 'Imperfecto', hy: 'Անցյալ անկատար' }, { es: 'Activa', hy: 'Ներգործական' }, { es: 'Imperfectivo', hy: 'Անավարտ' }],
        ],
      },
      {
        kind: 'note',
        label: { es: 'Regla de oro para el examen', hy: 'Ոսկե կանոն քննության համար' },
        body: {
          es: 'No confundas tiempo, voz y aspecto: son tres características distintas. Primero determina el tiempo, luego voz activa o pasiva y al final aspecto perfectivo o imperfectivo.',
          hy: 'Քննության ժամանակ պետք չէ շփոթել բայի ժամանակը, սեռը և կերպը։ Դրանք երեք տարբեր քերականական հատկանիշներ են։ Նախ որոշիր բայի ժամանակը, այնուհետև՝ voz activa կամ pasiva, իսկ վերջում՝ aspecto perfectivo կամ imperfectivo։',
        },
        tone: 'info',
      },
    ],
  },
];

export const verboExercises: ExerciseGroup[] = [
  {
    id: 'v-ej1',
    number: 'Ejercicio 1',
    title: { es: 'Identifica el infinitivo y la conjugación', hy: 'Գտիր բայի անորոշ ձևը և որոշիր խոնարհումը' },
    instruction: {
      es: 'Escribe el infinitivo y la conjugación (1.ª, 2.ª o 3.ª) de cada verbo.',
      hy: 'Գրիր յուրաքանչյուր բայի անորոշ ձևը և խոնարհումը (1-ին, 2-րդ կամ 3-րդ)։',
    },
    items: [
      { id: 'v1-1', prompt: { es: 'Escribió', hy: 'Գրեց' }, solution: { es: 'escribir · 3.ª conjugación', hy: 'գրել · 3-րդ խոնարհում' } },
      { id: 'v1-2', prompt: { es: 'Cantábamos', hy: 'Երգում էինք' }, solution: { es: 'cantar · 1.ª conjugación', hy: 'երգել · 1-ին խոնարհում' } },
      { id: 'v1-3', prompt: { es: 'Comieron', hy: 'Կերան' }, solution: { es: 'comer · 2.ª conjugación', hy: 'ուտել · 2-րդ խոնարհում' } },
      { id: 'v1-4', prompt: { es: 'Viviste', hy: 'Ապրեցիր' }, solution: { es: 'vivir · 3.ª conjugación', hy: 'ապրել · 3-րդ խոնարհում' } },
      { id: 'v1-5', prompt: { es: 'Compraron', hy: 'Գնեցին' }, solution: { es: 'comprar · 1.ª conjugación', hy: 'գնել · 1-ին խոնարհում' } },
      { id: 'v1-6', prompt: { es: 'Bebías', hy: 'Խմում էիր' }, solution: { es: 'beber · 2.ª conjugación', hy: 'խմել · 2-րդ խոնարհում' } },
      { id: 'v1-7', prompt: { es: 'Salieron', hy: 'Դուրս եկան' }, solution: { es: 'salir · 3.ª conjugación', hy: 'դուրս գալ · 3-րդ խոնարհում' } },
      { id: 'v1-8', prompt: { es: 'Jugasteis', hy: 'Խաղացիք' }, solution: { es: 'jugar · 1.ª conjugación', hy: 'խաղալ · 1-ին խոնարհում' } },
      { id: 'v1-9', prompt: { es: 'Corremos', hy: 'Վազում ենք' }, solution: { es: 'correr · 2.ª conjugación', hy: 'վազել · 2-րդ խոնարհում' } },
      { id: 'v1-10', prompt: { es: 'Abrieron', hy: 'Բացեցին' }, solution: { es: 'abrir · 3.ª conjugación', hy: 'բացել · 3-րդ խոնարհում' } },
      { id: 'v1-11', prompt: { es: 'Durmieron', hy: 'Քնեցին' }, solution: { es: 'dormir · 3.ª conjugación', hy: 'քնել · 3-րդ խոնարհում' } },
      { id: 'v1-12', prompt: { es: 'Estudiaba', hy: 'Սովորում էի / էր' }, solution: { es: 'estudiar · 1.ª conjugación', hy: 'սովորել · 1-ին խոնարհում' } },
    ],
  },
  {
    id: 'v-ej2',
    number: 'Ejercicio 2',
    title: { es: 'Identifica la persona y el número', hy: 'Որոշիր բայի դեմքը և թիվը' },
    instruction: {
      es: 'Indica la persona (1.ª, 2.ª o 3.ª) y el número (singular o plural).',
      hy: 'Նշիր բայի դեմքը (1-ին, 2-րդ կամ 3-րդ) և թիվը (եզակի կամ հոգնակի)։',
    },
    items: [
      { id: 'v2-1', prompt: { es: 'Escribiste', hy: 'Գրեցիր' }, solution: { es: '2.ª persona · singular', hy: '2-րդ դեմք · եզակի' } },
      { id: 'v2-2', prompt: { es: 'Jugábamos', hy: 'Խաղում էինք' }, solution: { es: '1.ª persona · plural', hy: '1-ին դեմք · հոգնակի' } },
      { id: 'v2-3', prompt: { es: 'Comió', hy: 'Կերավ' }, solution: { es: '3.ª persona · singular', hy: '3-րդ դեմք · եզակի' } },
      { id: 'v2-4', prompt: { es: 'Compraron', hy: 'Գնեցին' }, solution: { es: '3.ª persona · plural', hy: '3-րդ դեմք · հոգնակի' } },
      { id: 'v2-5', prompt: { es: 'Hablasteis', hy: 'Խոսեցիք' }, solution: { es: '2.ª persona · plural', hy: '2-րդ դեմք · հոգնակի' } },
      { id: 'v2-6', prompt: { es: 'Viví', hy: 'Ապրեցի' }, solution: { es: '1.ª persona · singular', hy: '1-ին դեմք · եզակի' } },
      { id: 'v2-7', prompt: { es: 'Corrieron', hy: 'Վազեցին' }, solution: { es: '3.ª persona · plural', hy: '3-րդ դեմք · հոգնակի' } },
      { id: 'v2-8', prompt: { es: 'Estudiamos', hy: 'Սովորում ենք / Սովորեցինք' }, solution: { es: '1.ª persona · plural', hy: '1-ին դեմք · հոգնակի' } },
      { id: 'v2-9', prompt: { es: 'Cantabas', hy: 'Երգում էիր' }, solution: { es: '2.ª persona · singular', hy: '2-րդ դեմք · եզակի' } },
      { id: 'v2-10', prompt: { es: 'Dormían', hy: 'Քնում էին' }, solution: { es: '3.ª persona · plural', hy: '3-րդ դեմք · հոգնակի' } },
      { id: 'v2-11', prompt: { es: 'Comía', hy: 'Ուտում էի / էր' }, solution: { es: '1.ª o 3.ª persona · singular', hy: '1-ին կամ 3-րդ դեմք · եզակի' } },
      { id: 'v2-12', prompt: { es: 'Escribo', hy: 'Գրում եմ' }, solution: { es: '1.ª persona · singular', hy: '1-ին դեմք · եզակի' } },
    ],
  },
  {
    id: 'v-ej3',
    number: 'Ejercicio 3',
    title: { es: 'Identifica el tiempo verbal', hy: 'Որոշիր բայի ժամանակը' },
    instruction: {
      es: 'Indica el tiempo verbal de cada forma del modo indicativo.',
      hy: 'Նշիր սահմանական եղանակի յուրաքանչյուր բայական ձևի ժամանակը։',
    },
    items: [
      { id: 'v3-1', prompt: { es: 'Escribió', hy: 'Գրեց' }, solution: { es: 'Pretérito perfecto simple', hy: 'Պարզ ավարտված անցյալ' } },
      { id: 'v3-2', prompt: { es: 'Jugábamos', hy: 'Խաղում էինք' }, solution: { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' } },
      { id: 'v3-3', prompt: { es: 'He comido', hy: 'Կերել եմ' }, solution: { es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' } },
      { id: 'v3-4', prompt: { es: 'Hablaré', hy: 'Կխոսեմ' }, solution: { es: 'Futuro simple', hy: 'Ապառնի ժամանակ' } },
      { id: 'v3-5', prompt: { es: 'Compran', hy: 'Գնում են' }, solution: { es: 'Presente', hy: 'Ներկա ժամանակ' } },
      { id: 'v3-6', prompt: { es: 'Comía', hy: 'Ուտում էի / էր' }, solution: { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' } },
      { id: 'v3-7', prompt: { es: 'Vivieron', hy: 'Ապրեցին' }, solution: { es: 'Pretérito perfecto simple', hy: 'Պարզ ավարտված անցյալ' } },
      { id: 'v3-8', prompt: { es: 'Has estudiado', hy: 'Սովորել ես' }, solution: { es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' } },
      { id: 'v3-9', prompt: { es: 'Dormíamos', hy: 'Քնում էինք' }, solution: { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' } },
      { id: 'v3-10', prompt: { es: 'Escribiréis', hy: 'Կգրեք' }, solution: { es: 'Futuro simple', hy: 'Ապառնի ժամանակ' } },
      { id: 'v3-11', prompt: { es: 'Corrieron', hy: 'Վազեցին' }, solution: { es: 'Pretérito perfecto simple', hy: 'Պարզ ավարտված անցյալ' } },
      { id: 'v3-12', prompt: { es: 'Hablas', hy: 'Խոսում ես' }, solution: { es: 'Presente', hy: 'Ներկա ժամանակ' } },
      { id: 'v3-13', prompt: { es: 'Había terminado', hy: 'Ավարտել էի / էր' }, solution: { es: 'Pretérito pluscuamperfecto', hy: 'Վաղակատար անցյալ' } },
      { id: 'v3-14', prompt: { es: 'Han salido', hy: 'Դուրս են եկել' }, solution: { es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' } },
      { id: 'v3-15', prompt: { es: 'Estudiaban', hy: 'Սովորում էին' }, solution: { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' } },
    ],
  },
  {
    id: 'v-ej4',
    number: 'Ejercicio 4',
    title: { es: 'Perfectivo o imperfectivo', hy: 'Ավարտված կամ անավարտ կերպ' },
    instruction: {
      es: 'Indica si cada verbo tiene aspecto perfectivo o imperfectivo.',
      hy: 'Որոշիր՝ բայը ավարտված (perfectivo), թե անավարտ (imperfectivo) կերպով է։',
    },
    items: [
      { id: 'v4-1', prompt: { es: 'Comió', hy: 'Կերավ' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
      { id: 'v4-2', prompt: { es: 'Comía', hy: 'Ուտում էր' }, solution: { es: 'Imperfectivo', hy: 'Անավարտ կերպ' } },
      { id: 'v4-3', prompt: { es: 'Escribió', hy: 'Գրեց' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
      { id: 'v4-4', prompt: { es: 'Escribía', hy: 'Գրում էր' }, solution: { es: 'Imperfectivo', hy: 'Անավարտ կերպ' } },
      { id: 'v4-5', prompt: { es: 'Jugábamos', hy: 'Խաղում էինք' }, solution: { es: 'Imperfectivo', hy: 'Անավարտ կերպ' } },
      { id: 'v4-6', prompt: { es: 'Compraron', hy: 'Գնեցին' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
      { id: 'v4-7', prompt: { es: 'Vivían', hy: 'Ապրում էին' }, solution: { es: 'Imperfectivo', hy: 'Անավարտ կերպ' } },
      { id: 'v4-8', prompt: { es: 'He estudiado', hy: 'Սովորել եմ' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
      { id: 'v4-9', prompt: { es: 'Hablaste', hy: 'Խոսեցիր' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
      { id: 'v4-10', prompt: { es: 'Corríamos', hy: 'Վազում էինք' }, solution: { es: 'Imperfectivo', hy: 'Անավարտ կերպ' } },
      { id: 'v4-11', prompt: { es: 'Fueron invitados', hy: 'Հրավիրվեցին' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
      { id: 'v4-12', prompt: { es: 'Eran invitados', hy: 'Հրավիրվում էին' }, solution: { es: 'Imperfectivo', hy: 'Անավարտ կերպ' } },
      { id: 'v4-13', prompt: { es: 'Dormían', hy: 'Քնում էին' }, solution: { es: 'Imperfectivo', hy: 'Անավարտ կերպ' } },
      { id: 'v4-14', prompt: { es: 'Terminó', hy: 'Ավարտեց' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
      { id: 'v4-15', prompt: { es: 'Habíamos comido', hy: 'Կերել էինք' }, solution: { es: 'Perfectivo', hy: 'Ավարտված կերպ' } },
    ],
  },
  {
    id: 'v-ej5',
    number: 'Ejercicio 5',
    title: { es: 'Voz activa o voz pasiva', hy: 'Ներգործական կամ կրավորական սեռ' },
    instruction: {
      es: 'Determina si cada oración está en voz activa o en voz pasiva.',
      hy: 'Որոշիր՝ նախադասությունը ներգործական, թե կրավորական սեռով է։',
    },
    items: [
      { id: 'v5-1', prompt: { es: '1. Pedro escribió una carta.', hy: '1. Պեդրոն նամակ գրեց։' }, solution: { es: 'Voz activa', hy: 'Ներգործական սեռ' } },
      { id: 'v5-2', prompt: { es: '2. La carta fue escrita por Pedro.', hy: '2. Նամակը գրվեց Պեդրոյի կողմից։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
      { id: 'v5-3', prompt: { es: '3. María preparó la cena.', hy: '3. Մարիան ընթրիքը պատրաստեց։' }, solution: { es: 'Voz activa', hy: 'Ներգործական սեռ' } },
      { id: 'v5-4', prompt: { es: '4. La cena fue preparada por María.', hy: '4. Ընթրիքը պատրաստվեց Մարիայի կողմից։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
      { id: 'v5-5', prompt: { es: '5. Los alumnos han terminado los ejercicios.', hy: '5. Աշակերտներն ավարտել են վարժությունները։' }, solution: { es: 'Voz activa', hy: 'Ներգործական սեռ' } },
      { id: 'v5-6', prompt: { es: '6. Los ejercicios fueron corregidos por el profesor.', hy: '6. Վարժություններն ուղղվեցին ուսուցչի կողմից։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
      { id: 'v5-7', prompt: { es: '7. El equipo ganó el partido.', hy: '7. Թիմը հաղթեց խաղը։' }, solution: { es: 'Voz activa', hy: 'Ներգործական սեռ' } },
      { id: 'v5-8', prompt: { es: '8. El partido fue ganado por el equipo.', hy: '8. Խաղը հաղթվեց թիմի կողմից։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
      { id: 'v5-9', prompt: { es: '9. Las ventanas serán abiertas mañana.', hy: '9. Պատուհանները կբացվեն վաղը։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
      { id: 'v5-10', prompt: { es: '10. Nosotros compramos un ordenador.', hy: '10. Մենք համակարգիչ գնեցինք։' }, solution: { es: 'Voz activa', hy: 'Ներգործական սեռ' } },
      { id: 'v5-11', prompt: { es: '11. El libro ha sido publicado.', hy: '11. Գիրքը հրատարակվել է։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
      { id: 'v5-12', prompt: { es: '12. Carlos estaba leyendo una revista.', hy: '12. Կառլոսն ամսագիր էր կարդում։' }, solution: { es: 'Voz activa', hy: 'Ներգործական սեռ' } },
      { id: 'v5-13', prompt: { es: '13. La canción fue cantada por los niños.', hy: '13. Երգը երգվեց երեխաների կողմից։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
      { id: 'v5-14', prompt: { es: '14. Los estudiantes escribían los textos.', hy: '14. Աշակերտները տեքստեր էին գրում։' }, solution: { es: 'Voz activa', hy: 'Ներգործական սեռ' } },
      { id: 'v5-15', prompt: { es: '15. La casa será construida el próximo año.', hy: '15. Տունը կկառուցվի հաջորդ տարի։' }, solution: { es: 'Voz pasiva', hy: 'Կրավորական սեռ' } },
    ],
  },
  {
    id: 'v-ej6',
    number: 'Ejercicio 6',
    title: { es: 'Transforma de voz activa a voz pasiva', hy: 'Փոխիր ներգործական սեռից կրավորական սեռի' },
    instruction: {
      es: 'Transforma cada oración a voz pasiva manteniendo el mismo tiempo verbal.',
      hy: 'Փոխիր ներգործական սեռից կրավորական սեռի՝ պահպանելով բայի ժամանակը։',
    },
    example: {
      es: 'Ejemplo: Pedro escribió una carta. → La carta fue escrita por Pedro.',
      hy: 'Օրինակ՝ Պեդրոն նամակ գրեց։ → Նամակը գրվեց Պեդրոյի կողմից։',
    },
    items: [
      { id: 'v6-1', prompt: { es: '1. María compró las flores.', hy: '1. Մարիան գնեց ծաղիկները։' }, solution: { es: 'Las flores fueron compradas por María.', hy: 'Ծաղիկները գնվեցին Մարիայի կողմից։' } },
      { id: 'v6-2', prompt: { es: '2. El profesor explica la lección.', hy: '2. Ուսուցիչը բացատրում է դասը։' }, solution: { es: 'La lección es explicada por el profesor.', hy: 'Դասը բացատրվում է ուսուցչի կողմից։' } },
      { id: 'v6-3', prompt: { es: '3. Los alumnos escribieron los textos.', hy: '3. Աշակերտները գրեցին տեքստերը։' }, solution: { es: 'Los textos fueron escritos por los alumnos.', hy: 'Տեքստերը գրվեցին աշակերտների կողմից։' } },
      { id: 'v6-4', prompt: { es: '4. Carlos abrirá las ventanas.', hy: '4. Կառլոսը կբացի պատուհանները։' }, solution: { es: 'Las ventanas serán abiertas por Carlos.', hy: 'Պատուհանները կբացվեն Կառլոսի կողմից։' } },
      { id: 'v6-5', prompt: { es: '5. Ana ha preparado la comida.', hy: '5. Անան պատրաստել է ուտելիքը։' }, solution: { es: 'La comida ha sido preparada por Ana.', hy: 'Ուտելիքը պատրաստվել է Անայի կողմից։' } },
      { id: 'v6-6', prompt: { es: '6. El médico examinó al paciente.', hy: '6. Բժիշկը զննեց հիվանդին։' }, solution: { es: 'El paciente fue examinado por el médico.', hy: 'Հիվանդը զննվեց բժշկի կողմից։' } },
      { id: 'v6-7', prompt: { es: '7. Los niños pintaron el dibujo.', hy: '7. Երեխաները նկարեցին նկարը։' }, solution: { es: 'El dibujo fue pintado por los niños.', hy: 'Նկարը նկարվեց երեխաների կողմից։' } },
      { id: 'v6-8', prompt: { es: '8. El director firmará los documentos.', hy: '8. Տնօրենը կստորագրի փաստաթղթերը։' }, solution: { es: 'Los documentos serán firmados por el director.', hy: 'Փաստաթղթերը կստորագրվեն տնօրենի կողմից։' } },
      { id: 'v6-9', prompt: { es: '9. Pedro cerró la puerta.', hy: '9. Պեդրոն փակեց դուռը։' }, solution: { es: 'La puerta fue cerrada por Pedro.', hy: 'Դուռը փակվեց Պեդրոյի կողմից։' } },
      { id: 'v6-10', prompt: { es: '10. El equipo ganó el campeonato.', hy: '10. Թիմը հաղթեց առաջնությունը։' }, solution: { es: 'El campeonato fue ganado por el equipo.', hy: 'Առաջնությունը հաղթվեց թիմի կողմից։' } },
    ],
  },
  {
    id: 'v-ej7',
    number: 'Ejercicio 7',
    title: { es: 'Infinitivo, gerundio o participio', hy: 'Անորոշ ձև, գերունդիո կամ participio' },
    instruction: {
      es: 'Identifica qué forma no personal del verbo es cada palabra.',
      hy: 'Որոշիր բայի անդեմ ձևը յուրաքանչյուր բառի համար։',
    },
    items: [
      { id: 'v7-1', prompt: { es: 'Escribir', hy: 'Գրել' }, solution: { es: 'Infinitivo', hy: 'Անորոշ ձև' } },
      { id: 'v7-2', prompt: { es: 'Comiendo', hy: 'Ուտելիս / ուտելով' }, solution: { es: 'Gerundio', hy: 'Գերունդիո' } },
      { id: 'v7-3', prompt: { es: 'Escrito', hy: 'Գրված' }, solution: { es: 'Participio (irregular)', hy: 'Participio (անկանոն)' } },
      { id: 'v7-4', prompt: { es: 'Jugando', hy: 'Խաղալիս' }, solution: { es: 'Gerundio', hy: 'Գերունդիո' } },
      { id: 'v7-5', prompt: { es: 'Hablar', hy: 'Խոսել' }, solution: { es: 'Infinitivo', hy: 'Անորոշ ձև' } },
      { id: 'v7-6', prompt: { es: 'Comprado', hy: 'Գնված' }, solution: { es: 'Participio', hy: 'Participio' } },
      { id: 'v7-7', prompt: { es: 'Abierto', hy: 'Բացված' }, solution: { es: 'Participio (irregular)', hy: 'Participio (անկանոն)' } },
      { id: 'v7-8', prompt: { es: 'Viviendo', hy: 'Ապրելիս' }, solution: { es: 'Gerundio', hy: 'Գերունդիո' } },
      { id: 'v7-9', prompt: { es: 'Correr', hy: 'Վազել' }, solution: { es: 'Infinitivo', hy: 'Անորոշ ձև' } },
      { id: 'v7-10', prompt: { es: 'Hecho', hy: 'Արված' }, solution: { es: 'Participio (irregular)', hy: 'Participio (անկանոն)' } },
      { id: 'v7-11', prompt: { es: 'Estudiando', hy: 'Սովորելիս' }, solution: { es: 'Gerundio', hy: 'Գերունդիո' } },
      { id: 'v7-12', prompt: { es: 'Dicho', hy: 'Ասված' }, solution: { es: 'Participio (irregular)', hy: 'Participio (անկանոն)' } },
      { id: 'v7-13', prompt: { es: 'Beber', hy: 'Խմել' }, solution: { es: 'Infinitivo', hy: 'Անորոշ ձև' } },
      { id: 'v7-14', prompt: { es: 'Durmiendo', hy: 'Քնելիս' }, solution: { es: 'Gerundio', hy: 'Գերունդիո' } },
      { id: 'v7-15', prompt: { es: 'Visto', hy: 'Տեսած' }, solution: { es: 'Participio (irregular)', hy: 'Participio (անկանոն)' } },
    ],
  },
  {
    id: 'v-ej8',
    number: 'Ejercicio 8',
    title: { es: 'Identifica las perífrasis verbales', hy: 'Գտիր բայական կառույցները' },
    instruction: {
      es: 'Encuentra la perífrasis verbal, el auxiliar, el verbo principal y el tipo de perífrasis.',
      hy: 'Գտիր բայական կառույցը, օժանդակ և հիմնական բայերը, ապա որոշիր կառույցի տեսակը։',
    },
    items: [
      { id: 'v8-1', prompt: { es: 'Podía correr rápidamente.', hy: 'Կարող էր արագ վազել։' }, solution: { es: 'Podía correr · de infinitivo (modal de posibilidad/capacidad) · aux. poder + princ. correr', hy: 'Podía correr · անորոշ դերբայով (հնարավորության մոդալ) · օժանդակ poder + հիմնական correr' } },
      { id: 'v8-2', prompt: { es: 'Tengo que estudiar.', hy: 'Պետք է սովորեմ։' }, solution: { es: 'Tengo que estudiar · de infinitivo (modal de obligación) · aux. tener + princ. estudiar', hy: 'Tengo que estudiar · անորոշ դերբայով (պարտավորության մոդալ) · օժանդակ tener + հիմնական estudiar' } },
      { id: 'v8-3', prompt: { es: 'Estamos jugando.', hy: 'Հիմա խաղում ենք։' }, solution: { es: 'Estamos jugando · de gerundio (aspectual durativa) · aux. estar + princ. jugar', hy: 'Estamos jugando · գերունդիոյով (տևական) · օժանդակ estar + հիմնական jugar' } },
      { id: 'v8-4', prompt: { es: 'Sigue hablando.', hy: 'Շարունակում է խոսել։' }, solution: { es: 'Sigue hablando · de gerundio (aspectual durativa/continuativa) · aux. seguir + princ. hablar', hy: 'Sigue hablando · գերունդիոյով (շարունակական) · օժանդակ seguir + հիմնական hablar' } },
      { id: 'v8-5', prompt: { es: 'Voy a comprar un libro.', hy: 'Գնելու եմ մի գիրք։' }, solution: { es: 'Voy a comprar · de infinitivo (aspectual prospectiva) · aux. ir + princ. comprar', hy: 'Voy a comprar · անորոշ դերբայով (ապագային ուղղված) · օժանդակ ir + հիմնական comprar' } },
      { id: 'v8-6', prompt: { es: 'Empezó a llorar.', hy: 'Սկսեց լաց լինել։' }, solution: { es: 'Empezó a llorar · de infinitivo (aspectual incoativa) · aux. empezar + princ. llorar', hy: 'Empezó a llorar · անորոշ դերբայով (սկսման) · օժանդակ empezar + հիմնական llorar' } },
      { id: 'v8-7', prompt: { es: 'Acaba de llegar.', hy: 'Հենց նոր հասավ։' }, solution: { es: 'Acaba de llegar · de infinitivo (aspectual de acción reciente) · aux. acabar + princ. llegar', hy: 'Acaba de llegar · անորոշ դերբայով (նոր ավարտված) · օժանդակ acabar + հիմնական llegar' } },
      { id: 'v8-8', prompt: { es: 'Debemos trabajar.', hy: 'Պարտավոր ենք աշխատել։' }, solution: { es: 'Debemos trabajar · de infinitivo (modal de obligación) · aux. deber + princ. trabajar', hy: 'Debemos trabajar · անորոշ դերբայով (պարտավորության մոդալ) · օժանդակ deber + հիմնական trabajar' } },
      { id: 'v8-9', prompt: { es: 'Volvió a llamar.', hy: 'Կրկին զանգեց։' }, solution: { es: 'Volvió a llamar · de infinitivo (aspectual reiterativa) · aux. volver + princ. llamar', hy: 'Volvió a llamar · անորոշ դերբայով (կրկնության) · օժանդակ volver + հիմնական llamar' } },
      { id: 'v8-10', prompt: { es: 'Llevamos dos horas estudiando.', hy: 'Երկու ժամ է՝ սովորում ենք։' }, solution: { es: 'Llevamos... estudiando · de gerundio (aspectual durativa) · aux. llevar + princ. estudiar', hy: 'Llevamos... estudiando · գերունդիոյով (տևական) · օժանդակ llevar + հիմնական estudiar' } },
      { id: 'v8-11', prompt: { es: 'Dejó de jugar.', hy: 'Դադարեց խաղալ։' }, solution: { es: 'Dejó de jugar · de infinitivo (aspectual terminativa) · aux. dejar + princ. jugar', hy: 'Dejó de jugar · անորոշ դերբայով (ավարտման) · օժանդակ dejar + հիմնական jugar' } },
      { id: 'v8-12', prompt: { es: 'Va mejorando.', hy: 'Աստիճանաբար բարելավվում է։' }, solution: { es: 'Va mejorando · de gerundio (aspectual progresiva) · aux. ir + princ. mejorar', hy: 'Va mejorando · գերունդիոյով (աստիճանական) · օժանդակ ir + հիմնական mejorar' } },
    ],
  },
  {
    id: 'v-ej9',
    number: 'Ejercicio 9',
    title: { es: 'Análisis morfológico completo', hy: 'Ամբողջական ձևաբանական վերլուծություն' },
    instruction: {
      es: 'Realiza el análisis morfológico completo indicando infinitivo, persona, número, tiempo, modo, voz, aspecto y conjugación.',
      hy: 'Կատարիր յուրաքանչյուր բայի ամբողջական ձևաբանական վերլուծությունը՝ նշելով infinitivo, persona, número, tiempo, modo, voz, aspecto և conjugación։',
    },
    items: [
      { id: 'v9-1', prompt: { es: '1. Escribieron', hy: '1. Գրեցին' }, solution: { es: 'escribir · 3.ª pers. pl. · pretérito perfecto simple · indicativo · voz activa · perfectivo · 3.ª conj.', hy: 'escribir · 3-րդ դեմք հոգն. · պարզ ավարտված անցյալ · սահմանական · ներգործական · ավարտված · 3-րդ խոնարհում' } },
      { id: 'v9-2', prompt: { es: '2. Jugábamos', hy: '2. Խաղում էինք' }, solution: { es: 'jugar · 1.ª pers. pl. · pretérito imperfecto · indicativo · voz activa · imperfectivo · 1.ª conj.', hy: 'jugar · 1-ին դեմք հոգն. · անցյալ անկատար · սահմանական · ներգործական · անավարտ · 1-ին խոնարհում' } },
      { id: 'v9-3', prompt: { es: '3. Comiste', hy: '3. Կերար' }, solution: { es: 'comer · 2.ª pers. sing. · pretérito perfecto simple · indicativo · voz activa · perfectivo · 2.ª conj.', hy: 'comer · 2-րդ դեմք եզ. · պարզ ավարտված անցյալ · սահմանական · ներգործական · ավարտված · 2-րդ խոնարհում' } },
      { id: 'v9-4', prompt: { es: '4. Hablaban', hy: '4. Խոսում էին' }, solution: { es: 'hablar · 3.ª pers. pl. · pretérito imperfecto · indicativo · voz activa · imperfectivo · 1.ª conj.', hy: 'hablar · 3-րդ դեմք հոգն. · անցյալ անկատար · սահմանական · ներգործական · անավարտ · 1-ին խոնարհում' } },
      { id: 'v9-5', prompt: { es: '5. Compró', hy: '5. Գնեց' }, solution: { es: 'comprar · 3.ª pers. sing. · pretérito perfecto simple · indicativo · voz activa · perfectivo · 1.ª conj.', hy: 'comprar · 3-րդ դեմք եզ. · պարզ ավարտված անցյալ · սահմանական · ներգործական · ավարտված · 1-ին խոնարհում' } },
      { id: 'v9-6', prompt: { es: '6. Vivisteis', hy: '6. Ապրեցիք' }, solution: { es: 'vivir · 2.ª pers. pl. · pretérito perfecto simple · indicativo · voz activa · perfectivo · 3.ª conj.', hy: 'vivir · 2-րդ դեմք հոգն. · պարզ ավարտված անցյալ · սահմանական · ներգործական · ավարտված · 3-րդ խոնարհում' } },
      { id: 'v9-7', prompt: { es: '7. Han estudiado', hy: '7. Սովորել են' }, solution: { es: 'estudiar · 3.ª pers. pl. · pretérito perfecto compuesto · indicativo · voz activa · perfectivo · 1.ª conj.', hy: 'estudiar · 3-րդ դեմք հոգն. · բաղադրյալ անցյալ · սահմանական · ներգործական · ավարտված · 1-ին խոնարհում' } },
      { id: 'v9-8', prompt: { es: '8. Escribiremos', hy: '8. Կգրենք' }, solution: { es: 'escribir · 1.ª pers. pl. · futuro simple · indicativo · voz activa · imperfectivo · 3.ª conj.', hy: 'escribir · 1-ին դեմք հոգն. · պարզ ապառնի · սահմանական · ներգործական · անավարտ · 3-րդ խոնարհում' } },
      { id: 'v9-9', prompt: { es: '9. Bebíamos', hy: '9. Խմում էինք' }, solution: { es: 'beber · 1.ª pers. pl. · pretérito imperfecto · indicativo · voz activa · imperfectivo · 2.ª conj.', hy: 'beber · 1-ին դեմք հոգն. · անցյալ անկատար · սահմանական · ներգործական · անավարտ · 2-րդ խոնարհում' } },
      { id: 'v9-10', prompt: { es: '10. Fue construido', hy: '10. Կառուցվեց' }, solution: { es: 'construir · 3.ª pers. sing. · pretérito perfecto simple · indicativo · voz pasiva (ser + participio) · perfectivo · 3.ª conj.', hy: 'construir · 3-րդ դեմք եզ. · պարզ ավարտված անցյալ · սահմանական · կրավորական սեռ · ավարտված · 3-րդ խոնարհում' } },
      { id: 'v9-11', prompt: { es: '11. Podíamos correr', hy: '11. Կարող էինք վազել' }, solution: { es: 'Perífrasis de infinitivo (modal posibilidad) · aux. poder (1.ª pers. pl., pret. imperfecto indicativo, activa, imperfectivo) + correr (2.ª conj.)', hy: 'Անորոշ դերբայով բայական կառույց (հնարավորություն) · օժանդակ poder (1-ին դեմք հոգն., անցյալ անկատար, ներգործական, անավարտ) + correr (2-րդ խոն.)' } },
      { id: 'v9-12', prompt: { es: '12. Están jugando', hy: '12. Հիմա խաղում են' }, solution: { es: 'Perífrasis de gerundio (aspectual durativa) · aux. estar (3.ª pers. pl., presente indicativo, activa, imperfectivo) + jugar (1.ª conj.)', hy: 'Գերունդիոյով բայական կառույց (տևական) · օժանդակ estar (3-րդ դեմք հոգն., ներկա, ներգործական, անավարտ) + jugar (1-ին խոն.)' } },
      { id: 'v9-13', prompt: { es: '13. Fueron compradas', hy: '13. Գնվեցին (իգ.)' }, solution: { es: 'comprar · 3.ª pers. pl. · pretérito perfecto simple · indicativo · voz pasiva (ser + participio) · perfectivo · 1.ª conj.', hy: 'comprar · 3-րդ դեմք հոգն. · պարզ ավարտված անցյալ · սահմանական · կրավորական սեռ · ավարտված · 1-ին խոնարհում' } },
      { id: 'v9-14', prompt: { es: '14. Ha terminado', hy: '14. Ավարտել է' }, solution: { es: 'terminar · 3.ª pers. sing. · pretérito perfecto compuesto · indicativo · voz activa · perfectivo · 1.ª conj.', hy: 'terminar · 3-րդ դեմք եզ. · բաղադրյալ անցյալ · սահմանական · ներգործական · ավարտված · 1-ին խոնարհում' } },
      { id: 'v9-15', prompt: { es: '15. Cantasteis', hy: '15. Երգեցիք' }, solution: { es: 'cantar · 2.ª pers. pl. · pretérito perfecto simple · indicativo · voz activa · perfectivo · 1.ª conj.', hy: 'cantar · 2-րդ դեմք հոգն. · պարզ ավարտված անցյալ · սահմանական · ներգործական · ավարտված · 1-ին խոնարհում' } },
    ],
  },
];

export const verboExamQuestions: ExamQuestion[] = [
  {
    id: 1,
    question: { es: '¿Qué es el modo indicativo?', hy: 'Ի՞նչ է սահմանական եղանակը։' },
    options: [
      { es: 'Expresa órdenes.', hy: 'Արտահայտում է հրամաններ։' },
      { es: 'Expresa hechos y acciones reales.', hy: 'Արտահայտում է փաստեր և իրական գործողություններ։' },
      { es: 'Es una forma no personal.', hy: 'Բայի անդեմ ձև է։' },
      { es: 'Expresa únicamente deseos.', hy: 'Արտահայտում է միայն ցանկություններ։' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'El modo indicativo presenta hechos, acciones reales e información objetiva.',
      hy: 'Սահմանական եղանակը ներկայացնում է փաստեր, իրական գործողություններ և օբյեկտիվ տեղեկություն։',
    },
  },
  {
    id: 2,
    question: { es: '¿A qué conjugación pertenece el verbo «escribió»?', hy: 'Ո՞ր խոնարհմանն է պատկանում «escribió» բայը։' },
    options: [
      { es: 'Primera conjugación (-ar)', hy: 'Առաջին խոնարհում (-ar)' },
      { es: 'Segunda conjugación (-er)', hy: 'Երկրորդ խոնարհում (-er)' },
      { es: 'Tercera conjugación (-ir)', hy: 'Երրորդ խոնարհում (-ir)' },
      { es: 'No tiene conjugación', hy: 'Չունի խոնարհում' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'Su infinitivo es escribir, terminado en -ir (tercera conjugación).',
      hy: 'Դրա անորոշ ձևն է escribir, որն ավարտվում է -ir վերջավորությամբ (3-րդ խոնարհում)։',
    },
  },
  {
    id: 3,
    question: { es: '¿Cuál de estas palabras es un gerundio?', hy: 'Այս բառերից ո՞րն է գերունդիո (gerundio)։' },
    options: [
      { es: 'Escrito', hy: 'Գրված (participio)' },
      { es: 'Comer', hy: 'Ուտել (infinitivo)' },
      { es: 'Jugando', hy: 'Խաղալիս (gerundio)' },
      { es: 'Hablado', hy: 'Խոսած (participio)' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'El gerundio termina en -ando o -iendo (jugando).',
      hy: 'Գերունդիոն ավարտվում է -ando կամ -iendo վերջավորությամբ (jugando)։',
    },
  },
  {
    id: 4,
    question: { es: '¿Cuál de estos participios es irregular?', hy: 'Այս participio-ներից ո՞րն է անկանոն։' },
    options: [
      { es: 'Hablado', hy: 'Խոսած' },
      { es: 'Comido', hy: 'Կերած' },
      { es: 'Vivido', hy: 'Ապրած' },
      { es: 'Abierto', hy: 'Բացված' },
    ],
    correctIndex: 3,
    explanation: {
      es: 'Abierto (de abrir) es irregular, igual que escrito, hecho, dicho, visto, roto.',
      hy: 'Abierto-ն (abrir բայից) անկանոն է, ինչպես escrito, hecho, dicho, visto, roto ձևերը։',
    },
  },
  {
    id: 5,
    question: { es: '¿Qué persona y número tiene «jugábamos»?', hy: 'Ի՞նչ դեմք և թիվ ունի «jugábamos» բայը։' },
    options: [
      { es: '1.ª persona del singular', hy: '1-ին դեմք եզակի' },
      { es: '1.ª persona del plural', hy: '1-ին դեմք հոգնակի' },
      { es: '2.ª persona del plural', hy: '2-րդ դեմք հոգնակի' },
      { es: '3.ª persona del plural', hy: '3-րդ դեմք հոգնակի' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'Nosotros jugábamos corresponde a la 1.ª persona del plural.',
      hy: 'Nosotros jugábamos ձևը համապատասխանում է հոգնակի 1-ին դեմքին։',
    },
  },
  {
    id: 6,
    question: { es: '¿Qué tiempo verbal es «he estudiado»?', hy: 'Ի՞նչ ժամանակ է «he estudiado»-ն։' },
    options: [
      { es: 'Pretérito perfecto simple', hy: 'Պարզ ավարտված անցյալ' },
      { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' },
      { es: 'Pretérito perfecto compuesto', hy: 'Բաղադրյալ անցյալ' },
      { es: 'Futuro simple', hy: 'Ապառնի ժամանակ' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'Se forma con haber en presente (he) + participio (estudiado).',
      hy: 'Կազմվում է haber (ներկա) + participio կառուցվածքով։',
    },
  },
  {
    id: 7,
    question: { es: '¿Qué aspecto tiene «comió»?', hy: 'Ի՞նչ կերպ ունի «comió» բայը։' },
    options: [
      { es: 'Imperfectivo', hy: 'Անավարտ կերպ' },
      { es: 'Perfectivo', hy: 'Ավարտված կերպ' },
      { es: 'Pasivo', hy: 'Կրավորական' },
      { es: 'Modal', hy: 'Մոդալ' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'El pretérito perfecto simple presenta la acción como completa (aspecto perfectivo).',
      hy: 'Պարզ ավարտված անցյալը գործողությունը ներկայացնում է որպես ավարտված (perfectivo)։',
    },
  },
  {
    id: 8,
    question: { es: '¿Qué aspecto tiene «escribía»?', hy: 'Ի՞նչ կերպ ունի «escribía» բայը։' },
    options: [
      { es: 'Perfectivo', hy: 'Ավարտված կերպ' },
      { es: 'Imperfectivo', hy: 'Անավարտ կերպ' },
      { es: 'Imperativo', hy: 'Հրամայական' },
      { es: 'Infinitivo', hy: 'Անորոշ' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'El pretérito imperfecto presenta la acción en desarrollo o habitual sin destacar su final.',
      hy: 'Անցյալ անկատարը գործողությունը ներկայացնում է ընթացքի մեջ՝ առանց ավարտն ընդգծելու։',
    },
  },
  {
    id: 9,
    question: { es: '¿Qué oración está en voz pasiva?', hy: 'Ո՞ր նախադասությունն է կրավորական սեռով։' },
    options: [
      { es: 'Pedro ha escrito la carta.', hy: 'Պեդրոն գրել է նամակը։' },
      { es: 'La puerta está cerrada.', hy: 'Դուռը փակ է։' },
      { es: 'La carta fue escrita por Pedro.', hy: 'Նամակը գրվեց Պեդրոյի կողմից։' },
      { es: 'María preparó la cena.', hy: 'Մարիան ընթրիքը պատրաստեց։' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'La voz pasiva perifrástica usa SER + PARTICIPIO (fue escrita) y el sujeto recibe la acción.',
      hy: 'Կրավորական սեռը կազմվում է SER + PARTICIPIO կառուցվածքով (fue escrita), և ենթական կրում է գործողությունը։',
    },
  },
  {
    id: 10,
    question: { es: 'En «Ha comprado un libro», ¿qué voz tiene el verbo?', hy: '«Ha comprado un libro» նախադասության մեջ ի՞նչ սեռ ունի բայը։' },
    options: [
      { es: 'Voz pasiva', hy: 'Կրավորական սեռ' },
      { es: 'Voz activa', hy: 'Ներգործական սեռ' },
      { es: 'Estado con estar', hy: 'Վիճակ estar բայով' },
      { es: 'No tiene voz', hy: 'Չունի սեռ' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'HABER + participio forma tiempos compuestos en voz activa, no en voz pasiva.',
      hy: 'HABER + participio կառուցվածքը կազմում է բաղադրյալ ժամանակներ ներգործական սեռում, ոչ թե կրավորական։',
    },
  },
  {
    id: 11,
    question: { es: '¿Cuál es la transformación correcta a pasiva de «Carlos abrirá las ventanas»?', hy: 'Ո՞րն է «Carlos abrirá las ventanas» նախադասության ճիշտ կրավորական ձևը։' },
    options: [
      { es: 'Las ventanas fueron abiertas por Carlos.', hy: 'Պատուհանները բացվեցին Կառլոսի կողմից։' },
      { es: 'Las ventanas serán abiertas por Carlos.', hy: 'Պատուհանները կբացվեն Կառլոսի կողմից։' },
      { es: 'Las ventanas son abiertas por Carlos.', hy: 'Պատուհանները բացվում են Կառլոսի կողմից։' },
      { es: 'Las ventanas serán abierto por Carlos.', hy: 'Սխալ համաձայնեցում (abierto):' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'Se conserva el futuro simple (serán) y el participio concuerda en femenino plural (abiertas).',
      hy: 'Պահպանվում է ապառնի ժամանակը (serán), և participio-ն համաձայնեցվում է իգական հոգնակիով (abiertas)։',
    },
  },
  {
    id: 12,
    question: { es: '¿Qué combinación de voz y aspecto tiene «era escrito»?', hy: 'Սեռի և կերպի ի՞նչ համադրություն ունի «era escrito»-ն։' },
    options: [
      { es: 'Activa y perfectivo', hy: 'Ներգործական և ավարտված' },
      { es: 'Pasiva y perfectivo', hy: 'Կրավորական և ավարտված' },
      { es: 'Pasiva e imperfectivo', hy: 'Կրավորական և անավարտ' },
      { es: 'Activa e imperfectivo', hy: 'Ներգործական և անավարտ' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'Ser + participio indica voz pasiva, y «era» (pretérito imperfecto) indica aspecto imperfectivo.',
      hy: 'Ser + participio-ն ցույց է տալիս կրավորական սեռ, իսկ «era»-ն (անկատար անցյալ)՝ անավարտ կերպ։',
    },
  },
  {
    id: 13,
    question: { es: '¿Qué tipo de perífrasis verbal es «tengo que estudiar»?', hy: 'Ի՞նչ տեսակի բայական կառույց է «tengo que estudiar»-ը։' },
    options: [
      { es: 'Perífrasis de gerundio durativa', hy: 'Տևական գերունդիոյի կառույց' },
      { es: 'Perífrasis de infinitivo modal de obligación', hy: 'Պարտավորության մոդալ անորոշ դերբայով կառույց' },
      { es: 'Perífrasis de infinitivo reiterativa', hy: 'Կրկնության անորոշ դերբայով կառույց' },
      { es: 'Perífrasis de participio', hy: 'Participio-ով կառույց' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'Tener que + infinitivo expresa obligación (modal de obligación).',
      hy: 'Tener que + infinitivo կառույցն արտահայտում է պարտավորություն (modal de obligación)։',
    },
  },
  {
    id: 14,
    question: { es: '¿Qué persona puede corresponder a la forma aislada «comía»?', hy: 'Ո՞ր դեմքերին կարող է համապատասխանել առանձին վերցված «comía» ձևը։' },
    options: [
      { es: 'Solo primera persona del singular', hy: 'Միայն 1-ին դեմք եզակի' },
      { es: 'Solo tercera persona del singular', hy: 'Միայն 3-րդ դեմք եզակի' },
      { es: 'Primera o tercera persona del singular', hy: '1-ին կամ 3-րդ դեմք եզակի' },
      { es: 'Segunda persona del singular', hy: '2-րդ դեմք եզակի' },
    ],
    correctIndex: 2,
    explanation: {
      es: 'Puede ser «yo comía» (1.ª pers.) o «él/ella comía» (3.ª pers.).',
      hy: 'Կարող է լինել «yo comía» (1-ին դեմք) կամ «él/ella comía» (3-րդ դեմք)։',
    },
  },
  {
    id: 15,
    question: { es: '¿Qué tipo de perífrasis es «estábamos estudiando»?', hy: 'Ի՞նչ տեսակի բայական կառույց է «estábamos estudiando»-ն։' },
    options: [
      { es: 'Perífrasis de infinitivo modal de posibilidad', hy: 'Հնարավորության անորոշ դերբայով կառույց' },
      { es: 'Perífrasis de gerundio aspectual durativa', hy: 'Տևական գերունդիոյով կառույց' },
      { es: 'Perífrasis de infinitivo incoativa', hy: 'Սկսման անորոշ դերբայով կառույց' },
      { es: 'Voz pasiva perifrástica', hy: 'Կրավորական սեռ' },
    ],
    correctIndex: 1,
    explanation: {
      es: 'Estar + gerundio forma una perífrasis verbal de gerundio con valor aspectual durativo.',
      hy: 'Estar + gerundio-ն կազմում է գերունդիոյով տևական բայական կառույց։',
    },
  },
];
