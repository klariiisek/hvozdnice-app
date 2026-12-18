/*
  DATA APLIKACE – tady se mění všechno, co děti uvidí.
  ----------------------------------------------------
  • poloha: [zeměpisná šířka, zeměpisná délka]. Polohy jsou podle
    zadaných souřadnic (17. 12. 2026). Doladit je můžeš v režimu úprav:
    na konec adresy připiš ?upravy a přetáhni kolečko.
  • tabule: číslo tabule naučné stezky v terénu (děti se podle něj orientují).
  • fotky: soubory dej do složky "fotky". Když fotka chybí, aplikace ukáže
    šedé okénko s popiskem, takže je hned vidět, co ještě doplnit.
  • kviz: otázka, tři odpovědi a "spravne" = pořadí správné odpovědi
    (0 = první, 1 = druhá, 2 = třetí).
  • kategorie: určuje barvu kolečka (barvy jsou v KATEGORIE níže).
  • Text piš normálně, bez HTML značek.
*/

const STEZKA = {
  nazev: "Naučná stezka Hvozdnice",
  podnadpis: "Přírodní rezervace Hvozdnice · Slavkov u Opavy",
  uvitani:
    "Ahoj! Projdeš se údolím potoka Hvozdnice. Na mapě jsou kolečka s čísly. " +
    "Když na kolečko klikneš, dozvíš se něco o tom místě, uvidíš, jak vypadalo dřív, " +
    "dostaneš úkol a kvízovou otázku. Jdi popořadě od čísla 1.",
};

const KATEGORIE = {
  "Úvod":             { barva: "#7b4fa8" },
  "Kameny a krajina": { barva: "#b0602a" },
  "Voda":             { barva: "#1f78b4" },
  "Zvířata a les":    { barva: "#2e8b57" },
};

/* Čára stezky: body [šířka, délka] popořadě. Vede po cestách a pěšinách
   z databáze ZABAGED (ČÚZK), ze které je nakreslená i mapa: 1 až 10, stejnou cestou zpátky k 7 a přes 11 do Slavkova. */
const TRASA = [
  // ke stanovišti 2
  [49.916440, 17.847813],
  [49.916471, 17.847796],
  [49.916419, 17.847584],
  [49.915561, 17.847160],
  [49.915152, 17.846825],
  [49.915005, 17.846666],
  // ke stanovišti 3
  [49.914741, 17.846380],
  [49.914567, 17.846223],
  [49.913184, 17.845308],
  [49.912883, 17.845060],
  [49.912704, 17.844881],
  [49.912163, 17.844144],
  // ke stanovišti 4
  [49.911981, 17.843893],
  [49.911919, 17.843775],
  [49.911712, 17.843238],
  [49.911185, 17.842044],
  // ke stanovišti 5
  [49.911069, 17.841773],
  [49.910577, 17.842054],
  [49.910183, 17.842358],
  [49.909926, 17.842507],
  [49.909725, 17.842807],
  [49.909555, 17.843154],
  [49.909407, 17.843315],
  [49.909201, 17.843437],
  // ke stanovišti 6
  [49.909264, 17.843398],
  [49.909232, 17.843193],
  [49.909151, 17.842991],
  [49.908958, 17.842598],
  [49.908754, 17.842462],
  [49.908645, 17.842364],
  [49.908511, 17.842205],
  [49.908343, 17.841954],
  [49.908272, 17.841802],
  [49.908235, 17.841453],
  [49.908204, 17.840773],
  [49.908372, 17.839549],
  // ke stanovišti 7
  [49.908481, 17.838990],
  [49.908484, 17.838913],
  [49.908413, 17.838163],
  [49.908427, 17.837949],
  [49.908404, 17.837941],
  [49.908243, 17.838078],
  // ke stanovišti 8
  [49.907909, 17.838356],
  [49.907551, 17.838594],
  [49.907214, 17.838688],
  [49.907045, 17.838690],
  [49.906530, 17.838566],
  [49.905951, 17.838321],
  [49.905743, 17.838119],
  // ke stanovišti 9
  [49.904991, 17.837114],
  [49.904901, 17.836957],
  [49.904818, 17.836709],
  [49.904800, 17.836624],
  [49.904559, 17.833839],
  [49.904513, 17.833691],
  [49.904440, 17.833614],
  // ke stanovišti 10
  [49.903578, 17.833524],
  [49.903378, 17.833430],
  [49.903031, 17.833059],
  [49.902734, 17.832791],
  [49.902160, 17.832088],
  [49.902079, 17.832025],
  [49.901518, 17.831768],
  [49.901370, 17.831657],
  [49.901242, 17.831466],
  [49.900995, 17.830814],
  // ke stanovišti 9
  [49.901242, 17.831466],
  [49.901370, 17.831657],
  [49.901518, 17.831768],
  [49.902079, 17.832025],
  [49.902160, 17.832088],
  [49.902734, 17.832791],
  [49.903031, 17.833059],
  [49.903378, 17.833430],
  [49.903578, 17.833524],
  [49.904440, 17.833614],
  // ke stanovišti 8
  [49.904513, 17.833691],
  [49.904559, 17.833839],
  [49.904800, 17.836624],
  [49.904818, 17.836709],
  [49.904901, 17.836957],
  [49.904991, 17.837114],
  [49.905743, 17.838119],
  // ke stanovišti 7
  [49.905951, 17.838321],
  [49.906530, 17.838566],
  [49.907045, 17.838690],
  [49.907214, 17.838688],
  [49.907551, 17.838594],
  [49.907909, 17.838356],
  [49.908243, 17.838078],
  // ke stanovišti 11
  [49.908434, 17.837918],
  [49.908626, 17.837623],
  [49.909069, 17.837044],
  [49.909468, 17.836466],
  // konec u ulice směrem k centru Slavkova
  [49.909801, 17.836027],
  [49.910061, 17.835857],
  [49.910705, 17.835550],
  [49.911388, 17.835427],
  [49.913822, 17.834672],
  [49.914839, 17.834414],
  [49.915344, 17.834329],
  [49.916834, 17.833928],
];

