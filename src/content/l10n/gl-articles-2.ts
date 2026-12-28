// Artigos en galego, segunda parte (27.12.2026): memoria de traballo, efecto Dunning-Kruger, técnica pomodoro.
// Núcleo — docs/growth/seo/pages/learn/<key>.gl.md. Feitos e fontes coma no EN. Tratamento de «ti».

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};

export const GL_ARTICLES_2: Article[] = [
  // ───────────────────────── Memoria de traballo ─────────────────────────
  {
    key: "working-memory",
    slug: "memoria-de-traballo",
    name: "Memoria de traballo",
    blurb: "Que é a memoria de traballo, como a explica o modelo de Baddeley e canta información cabe nela.",
    title: "Memoria de traballo: que é, como funciona e se se adestra",
    description:
      "A memoria de traballo é o caderno do pensamento: poucas cousas retidas e manexadas un momento. O modelo de Baddeley, a capacidade e os límites.",
    h1: "Memoria de traballo: que é e como funciona",
    cluster: "memoria de traballo · memoria a curto prazo · modelo de Baddeley",
    lead:
      "A memoria de traballo é unha mesiña na cabeza onde retés información uns segundos ata que fas algo con ela: calcular de cabeza, seguir as indicacións do navegador, non perder o fío dunha conversa. Hai pouco espazo, pero case todo o que pensas pasa por alí.",
    takeaways: [
      "**Este sistema** retén pouca información durante uns segundos e permíteche manexala. A memoria a curto prazo só garda; esta garda e procesa.",
      "A explicación máis coñecida é o **modelo de Baddeley e Hitch**: un «executivo central» controla a atención, dous almacéns separados gardan sons e palabras, e imaxes e lugares, e un retén episódico úneo todo.",
      "A capacidade é pequena: a cifra clásica é **7 ± 2** elementos; os estudos máis recentes falan dunhas **4** unidades con sentido.",
      "Practicar tarefas coma estas mellora esas tarefas. Probas de que aumente a intelixencia ou o rendemento escolar case non as hai.",
      "Queres poñela a proba? O modo «cifras ao revés» do [test de memoria](/tests-cognitivos/test-de-memoria) é a tarefa clásica para facelo.",
    ],
    sections: [
      {
        id: "que-e",
        h2: "Que é a memoria de traballo? Explicado de maneira sinxela",
        blocks: [
          {
            t: "p",
            text: "É a parte da memoria que usas para pensar. Les esta frase ata o final e aínda sabes como empezaba: é a memoria traballando. Oes un número de teléfono e retelo na cabeza ata que o marcas: tamén é ela.",
          },
          {
            t: "p",
            text: "O concepto co sentido actual introducírono en 1974 os psicólogos británicos **Alan Baddeley e Graham Hitch**. A súa idea: o cerebro non só garda cousas temporalmente, senón que mantén a información «acesa» para que poidamos razoar, entender e aprender. Por iso se compara a miúdo cun **caderno** ou cunha **mesa de traballo**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Non é a memoria RAM",
            text: "Cando buscas este termo, sempre sae a memoria RAM do ordenador. A comparación só serve como metáfora: a memoria humana non é un sitio cuns xigabytes fixos e non se pode «comprar máis».",
          },
          { t: "h3", text: "Exemplos da vida diaria" },
          {
            t: "ul",
            items: [
              "**Cálculo mental:** para multiplicar 17 por catro, retés o 40 e súmaslle 28.",
              "**Unha receita:** lembrar «dous ovos, batelos, despois a fariña» mentres tes as mans ocupadas.",
              "**Un camiño:** «a segunda rúa á esquerda, na farmacia á dereita», e non esquecelo antes de chegar á farmacia.",
              "**Unha conversa:** lembrar a pregunta da outra persoa ata que remata a frase.",
              "**A lectura:** seguir unha frase longa e complicada e unir o final co principio.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "O que teñen en común todos estes exemplos é que a información cómpre durante **segundos ou minutos** e despois pódese soltar. O que necesitarás dentro dunha semana ten que pasar á memoria a longo prazo.",
          },
        ],
      },
      {
        id: "modelo-baddeley",
        h2: "Como está feita: o modelo de Baddeley",
        blocks: [
          {
            t: "p",
            text: "O modelo de 1974 dividía o sistema nunha parte de control e dous almacéns. En 2000, Baddeley engadiu un cuarto compoñente: o retén episódico. Aínda hoxe é o modelo máis coñecido dos manuais de psicoloxía, e de aí vén a explicación habitual de por que a capacidade é tan limitada.",
          },
          {
            t: "table",
            caption: "Os catro compoñentes do modelo de Baddeley",
            head: ["Compoñente", "Que fai", "Exemplo"],
            rows: [
              ["Executivo central", "Controla a atención, cambia de tarefa, decide que entra nos almacéns. El mesmo case non garda nada.", "Decidir non escoitar a radio mentres calculas o cambio"],
              ["Bucle fonolóxico", "Garda sons e palabras uns segundos e refréscaos coa repetición mental (a voz interior).", "Repetirte un número de teléfono en voz baixa"],
              ["Axenda visoespacial", "Garda imaxes, formas e lugares: a memoria visual e espacial.", "Imaxinar onde aparcaches o coche ou xirar unha forma na cabeza"],
              ["Retén episódico (desde 2000)", "Une sons, imaxes e significado nun só episodio e fai de ponte cara á memoria a longo prazo.", "Lembrar unha escena breve: quen, onde e que se dixo"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Esquema do modelo de Baddeley: arriba o executivo central, debaixo o bucle fonolóxico, o retén episódico e a axenda visoespacial, e abaixo de todo a memoria a longo prazo",
            caption: "O modelo multicompoñente de Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с галисийскими подписями: «Executivo central» сверху; «Bucle fonolóxico», «Retén episódico», «Axenda visoespacial» в ряд; полоса «Memoria a longo prazo» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Por que esta división? Porque as partes se interfiren de maneira distinta. Quen repite unha palabra en voz alta lembra moito peor unha lista de palabras, pero case igual de ben un patrón. Seguir cos ollos un punto que se move, en cambio, prexudica máis a memoria espacial ca a de palabras. Conclusión: o material **verbal** e o **visoespacial** teñen almacéns propios, cun «xestor» común por riba.",
          },
        ],
      },
      {
        id: "curto-prazo",
        h2: "Memoria a curto prazo e memoria de traballo: a diferenza",
        blocks: [
          {
            t: "p",
            text: "Estes tipos de memoria confúndense a miúdo. Superpóñense, pero non son o mesmo. A memoria a curto prazo serve para **reter**, a de traballo para **reter e procesar**, e a de longo prazo para **conservar**.",
          },
          {
            t: "table",
            head: ["", "Memoria a curto prazo", "Memoria de traballo", "Memoria a longo prazo"],
            rows: [
              ["Que fai", "Retén un momento", "Retén e procesa", "Conserva para máis adiante"],
              ["Canto tempo", "Segundos", "Segundos, mentres mantés a información", "De minutos a toda a vida"],
              ["Canto cabe", "Poucos elementos", "Poucos elementos (unhas 4 unidades)", "Non se lle atopou ningún límite práctico"],
              ["Tarefa típica", "Repetir 7 cifras tal como se dixeron", "Repetir 7 cifras ao revés", "Lembrar que almorzaches onte"],
            ],
            note: "Moitos investigadores consideran que a memoria a curto prazo non é un sistema á parte, senón a «parte de almacén» do mesmo sistema.",
          },
          {
            t: "cta",
            href: "/tests-cognitivos/test-de-memoria",
            title: "En orde ou ao revés: proba os dous modos",
            text: "O test de memoria ten cifras, cifras ao revés (xustamente o «caderno») e grade (espacial). Dous minutos, sen rexistro.",
            button: "Ir ao test de memoria",
          },
        ],
      },
      {
        id: "capacidade",
        h2: "A capacidade: canto cabe na mesa",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementos: estimación clásica de George Miller (1956)" },
              { value: "≈ 4", label: "unidades: estimación de Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "En 1956, George Miller decatouse de que a xente retén uns **sete** elementos, máis ou menos dous: cifras, letras ou palabras. O «número máxico sete» converteuse nunha das ideas máis citadas da psicoloxía.",
          },
          {
            t: "p",
            text: "Despois resultou que sete é xeneroso. Se os elementos non se poden repetir mentalmente nin agrupar nun todo máis grande, o límite está máis preto de **tres a cinco unidades**; Nelson Cowan resumiuno así: unhas catro. Unha unidade é calquera cousa coñecida: T-V-G-U-S-C son seis letras, pero só dúas unidades se as les como TVG e USC.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Por que axuda agrupar",
            text: "Non é casualidade que os números de teléfono e de tarxeta se impriman en grupos. Dividir unha secuencia longa en anacos coñecidos é o xeito máis sinxelo de que caiba máis na mesma mesiña.",
          },
          {
            t: "p",
            text: "Canto dura a información? Sen repetila, **uns segundos**: en canto a atención cambia, o contido pérdese ou desprázao o novo. Mentres o vas repetindo, mantense.",
          },
        ],
      },
      {
        id: "adestrar",
        h2: "Pódese adestrar a memoria de traballo? E como?",
        blocks: [
          {
            t: "p",
            text: "Aquí os artigos populares e os estudos collen camiños distintos. Quen practica tarefas coma estas mellora con seguridade **nesa tarefa**. Se o beneficio pasa a outras cousas é unha pregunta aberta.",
          },
          {
            t: "compare",
            good: {
              title: "Que confirman os datos",
              items: [
                "A práctica mellora o resultado na tarefa adestrada e en tarefas moi parecidas (transferencia próxima).",
                "As técnicas axudan no instante: agrupar, repetir mentalmente, apuntar.",
                "Reducir a carga axuda: menos tarefas que se disputan a atención, máis sitio para o importante.",
              ],
            },
            bad: {
              title: "Que non se confirma",
              items: [
                "Que este adestramento aumente a intelixencia.",
                "Que mellore claramente a lectura, as matemáticas ou as notas (transferencia afastada).",
                "Que o efecto dure moito despois de deixar de practicar.",
              ],
            },
          },
          {
            t: "p",
            text: "Dúas metaanálises de Monica Melby-Lervåg e os seus colegas resumiron decenas de estudos. Atoparon progresos a curto prazo en tarefas parecidas, pero ningún beneficio convincente na intelixencia nin noutras habilidades de «transferencia afastada». Encaixa co debate máis amplo sobre [como mellorar a memoria e se axudan os xogos mentais](/artigos/como-mellorar-a-memoria).",
          },
          { t: "h3", text: "Como convivir cunha «mesa» pequena" },
          {
            t: "steps",
            items: [
              { title: "Apunta", text: "As listas, as notas e os esbozos sacan a información da cabeza e liberan espazo para pensar." },
              { title: "Agrupa", text: "Xunta números, pasos e ideas nunhas cantas unidades con sentido, non en moitos anaquiños." },
              { title: "Unha cousa cada vez", text: "Despois de cada cambio, o executivo central ten que «volver cargar» a tarefa. Axudan os bloques de traballo concentrado, por exemplo a [técnica pomodoro](/artigos/tecnica-pomodoro)." },
              { title: "Repite mentalmente", text: "Repetir dentro da cabeza mantén «fresco» o bucle fonolóxico os segundos que cómpre." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Coa idade cambia pouco a pouco, e o cansazo e o estrés debilítana temporalmente. Se as dificultades de memoria interfiren na vida diaria, fálao cun médico: os xogos e os tests non o substitúen.",
          },
        ],
      },
      {
        id: "exercicios",
        h2: "Exercicios: pon a proba o límite da túa «mesa»",
        blocks: [
          {
            t: "p",
            text: "Os exercicios non reconstrúen o cerebro, pero fanche notar o pequena que é a mesa e adestran a atención. Cada un dura uns minutos.",
          },
          {
            t: "ul",
            items: [
              "**Cifras ao revés:** mira unha secuencia de cifras e escríbea en orde inversa. No [test de memoria](/tests-cognitivos/test-de-memoria), escolle o modo «ao revés».",
              "**Lugares na grade:** lembra que celas se iluminaron e en que orde. É o que fai o modo grade do mesmo test, e o xogo «Matriz de memoria» da aplicación Brainura baséase na mesma idea.",
              "**Obxecto invisible:** no xogo «A mosca» segues un movemento mentalmente aínda que non o vexas.",
              "**Manter unha regra contra a interferencia:** no [test de Stroop](/tests-cognitivos/test-de-stroop) tes que nomear a cor mentres a palabra se empeña en ser lida.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Que é a memoria de traballo, en palabras sinxelas?",
        a: "Un caderno na cabeza: unhas cantas cousas que agora mesmo retés para usalas, como o número que estás a sumar ou o camiño que segues.",
      },
      {
        q: "É o mesmo ca a memoria a curto prazo?",
        a: "Non de todo. A memoria a curto prazo garda a información un momento; esta gárdaa e permíteche traballar con ela. Moitos investigadores consideran a primeira unha parte da segunda.",
      },
      {
        q: "Cal é a capacidade normal?",
        a: "Na maioría dos adultos caben unhas catro unidades con sentido se non se poden repetir mentalmente nin agrupar. O antigo «sete, máis ou menos dous» é demasiado. Ao revés, a maioría dos adultos repiten 4–6 cifras.",
      },
      {
        q: "Que relación ten coa intelixencia?",
        a: "Están relacionadas: as persoas con máis capacidade tamén puntúan máis alto de media nos tests de intelixencia. Pero segundo as metaanálises, practicar tarefas coma estas non aumenta a intelixencia.",
      },
      {
        q: "Pódese adestrar?",
        a: "En tarefas concretas, si: o resultado mellora coa práctica. Que aumente a intelixencia ou o rendemento escolar, as metaanálises case non o atopan. No día a día, axuda máis apuntar, agrupar e facer unha cousa cada vez.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/tests-cognitivos/test-de-memoria", title: "Test de memoria", body: "Cifras, cifras ao revés e grade: descobre a túa amplitude de memoria." },
      { href: "/artigos/como-mellorar-a-memoria", title: "Como mellorar a memoria", body: "Que mostran de verdade os estudos sobre adestramento cerebral." },
      { href: "/artigos/tecnica-pomodoro", title: "Técnica pomodoro", body: "Temporizador e bloques de traballo concentrado: menos cambios de tarefa." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Efecto Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efecto-dunning-kruger",
    name: "Efecto Dunning-Kruger",
    blurb: "Por que quen empeza a miúdo se sente demasiado seguro e por que algúns investigadores ven neste efecto un truco estatístico.",
    title: "Efecto Dunning-Kruger: que é, gráfico e críticas",
    description:
      "O efecto Dunning-Kruger explicado en galego: o estudo de 1999, o gráfico real fronte ao «cume da estupidez», as críticas e un minitest para probalo.",
    h1: "Efecto Dunning-Kruger: que é e se existe de verdade",
    cluster: "efecto Dunning-Kruger · dunning kruger · autoavaliación",
    lead:
      "O efecto Dunning-Kruger describe a observación de que as persoas con peores resultados nunha tarefa a miúdo sobrevaloran ese resultado, mentres que as mellores se infravaloran lixeiramente. David Dunning e Justin Kruger describírono nun estudo de 1999; é á vez moi famoso e moi discutido.",
    takeaways: [
      "Dito de maneira sinxela: **canto menos sabes dunha cousa, máis che custa ver o pouco que sabes**, porque avalías o traballo coa mesma habilidade coa que o fas.",
      "No estudo de 1999, o cuarto máis frouxo estaba de media arredor do **percentil 12**, pero situouse arredor do **62**.",
      "A famosa curva co «**cume da estupidez**» e o «val da desesperación» **non procede daquel estudo**. O gráfico real é máis sinxelo.",
      "Algúns investigadores consideran o fenómeno **sobre todo un artefacto estatístico**; outros atopan un efecto real pero máis pequeno. Nunha cousa coinciden: adóitase esaxerar.",
      "Fai o [minitest de abaixo](#autoavaliacion): primeiro estima o resultado e despois compara.",
    ],
    sections: [
      {
        id: "que-e",
        h2: "Que é o efecto Dunning-Kruger? Explicado doadamente",
        blocks: [
          {
            t: "p",
            text: "Dito facilmente, é un **nesgo de autoavaliación**, unha forma concreta de sobrevalorarse. Quen non ten habilidade dabondo adoita valorar o seu resultado por riba da media. Os autores describírono como unha «dobre carga»: o coñecemento que cómpre para facer ben unha tarefa é o mesmo que cómpre para decatarse de que a fas mal.",
          },
          {
            t: "p",
            text: "Non vai da intelixencia en xeral nin de «parvos que se cren listos». Todos somos principiantes en moitos campos. O fenómeno describe como calquera persoa se pode equivocar sobre si mesma alí onde ten pouca experiencia. Máis abaixo, tamén que se pode facer.",
          },
          {
            t: "quote",
            text: "A ignorancia enxendra confianza máis a miúdo ca o coñecemento.",
            cite: "Charles Darwin, «The Descent of Man» (1871): esta frase abre o artigo de Kruger e Dunning",
          },
          { t: "h3", text: "Exemplos da vida" },
          {
            t: "ul",
            items: [
              "**Quen acaba de sacar o carné** séntese seguro ao cabo dunhas semanas: aínda non se atopou en situacións que lle mostren o contrario.",
              "**Quen acaba de aprender a xogar ao xadrez** gáñalles ás amizades e espera gañar no club, onde descobre que aínda hai moito que non ve.",
              "**O primeiro mes nun traballo novo**, o propio informe parece magnífico; unha persoa con experiencia ve ocos que a nova aínda non é quen de ver.",
              "**A outra cara:** a quen é experto a tarefa parécelle doada para todo o mundo, así que se sitúa só un pouco por riba da media.",
            ],
          },
        ],
      },
      {
        id: "estudo",
        h2: "De onde vén: o estudo de 1999",
        blocks: [
          {
            t: "p",
            text: "En 1999, Justin Kruger e David Dunning, da Universidade Cornell, publicaron o artigo «Unskilled and Unaware of It» («Inhábiles e sen sabelo»). En catro estudos, os estudantes fixeron probas de **humor, lóxica e gramática inglesa** e despois valoraron o seu resultado en comparación cos demais.",
          },
          {
            t: "p",
            text: "Segundo Dunning, a idea xurdiu dunha noticia de 1995: un atracador de bancos untou a cara con zume de limón convencido de que as cámaras non o verían. A historia é pintoresca, pero o estudo vai de estudantes normais e probas normais.",
          },
          {
            t: "bars",
            title: "O cuarto máis frouxo no estudo de Kruger e Dunning (1999)",
            unit: "percentil",
            items: [
              { label: "O seu resultado real", value: 12 },
              { label: "Onde se situaron", value: 62, highlight: true },
            ],
            note: "Medias do estudo, tal como figuran no resumo do artigo. Os mellores, en cambio, valoraron a súa posición un pouco por baixo.",
          },
          {
            t: "p",
            text: "Nun dos experimentos, unha breve formación en lóxica mellorou tanto o resultado como a precisión da autoavaliación dos participantes máis frouxos. É o argumento principal dos autores para dicir que a sobrevaloración vén da falta de habilidade e non das ganas de parecer mellor.",
          },
        ],
      },
      {
        id: "grafico",
        h2: "O gráfico do efecto Dunning-Kruger: o real e o «cume da estupidez»",
        blocks: [
          {
            t: "p",
            text: "Se buscas o gráfico, atoparás unha curva rechamante: a confianza rube ata o «cume da estupidez», cae no «val da desesperación» e vai subindo pouco a pouco cara á competencia. Unha ilustración bonita da aprendizaxe, pero **o estudo atopou outra cousa**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "O estudo mostrou que a confianza primeiro se dispara e despois se afunde.",
                fact: "Cada persoa mediuse unha vez. O gráfico ten dúas liñas sobre catro grupos de habilidade: o resultado real sobe con forza, a autoavaliación é case plana. As liñas crúzanse; non hai cume nin val.",
              },
              {
                myth: "Quen empeza crese mellor ca os expertos.",
                fact: "Os máis frouxos situáronse por riba da media, pero aínda así por baixo dos máis fortes.",
              },
              {
                myth: "O fenómeno demostra que a xente segura de si mesma é incompetente.",
                fact: "Describe unha tendencia en grupos, non unha regra sobre individuos. Moita xente segura é realmente competente, e moitos principiantes son modestos.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dúas liñas sobre catro cuartís: o percentil real sobe con forza duns 12 a 86, a autoavaliación é case plana duns 60 a 75",
            caption: "A forma do gráfico orixinal: resultado real e autoavaliación por cuartos de habilidade.",
            brief: "Тот же график, что в EN, с галисийскими подписями: ось X — «Cuarto máis frouxo», «2.º», «3.º», «Cuarto máis forte»; линии «Resultado real» и «Autoavaliación». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "existe",
        h2: "Existe de verdade o fenómeno?",
        blocks: [
          {
            t: "p",
            text: "É a pregunta máis importante, e a resposta honesta é: **en parte, e é máis pequeno do que se adoita dicir**.",
          },
          { t: "h3", text: "O argumento «sobre todo estatística»" },
          {
            t: "p",
            text: "En 2016 e 2017, Edward Nuhfer e os seus colegas usaron **números aleatorios** en lugar de autoavaliacións reais. Presentado como en 1999, o ruído por si só daba un cadro moi parecido: os grupos frouxos «sobrevalóranse», os fortes «infravalóranse». Abonda con dous fenómenos correntes: a regresión á media (os resultados extremos son en parte azar) e o costume de case todo o mundo de situarse un pouco por riba da media.",
          },
          {
            t: "p",
            text: "En 2020, Gilles Gignac e Marcin Zajenkowski puxeron a proba a hipótese cun método que evita esta trampa, con datos de tests de intelixencia. A súa conclusión: o efecto é **en boa parte** un artefacto, e a parte real, no mellor dos casos, é pequena.",
          },
          { t: "h3", text: "O argumento «hai algo real»" },
          {
            t: "p",
            text: "En 2021, Rachel Jansen, Anna Rafferty e Tom Griffiths recolleron datos novos de probas de gramática e lóxica e construíron un modelo que ten en conta o ruído e o costume de «son mellor ca a media». Esas dúas causas non abondan: os máis frouxos **tamén teñen menos en conta os sinais** sobre o seu rendemento. Así que non é só ruído, pero tampouco o fenómeno xigante dos textos de divulgación.",
          },
          {
            t: "compare",
            good: {
              title: "Que se confirma",
              items: [
                "En xeral, a xente valora o propio resultado con pouca precisión.",
                "A autoavaliación dos máis frouxos é, de media, demasiado alta.",
                "Os comentarios doutras persoas e a aprendizaxe fan máis precisa a autoavaliación.",
              ],
            },
            bad: {
              title: "Que non",
              items: [
                "A curva espectacular co «cume da estupidez».",
                "Que os menos competentes sexan os máis seguros.",
                "Pórlles etiquetas a persoas concretas.",
              ],
            },
          },
        ],
      },
      {
        id: "autoavaliacion",
        h2: "Valora as túas capacidades: minitest",
        blocks: [
          {
            t: "p",
            text: "Un fenómeno de grupo non se pode reproducir nunha soa persoa, pero a idea pódese notar: a sensación de «fíxeno ben» non sempre coincide co resultado. Fai a estimación antes da primeira pregunta.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "traballo",
        h2: "A autoavaliación no traballo: como evitar a trampa",
        blocks: [
          {
            t: "p",
            text: "Como non confundir seguridade con competencia? Nas entrevistas e no traballo gústanos buscar este fenómeno nos demais, pero é máis útil buscalo en nós. O que alguén di de si mesmo nunha entrevista é mellor contrastalo con tarefas prácticas ca coa seguridade que transmite: a confianza e a competencia están menos relacionadas do que parece.",
          },
          {
            t: "steps",
            items: [
              { title: "Contrasta con algo externo", text: "Cifras, prazos, unha segunda opinión. A sensación de seguridade é información, non unha proba." },
              { title: "Pide comentarios concretos", text: "«Que cambiarías?» dá máis ca «Está ben, non?»." },
              { title: "Primeiro a base, despois a valoración", text: "En 1999, mesmo unha breve formación en lóxica fixo máis precisa a autoavaliación dos participantes." },
              { title: "Lembra tamén a trampa contraria", text: "As persoas competentes a miúdo infravalóranse. Sentir que non mereces o éxito a pesar de ter bos resultados é a síndrome do impostor: outro fenómeno." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Este é só un dos puntos cegos do pensamento. Outro pódelo probar no [test de Stroop](/tests-cognitivos/test-de-stroop): saber o truco non impide que a palabra te free.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Que significa o efecto Dunning-Kruger, dito facilmente?",
        a: "Quen aínda sabe pouco dunha cousa a miúdo sobrevalórase, en parte porque os erros só os detectas coa mesma habilidade que cómpre para evitalos.",
      },
      {
        q: "Que exemplo hai da vida diaria?",
        a: "Quen acaba de sacar o carné e se cre experto ao volante en poucas semanas; quen empeza co xadrez e está convencido de que gañará no club; quen chega novo a un traballo, orgulloso dun informe cheo de ocos que aínda non ve. É unha tendencia en grupos, non un diagnóstico nin unha escusa para pór etiquetas.",
      },
      {
        q: "Existe de verdade?",
        a: "En parte. As simulacións mostran que boa parte do cadro clásico vén do ruído estatístico e do costume de situarse por riba da media. Algúns estudos, con todo, atopan un efecto real máis pequeno no grupo máis frouxo.",
      },
      {
        q: "Existe o «cume da estupidez»?",
        a: "Non. É unha ilustración popular, non un resultado do estudo de 1999: cada persoa mediuse unha vez e o gráfico non ten nin cume nin val.",
      },
      {
        q: "A síndrome de Dunning-Kruger é unha enfermidade?",
        a: "Non. A palabra «síndrome» sae en textos de divulgación, pero non é ningún diagnóstico nin trastorno: é unha tendencia de autoavaliación observada en grupos.",
      },
      {
        q: "Que se pode facer?",
        a: "Contrasta a sensación de «fíxeno ben» con resultados obxectivos, pide comentarios concretos e domina primeiro a base antes de valorar o teu traballo.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/tests-cognitivos/test-de-stroop", title: "Test de Stroop", body: "Como a lectura automática lle gaña á intención." },
      { href: "/artigos/como-mellorar-a-memoria", title: "Como mellorar a memoria", body: "Outra crenza popular, contrastada con datos." },
      { href: "/artigos/memoria-de-traballo", title: "Memoria de traballo", body: "O pequeno caderno polo que pasa cada pensamento." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Técnica pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "tecnica-pomodoro",
    name: "Técnica pomodoro",
    blurb: "Temporizador pomodoro gratuíto en liña e como funciona a técnica: pasos, estudo, investigación sobre as pausas.",
    title: "Técnica pomodoro: temporizador pomodoro en liña",
    description:
      "Temporizador pomodoro gratuíto e sen rexistro: 25 minutos de traballo, 5 de pausa e unha pausa longa cada 4 roldas. Como funciona a técnica pomodoro.",
    h1: "Técnica pomodoro e temporizador en liña",
    cluster: "técnica pomodoro · temporizador pomodoro · xestión do tempo",
    lead:
      "Preme «Comezar» e dedícalle 25 minutos a unha soa cousa. Cando soe o temporizador, 5 minutos de pausa. Despois de catro roldas, a pausa é máis longa. Esa é toda a técnica pomodoro; o temporizador de abaixo conta por ti, de balde e sen rexistro.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Este método** divide o traballo en **bloques de 25 minutos** («tomates») con **pausas de cinco minutos**, e despois de cada catro bloques chega unha **pausa de 15–30 minutos**.",
      "Inventouno **Francesco Cirillo** a finais dos anos oitenta: de estudante, medía o tempo de estudo cun temporizador de cociña en forma de tomate.",
      "Funciona sobre todo así: é máis fácil empezar, a atención queda máis protexida das distraccións e a pausa chega antes ca o cansazo.",
      "Hai poucos estudos directos sobre a propia técnica, pero a investigación sobre as pausas apoia a idea: as pausas breves e planificadas axudan a manter a atención e a cansar menos.",
      "Os 25 minutos son un punto de partida, non unha norma. A duración cámbiala na configuración do temporizador.",
    ],
    sections: [
      {
        id: "que-e",
        h2: "Que é a técnica pomodoro",
        blocks: [
          {
            t: "p",
            text: "É un **método de xestión do tempo** baseado en bloques curtos de traballo concentrado cun temporizador. En lugar dun vago «todo o día para o informe», fas unha soa promesa: 25 minutos e só esta tarefa.",
          },
          {
            t: "steps",
            items: [
              { title: "Escolle unha tarefa", text: "Decide para que é este tomate. Unha soa cousa, pequena dabondo para poder empezar de seguida." },
              { title: "Traballa 25 minutos", text: "Pon en marcha o temporizador e non deixes que nada te interrompa ata que soe. Se se che ocorre outra cousa, apúntaa e volve á tarefa." },
              { title: "5 minutos de pausa", text: "Érguete, estírate, mira pola xanela, bebe auga. Mellor se é lonxe da pantalla." },
              { title: "Cada catro tomates, pausa longa", text: "15–30 minutos. Despois, unha rolda nova." },
            ],
          },
          { t: "h3", text: "Que significa «pomodoro»?" },
          {
            t: "p",
            text: "En italiano, pomodoro significa **tomate**. Francesco Cirillo inventou o método a finais dos anos oitenta mentres estudaba en Italia. Para obrigarse a estudar, xiraba un temporizador de cociña en forma de tomate e prometíase non deixalo ata que soase. O nome quedou pegado ao método e a cada bloque de 25 minutos, e por iso todo o mundo lle chama «pomodoro», en italiano.",
          },
        ],
      },
      {
        id: "temporizador",
        h2: "Como usar o temporizador pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Comezar / Pausa** pon en marcha ou detén o bloque actual. O tempo tamén se ve na pestana do navegador, así que podes ir á xanela de traballo.",
              "**Omitir** pasa ao bloque seguinte; **Reiniciar** volve empezar o bloque actual.",
              "En **Configuración** cambias a duración do traballo, da pausa curta e da longa, e cantos tomates hai antes da pausa longa (por exemplo 50/10).",
              "Ao rematar un bloque soa un sinal discreto. Os puntos debaixo do reloxo mostran onde estás dentro da rolda, e o contador, os tomates de hoxe.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Podes deixar a pestana en segundo plano: o temporizador conta a partir da hora de remate, non a saltos, así que non se atrasa aínda que a pestana estea agochada.",
          },
        ],
      },
      {
        id: "por-que-funciona",
        h2: "É bo este método? Por que funciona",
        blocks: [
          {
            t: "p",
            text: "Os estudos sobre a propia técnica son sorprendentemente poucos. Pero cada unha das súas partes resolve un problema de atención coñecido: por iso se escolle a miúdo como remedio sinxelo contra a procrastinación.",
          },
          {
            t: "table",
            head: ["Problema", "Que fai o método"],
            rows: [
              ["Custa empezar unha tarefa grande", "25 minutos son unha promesa pequena e concreta; é máis fácil empezar ca «rematar o informe»."],
              ["Distraccións continuas", "O que te distrae apúntalo para máis tarde, non o fas de seguida: a atención queda nunha soa tarefa."],
              ["A atención baixa co tempo", "A pausa chega segundo o plan, antes do cansazo, non despois."],
              ["Cambiar de tarefa", "Unha tarefa por tomate: menos cambios custosos. Cada cambio obriga a [memoria de traballo](/artigos/memoria-de-traballo) a volver cargar a tarefa."],
              ["O tempo pasa sen decatarse", "O número de tomates mostra canto dura de verdade unha cousa, e planificar faise máis fácil."],
            ],
          },
          { t: "h3", text: "Que di a investigación sobre as pausas" },
          {
            t: "p",
            text: "Nun estudo de 2011, Atsunori Ariga e Alejandro Lleras déronlle a un grupo unha tarefa aburrida de 50 minutos que pedía atención continua. Normalmente, nese tempo o rendemento baixa. En quen cambiou brevemente dúas veces a outra tarefa durante a sesión, **o rendemento non baixou**. A explicación dos autores: as pausas breves deixan que o cerebro «reinicie» o obxectivo, e a atención non se esgota.",
          },
          {
            t: "p",
            text: "Nun estudo de 2023, Felicitas Biwer e os seus colegas compararon as **pausas fixas**, como as deste método, coas pausas que os estudantes facían cando querían. Con pausas fixas, os estudantes dixeron sentir **menos cansazo, máis concentración e máis motivación**, cunha cantidade de traballo parecida.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Así pois, os datos apoian a idea xeral (pausas breves e regulares), non as cifras exactas. No minuto 25 non pasa nada máxico.",
          },
        ],
      },
      {
        id: "estudar",
        h2: "A técnica pomodoro para estudar por bloques",
        blocks: [
          {
            t: "p",
            text: "Os estudantes foron os primeiros en probala, e encaixa co estudo: hai que estar sentado moito tempo, todo distrae e o máis difícil é empezar. Non che prometemos «estudar o dobre de rápido»: a técnica non acelera a comprensión, pero axúdache a empezar máis a miúdo e a distraerte menos.",
          },
          {
            t: "ul",
            items: [
              "**Planifica en tomates:** «dous tomates para o tema tres, un para os exercicios» cúmprese máis facilmente ca «repasar bioloxía».",
              "**Como mínimo un tomate para porte a proba.** Responder preguntas de memoria axuda máis a lembrar ca reler.",
              "**Na pausa, descansa de verdade.** Mirar o móbil tamén é traballo para o cerebro; un paseo curto ou un vaso de auga «recargan» máis.",
              "**Reparte os tomates dunha materia en varios días**, non os metas todos nunha noite.",
              "**Durante eses 25 minutos, o móbil noutro cuarto.** A regra máis sinxela que funciona contra as distraccións.",
            ],
          },
          {
            t: "p",
            text: "Cantos tomates ao día? Non hai unha cifra fixa: moitas persoas con traballo intelectual fan 6–10 ao día, pero empeza con uns cantos e mira cantos aguantas sen que baixe a calidade.",
          },
        ],
      },
      {
        id: "traballo",
        h2: "O pomodoro no traballo",
        blocks: [
          {
            t: "p",
            text: "No traballo, o gran inimigo son as interrupcións de fóra: mensaxes, chamadas, «só unha pregunta rápida». Un tomate en marcha é un motivo lexítimo para responder un pouco máis tarde.",
          },
          {
            t: "compare",
            good: {
              title: "Vai ben",
              items: [
                "Para textos, código, análises, propostas: traballo profundo cunha soa tarefa.",
                "Para as cousas que non paras de adiar.",
                "Para pequenas tarefas agrupadas: un tomate para todos os correos.",
              ],
            },
            bad: {
              title: "Non vai ben",
              items: [
                "Para traballos feitos de interrupcións (atención ao público, gardas).",
                "Para traballo profundo dunha hora ou máis: quizais encaixen mellor bloques máis longos.",
                "Para reunións e traballo en equipo.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro ou bloques de tempo no calendario? Non se contradín. O bloque decide **que** fas nunha parte do día; o tomate, **como** traballas dentro do bloque. Son dúas ferramentas de xestión do tempo que se complementan.",
          },
        ],
      },
      {
        id: "erros",
        h2: "Erros habituais e como adaptar a técnica",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Teñen que ser exactamente 25 minutos.", fact: "O 25/5 é o estándar de Cirillo. A moita xente vaille mellor o 50/10 ou o 15/3. O importante son bloques regulares e pausas de verdade." },
              { myth: "Saltar a pausa aforra tempo.", fact: "A pausa forma parte do método. Sen ela, a atención pérdese xa na segunda hora." },
              { myth: "Un tomate interrompido tamén conta.", fact: "No método orixinal, un tomate interrompido non conta: volves empezar. O contador mostra o teu tempo real de concentración." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Ás veces pregúntase se este sistema axuda no TDAH. A moita xente vanlle ben os bloques con temporizador, pero é mellor falar das preguntas sobre o TDAH cun médico ou cun especialista.",
          },
          {
            t: "cta",
            href: "/tests-cognitivos/taboa-de-schulte",
            title: "Quece a atención",
            text: "Un minuto coa táboa de Schulte é un bo xeito de entrar en modo traballo antes do primeiro tomate.",
            button: "Ir á táboa de Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Por que exactamente 25 minutos?",
        a: "Así o decidiu Francesco Cirillo: longo dabondo para avanzar, curto dabondo para empezar facilmente. Ningún estudo demostrou que 25 minutos sexan o ideal: axusta a duración.",
      },
      {
        q: "Cantos tomates ao día?",
        a: "Non hai unha cifra fixa. Moitas persoas con traballo intelectual chegan a 6–10 tomates ao día; empeza con uns cantos e mira cantos aguantas sen que baixe a calidade.",
      },
      {
        q: "Que fago na pausa de 5 minutos?",
        a: "O que recupera a atención: erguerte, estirarte, camiñar, beber auga, mirar lonxe. Empezar unha tarefa nova ou mergullarte nas mensaxes non é a mellor idea.",
      },
      {
        q: "E se alguén me interrompe a medio tomate?",
        a: "Se pode agardar, apúntao e volve á tarefa. Se non, detén o tomate, resolve o asunto e empeza un novo.",
      },
      {
        q: "Cal é o mellor temporizador pomodoro?",
        a: "O que non molesta: un clic para empezar, un sinal discreto e duracións que se poidan cambiar. O desta páxina fai exactamente iso, de balde e sen conta.",
      },
      {
        q: "O temporizador funciona sen internet?",
        a: "Si. Mentres a páxina estea aberta, funciona na pestana do navegador sen conta. A configuración e o contador de hoxe quedan só no teu navegador.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/tests-cognitivos/taboa-de-schulte", title: "Táboa de Schulte", body: "Atopa os números en orde coa vista fixa no centro." },
      { href: "/xogos-mentais/test-de-bourdon", title: "Test de Bourdon", body: "Atopa e conta obxectivos: un clásico da atención sostida." },
      { href: "/artigos/memoria-de-traballo", title: "Memoria de traballo", body: "Por que cambiar de tarefa esgota a atención." },
    ],
    published: "2026-12-27",
  },
];
