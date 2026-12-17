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

/* Čára stezky: body [šířka, délka] popořadě. Vede po skutečných cestách
   a pěšinách z OpenStreetMap: 1 až 10, stejnou cestou zpátky k 7 a přes 11 do Slavkova. */
const TRASA = [
  // ke stanovišti 2
  [49.91644, 17.84781],
  [49.91647, 17.84779],
  [49.91639, 17.84757],
  [49.91536, 17.84704],
  [49.91500, 17.84665],
  // ke stanovišti 3
  [49.91480, 17.84644],
  [49.91463, 17.84625],
  [49.91382, 17.84564],
  [49.91370, 17.84558],
  [49.91295, 17.84501],
  [49.91222, 17.84406],
  // ke stanovišti 4
  [49.91192, 17.84367],
  [49.91190, 17.84364],
  [49.91151, 17.84281],
  [49.91134, 17.84189],
  // ke stanovišti 5
  [49.91130, 17.84169],
  [49.91062, 17.84201],
  [49.90992, 17.84254],
  [49.90959, 17.84264],
  [49.90975, 17.84279],
  [49.90950, 17.84325],
  [49.90936, 17.84333],
  [49.90919, 17.84344],
  // ke stanovišti 6
  [49.90936, 17.84333],
  [49.90950, 17.84325],
  [49.90975, 17.84279],
  [49.90959, 17.84264],
  [49.90936, 17.84269],
  [49.90905, 17.84265],
  [49.90873, 17.84243],
  [49.90841, 17.84208],
  [49.90828, 17.84177],
  [49.90822, 17.84143],
  [49.90815, 17.84067],
  [49.90837, 17.83953],
  // ke stanovišti 7
  [49.90847, 17.83901],
  [49.90848, 17.83886],
  [49.90841, 17.83802],
  [49.90835, 17.83797],
  [49.90823, 17.83804],
  // ke stanovišti 8
  [49.90740, 17.83854],
  [49.90713, 17.83857],
  [49.90660, 17.83845],
  [49.90627, 17.83831],
  [49.90581, 17.83798],
  // ke stanovišti 9
  [49.90577, 17.83794],
  [49.90543, 17.83765],
  [49.90499, 17.83709],
  [49.90484, 17.83681],
  [49.90475, 17.83640],
  [49.90449, 17.83358],
  [49.90444, 17.83358],
  // ke stanovišti 10
  [49.90347, 17.83346],
  [49.90325, 17.83323],
  [49.90299, 17.83291],
  [49.90278, 17.83282],
  [49.90221, 17.83216],
  [49.90123, 17.83158],
  [49.90093, 17.83087],
  // ke stanovišti 9
  [49.90123, 17.83158],
  [49.90221, 17.83216],
  [49.90278, 17.83282],
  [49.90299, 17.83291],
  [49.90325, 17.83323],
  [49.90347, 17.83346],
  [49.90444, 17.83358],
  // ke stanovišti 8
  [49.90449, 17.83358],
  [49.90475, 17.83640],
  [49.90484, 17.83681],
  [49.90499, 17.83709],
  [49.90543, 17.83765],
  [49.90577, 17.83794],
  [49.90581, 17.83798],
  // ke stanovišti 7
  [49.90627, 17.83831],
  [49.90660, 17.83845],
  [49.90713, 17.83857],
  [49.90740, 17.83854],
  [49.90823, 17.83804],
  // ke stanovišti 11
  [49.90835, 17.83797],
  [49.90843, 17.83782],
  [49.90902, 17.83712],
  [49.90933, 17.83662],
  [49.90946, 17.83647],
  // konec u ulice směrem k centru Slavkova
  [49.90955, 17.83635],
  [49.90975, 17.83608],
  [49.90980, 17.83603],
  [49.90987, 17.83598],
  [49.91006, 17.83585],
  [49.91077, 17.83551],
  [49.91123, 17.83546],
  [49.91295, 17.83494],
  [49.91490, 17.83440],
  [49.91539, 17.83432],
  [49.91628, 17.83406],
  [49.91685, 17.83391],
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
      otazka: "Co se v přírodní rezervaci smí?",
      odpovedi: ["Trhat květiny a brát si je domů", "Chodit po cestě a tiše pozorovat přírodu", "Rozdělat si oheň v lese"],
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
      otazka: "Jak se jmenuje les, který se občas zaplaví vodou z potoka?",
      odpovedi: ["Lužní les", "Deštný prales", "Smrkový les na horách"],
      spravne: 0,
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
      "Je to malý černobílý ptáček s bílým límečkem kolem krku. Na zimu odlétá až do Afriky.",
    ukol: "Obejměte nejtlustší strom, který najdete. Kolik dětí ho dokáže obejmout? Rozhlédněte se: vidíte někde budku?",
    kviz: {
      otazka: "Který vzácný ptáček hnízdí v budkách v rezervaci Hvozdnice?",
      odpovedi: ["Tučňák", "Lejsek bělokrký", "Papoušek"],
      spravne: 1,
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
      otazka: "Co může vyrůst z pařezu jilmu?",
      odpovedi: ["Nic, strom už nikdy neporoste", "Houpačka", "Nové větvičky, ze kterých může být zase strom"],
      spravne: 2,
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
      otazka: "Co je mokřad?",
      odpovedi: ["Místo, kde je pořád mokro a žije tu hodně zvířat", "Písečná pláž", "Parkoviště pro auta"],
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
      otazka: "Co se dá najít v kamenech tohoto lomu?",
      odpovedi: ["Zkameněliny mořských živočichů", "Kosti dinosaurů", "Kousky plastových lahví"],
      spravne: 0,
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
      otazka: "Proč je rákosí u rybníka důležité?",
      odpovedi: ["Roste z něj chleba", "Zvířata se v něm schovávají a žáby tu kladou vajíčka", "Rybník bez něj vyteče"],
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
      otazka: "Kde jsou ryby, když rybník v zimě zamrzne?",
      odpovedi: ["Odletí do teplých krajin", "Odpočívají u dna pod ledem", "Schovají se v lese pod listím"],
      spravne: 1,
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
      otazka: "Jak se říká zákrutám potoka?",
      odpovedi: ["Meandry", "Vodopády", "Mosty"],
      spravne: 0,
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
      otazka: "Proč do potoka nesmíme házet odpadky?",
      odpovedi: ["Protože by se potok rozzlobil", "Protože by voda byla moc rychlá", "Protože by voda byla špinavá a zvířatům by škodila"],
      spravne: 2,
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
      otazka: "Čím je na stromech označená hranice rezervace?",
      odpovedi: ["Modrou hvězdou", "Žlutým kolečkem", "Dvěma červenými pruhy"],
      spravne: 2,
    },
    fotoDriv: { soubor: "fotky/11-driv.jpg", popisek: "Archivní fotka z rezervace Hvozdnice" },
    fotoDnes: { soubor: "fotky/11-dnes.jpg", popisek: "Cedule přírodní rezervace dnes" },
  },
];