const ZDROJ_BROZURA = "Brožura o naučné stezce Hvozdnice (asi 1989)";

const STANOVISTE = [
  {
    cislo: 1,
    tabule: 1,
    nazev: "Vítejte v rezervaci!",
    kde: "Začátek stezky u železniční zastávky Slavkov u Opavy",
    kategorie: "Úvod",
    poloha: [49.91643, 17.84778],
    text:
      "Vstupujete do přírodní rezervace Hvozdnice. Rezervace je místo, kde příroda může žít po svém. " +
      "Lidé tu nesmějí nic ničit, trhat ani odnášet. Rezervace chrání potok, rybníky a starý les " +
      "i se zvířaty, která tu žijí.",
    ukol: "Porovnejte starou a novou tabuli. Co se změnilo? Vymyslete jedno pravidlo, jak se v rezervaci chovat.",
    kviz: {
      otazka: "Najdeš v rezervaci krásnou květinu. Co je správně?",
      odpovedi: [
        "Utrhnu jen jednu a ostatní nechám",
        "Vyfotím si ji a nechám ji růst",
        "Vykopu ji i s kořenem a zasadím doma",
      ],
      spravne: 1,
    },
    fotoDriv: { soubor: "fotky/01-driv.jpg", popisek: "Tabule naučné stezky – " + ZDROJ_BROZURA + ", s. 10" },
    fotoDnes: { soubor: "fotky/01-dnes.jpg", popisek: "Dnešní tabule naučné stezky" },
  },
  {
    cislo: 2,
    nazev: "Les, který se nebojí vody",
    kde: "Lužní les u potoka",
    kategorie: "Zvířata a les",
    poloha: [49.91500, 17.84665],
    text:
      "Les kolem potoka se jmenuje lužní les. Když hodně prší, potok se rozlije a les zaplaví. " +
      "Stromům to nevadí, mají rády vlhko. Díky vodě tu roste spousta rostlin a žije hodně zvířat.",
    ukol: "Sáhněte na zem. Je suchá, nebo vlhká? Najděte tři různé rostliny, které tu rostou.",
    kviz: {
      otazka: "Proč lužnímu lesu prospívá, když se potok občas rozlije?",
      odpovedi: [
        "Voda odplaví staré stromy a udělá místo mladým",
        "Voda zažene hmyz, který okusuje listy",
        "Půda zůstane vlhká a stromy mají dost vody",
      ],
      spravne: 2,
    },
    fotoDriv: { soubor: "fotky/02-driv.jpg", popisek: "Les v rezervaci 10. 6. 1986, foto: Ing. Balhar" },
    fotoDnes: { soubor: "fotky/02-dnes.jpg", popisek: "Lužní les dnes" },
  },
  {
    cislo: 3,
    tabule: 3,
    nazev: "Staré stromy a ptačí domečky",
    kde: "Staré jilmy a duby",
    kategorie: "Zvířata a les",
    poloha: [49.91218, 17.84414],
    text:
      "Rostou tu staré jilmy a mohutné duby. Některé jsou mnohem starší než vaši dědečkové a babičky. " +
      "Na stromech v rezervaci visí také ptačí budky. Zabydlel se v nich vzácný lejsek bělokrký. " +
      "Je to malý černobílý ptáček s bílým límečkem kolem krku. Živí se hlavně hmyzem a na zimu odlétá až do Afriky.",
    ukol: "Obejměte nejtlustší strom, který najdete. Kolik dětí ho dokáže obejmout? Rozhlédněte se: vidíte někde budku?",
    kviz: {
      otazka: "Proč lejsek bělokrký na zimu odlétá?",
      odpovedi: [
        "V zimě by tu nenašel dost hmyzu",
        "V Africe si staví hnízdo a vychovává mláďata",
        "V zimě mu budku obsadí jiní ptáci",
      ],
      spravne: 0,
    },
    fotoDriv: { soubor: "fotky/03-driv.jpg", popisek: "Budka na stromě – " + ZDROJ_BROZURA + ", s. 27" },
    fotoDnes: { soubor: "fotky/03-dnes.jpg", popisek: "Ptačí budka na stromě dnes" },
  },
  {
    cislo: 4,
    nazev: "Strom, který se nevzdává",
    kde: "V lese za starými jilmy",
    kategorie: "Zvířata a les",
    poloha: [49.91133, 17.84189],
    text:
      "Když jilm pokácíme, nemusí to být jeho konec. Z pařezu mu vyrostou nové větvičky, kterým se říká " +
      "výmladky. Po mnoha letech z nich mohou být velké stromy. Proto někdy vidíme několik kmenů, " +
      "které rostou z jednoho místa. Les se tak umí obnovit sám.",
    ukol: "Najděte strom, který má u země mladé větvičky nebo několik kmenů z jednoho místa. Kolik kmenů napočítáte?",
    kviz: {
      otazka: "Co jsou výmladky?",
      odpovedi: [
        "Mladé stromky, které vyrostly ze semínek",
        "Nové větvičky, které vyrostly z pařezu",
        "Suché větve, které ze stromu spadly",
      ],
      spravne: 1,
    },
    fotoDriv: { soubor: "fotky/04-driv.jpg", popisek: "Jilmy, které znovu vyrostly z pařezů, 10. 6. 1986, foto: Ing. Balhar" },
    fotoDnes: { soubor: "fotky/04-dnes.jpg", popisek: "Strom s mladými výhonky u země dnes" },
  },
  {
    cislo: 5,
    nazev: "Mokřad u Jankova rybníka",
    kde: "U Jankova rybníka",
    kategorie: "Voda",
    poloha: [49.90920, 17.84346],
    text:
      "U Jankova rybníka je mokřad. Je to místo, kde je skoro pořád mokro, jako v bažině. " +
      "Patří k nejcennějším částem rezervace, protože tu žijí žáby, čolci a vážky. " +
      "Potok sem přináší bahno, a tak lidé na jaře koryto čistí, aby mokřad nezarostl.",
    ukol: "Porovnejte staré fotky s dnešní. Kde všude vidíte vodu? Proč tady lidé museli vyhrabat bahno?",
    kviz: {
      otazka: "Co by se stalo, kdyby lidé koryto od bahna nečistili?",
      odpovedi: [
        "Mokřad by postupně zarostl",
        "Rybník by se zvětšil a zaplavil les",
        "Voda by byla čistší a žab by přibylo",
      ],
      spravne: 0,
    },
    fotoDriv: { soubor: "fotky/05-driv.jpg", popisek: "Přítok Jankova rybníka: nahoře vpravo zarostlá část mokřadu, dole jarní čištění koryta – Inventarizační průzkum obratlovců PR Hvozdnice, s. 15" },
    fotoDnes: { soubor: "fotky/05-dnes.jpg", popisek: "Mokřad dnes" },
  },
  {
    cislo: 6,
    tabule: 5,
    nazev: "Kameny z dávného moře",
    kde: "Lom – odkryté dno prvohorního moře",
    kategorie: "Kameny a krajina",
    poloha: [49.90851, 17.83960],
    text:
      "Před více než 300 miliony let tu nebyl les, ale moře. Na dně se usazoval písek a bahno " +
      "a z nich postupně vznikl kámen. Ve skále se dají najít otisky mušlí a dalších mořských " +
      "živočichů. Říká se jim zkameněliny.",
    ukol: "Prohlédněte si skálu. Vidíte, že je poskládaná z vrstev jako dort? Spočítejte, kolik vrstev najdete.",
    kviz: {
      otazka: "Podle čeho vědci poznali, že tu kdysi bylo moře?",
      odpovedi: [
        "V lomu je dodnes slaná voda",
        "Skála má podobnou barvu jako mořské dno",
        "V kamenech jsou otisky mořských živočichů",
      ],
      spravne: 2,
    },
    fotoDriv: { soubor: "fotky/06-driv.jpg", popisek: "Lom u rybníka Hvozdnice – " + ZDROJ_BROZURA + ", s. 15" },
    fotoDnes: { soubor: "fotky/06-dnes.jpg", popisek: "Lom dnes" },
  },
  {
    cislo: 7,
    tabule: 6,
    nazev: "Rybník Vrbovec",
    kde: "Břeh rybníka Vrbovec",
    kategorie: "Voda",
    poloha: [49.90824, 17.83808],
    text:
      "Rybníky vybudovali lidé, aby v nich chovali ryby. Dnes jsou domovem i pro mnoho druhů ptáků. " +
      "V rákosí u břehu se skrývají ptáci a žáby tu kladou vajíčka. V teplém létě může být voda " +
      "celá zelená. Dělají to drobné řasy a rostlinky, kterých ve vodě vyroste obrovské množství.",
    ukol: "Jakou barvu má voda na starší fotce a jakou dnes? Proč asi? Pak nakreslete zvíře, které by u rybníka mohlo bydlet.",
    kviz: {
      otazka: "Proč bývá voda v rybníku v létě zelená?",
      odpovedi: [
        "Obarví ji listí, které do ní spadne",
        "Vyroste v ní spousta řas a drobných rostlinek",
        "Rybáři do ní sypou zelené krmivo pro ryby",
      ],
      spravne: 1,
    },
    fotoDriv: { soubor: "fotky/07-driv.jpg", popisek: "Rybník Vrbovec 22. 8. 2012, fotka z místního šetření" },
    fotoDnes: { soubor: "fotky/07-dnes.jpg", popisek: "Rybník Vrbovec dnes" },
  },
  {
    cislo: 8,
    nazev: "Rybník v létě a v zimě",
    kde: "U rybníka Vrbovec",
    kategorie: "Voda",
    poloha: [49.90579, 17.83805],
    text:
      "V létě je u rybníka živo: kvákají žáby, létají vážky a ve vodě plavou ryby. V zimě rybník " +
      "zamrzne a vypadá, že v něm nikdo není. Ryby ale odpočívají u dna, kde voda nezamrzá. " +
      "Žáby zimu prospí, některé v bahně na dně a jiné schované na souši. Led je pro ně jako střecha.",
    ukol: "Porovnejte obě fotky. Která je z léta a která ze zimy? Podle čeho jste to poznali? Pozor, na led nikdy nevstupujte!",
    kviz: {
      otazka: "Díky čemu ryby přežijí zimu v zamrzlém rybníku?",
      odpovedi: [
        "Voda u dna nezamrzne",
        "Led vodu pod sebou ohřívá",
        "Na zimu se zahrabou do břehu",
      ],
      spravne: 0,
    },
    fotoDriv: { soubor: "fotky/08-driv.jpg", popisek: "Rybník Vrbovec – " + ZDROJ_BROZURA + ", s. 21" },
    fotoDnes: { soubor: "fotky/08-dnes.jpg", popisek: "Rybník Vrbovec dnes" },
  },
  {
    cislo: 9,
    tabule: 7,
    nazev: "Klikatý potok",
    kde: "U Slavkovského rybníka, kousek od potoka Hvozdnice",
    kategorie: "Voda",
    poloha: [49.90444, 17.83355],
    text:
      "Potok Hvozdnice se vine krajinou jako had. Jeho zákrutům se říká meandry. " +
      "V zákrutě voda na jedné straně břeh odnáší a na druhé ukládá písek a kamínky. " +
      "Potok tak pomalu mění svou cestu. Klikatý potok také teče pomaleji než rovný " +
      "a krajina díky tomu déle udrží vodu.",
    ukol: "Porovnejte starou a novou fotku potoka. Najděte, co mají stejné a co jiné. Pak prstem do vzduchu nakreslete, jak se potok vine.",
    kviz: {
      otazka: "Co dělá voda v zákrutě potoka?",
      odpovedi: [
        "Odnáší břeh na obou stranách stejně",
        "Na obou stranách ukládá písek a kamínky",
        "Na jedné straně břeh odnáší a na druhé ukládá písek",
      ],
      spravne: 2,
    },
    fotoDriv: { soubor: "fotky/09-driv.jpg", popisek: "Rezervace podél potoka Hvozdnice 10. 6. 1986, foto: Ing. Balhar" },
    fotoDnes: { soubor: "fotky/09-dnes.jpg", popisek: "Potok Hvozdnice dnes" },
  },
  {
    cislo: 10,
    tabule: 9,
    nazev: "Potok Hvozdnice",
    kde: "U potoka Hvozdnice",
    kategorie: "Voda",
    poloha: [49.90103, 17.83076],
    text:
      "Potok Hvozdnice dal jméno celé rezervaci. Jeho voda napájí rybníky, mokřady i lužní les. " +
      "Čistá voda je domovem ryb, hmyzu a dalších drobných živočichů.",
    ukol: "Na dnešní fotce najděte věc, která do potoka nepatří. Pak hoďte do vody list a pozorujte, kam ho proud odnese.",
    kviz: {
      otazka: "Někdo vylije do potoka špinavou vodu. Komu to může uškodit?",
      odpovedi: [
        "Jen rybám přímo v tom místě",
        "I zvířatům v rybnících a mokřadech, kam voda teče",
        "Nikomu, potok špínu hned odnese pryč",
      ],
      spravne: 1,
    },
    fotoDriv: { soubor: "fotky/10-driv.jpg", popisek: "Potok Hvozdnice 10. 6. 1986, foto: Ing. Balhar" },
    fotoDnes: { soubor: "fotky/10-dnes.jpg", popisek: "Potok Hvozdnice dnes" },
  },
  {
    cislo: 11,
    nazev: "Jak poznáš rezervaci?",
    kde: "Cestou zpátky do Slavkova",
    kategorie: "Úvod",
    poloha: [49.90948, 17.83651],
    text:
      "Tvoje cesta rezervací končí. Víš, jak poznat, kde rezervace začíná? Stojí tam cedule se lvem, " +
      "který je ve státním znaku. Na stromech kolem hranice jsou namalované dva červené pruhy. " +
      "Říkají nám: tady je příroda chráněná, chovej se tu ohleduplně.",
    ukol: "Na dnešní fotce najděte lva a dva červené pruhy. Všimli jste si jich i cestou? Povězte si, co se vám na stezce líbilo nejvíc.",
    kviz: {
      otazka: "Na stromě vidíš dva červené pruhy nad sebou. Co znamenají?",
      odpovedi: [
        "Strom je nemocný a bude se kácet",
        "Vede tudy červená turistická značka",
        "Je tu hranice chráněného území",
      ],
      spravne: 2,
    },
    fotoDriv: { soubor: "fotky/11-driv.jpg", popisek: "Archivní fotka z rezervace Hvozdnice" },
    fotoDnes: { soubor: "fotky/11-dnes.jpg", popisek: "Cedule přírodní rezervace dnes" },
  },
];
