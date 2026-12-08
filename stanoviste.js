/*
  DATA APLIKACE – tady se mění všechno, co děti uvidí.
  ----------------------------------------------------
  • poloha: [zeměpisná šířka, zeměpisná délka]. Polohy jsou podle skutečných
    tabulí naučné stezky v OpenStreetMap. Doladit je můžeš v režimu úprav:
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

/* Čára naučné stezky: body [šířka, délka] popořadě.
   Vede přes tabule 1–9 a zpátky přes tabule 12–15 ke Slavkovu.
   Mezi tabulemi je to jen rovná čára. Přesněji po cestě ji můžeš
   doplnit body naklikanými v režimu úprav. */
const TRASA = [
  [49.91640, 17.84765], // tabule 1  Vítejte na Hvozdnici
  [49.91371, 17.84571], // tabule 2  Lužní les
  [49.91164, 17.84353], // tabule 3  Staré jilmy
  [49.90893, 17.84500], // tabule 4  Rybník Hvozdnice
  [49.90840, 17.83949], // tabule 5  Odkryté dno prvohorního moře
  [49.90802, 17.83815], // tabule 6  Rybník Vrbovec
  [49.90450, 17.83356], // tabule 7  Jankův rybník
  [49.90335, 17.83478], // tabule 8  Štěrky z doby ledové
  [49.90094, 17.83096], // tabule 9  Řeka Hvozdnice
  [49.90694, 17.84323], // tabule 12 Čedičové bloky
  [49.90787, 17.84508], // tabule 13 Pískovna
  [49.91013, 17.84599], // tabule 14 Meandry
  [49.91327, 17.84660], // tabule 15 Nashledanou Hvozdnice
  [49.91640, 17.84765], // zpět u tabule 1
];

const ZDROJ_BROZURA = "Brožura o naučné stezce Hvozdnice (asi 1989)";

const STANOVISTE = [
  {
    cislo: 1,
    tabule: 1,
    nazev: "Vítejte v rezervaci!",
    kde: "Začátek stezky u železniční zastávky Slavkov u Opavy",
    kategorie: "Úvod",
    poloha: [49.91640, 17.84765],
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
    tabule: 2,
    nazev: "Les, který se nebojí vody",
    kde: "Lužní les u potoka",
    kategorie: "Zvířata a les",
    poloha: [49.91371, 17.84571],
    text:
      "Les kolem potoka se jmenuje lužní les. Když hodně prší, potok se rozlije a les zaplaví. " +
      "Stromům to nevadí, mají rády vlhko. Díky vodě tu roste spousta rostlin a žije hodně zvířat.",
    ukol: "Sáhněte na zem. Je suchá, nebo vlhká? Najděte tři různé rostliny, které tu rostou.",
    kviz: {
      otazka: "Jak se jmenuje les, který se občas zaplaví vodou z potoka?",
      odpovedi: ["Lužní les", "Deštný prales", "Smrkový les na horách"],
      spravne: 0,
    },
    fotoDriv: { soubor: "", popisek: "Archivní fotka lužního lesa zatím chybí" },
    fotoDnes: { soubor: "fotky/02-dnes.jpg", popisek: "Lužní les dnes" },
  },
  {
    cislo: 3,
    tabule: 3,
    nazev: "Staré stromy a ptačí domečky",
    kde: "Staré jilmy a duby",
    kategorie: "Zvířata a les",
    poloha: [49.91164, 17.84353],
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
    fotoDnes: { soubor: "fotky/03-dnes.jpg", popisek: "Staré stromy dnes" },
  },
  {
    cislo: 4,
    tabule: 4,
    nazev: "Rybník Hvozdnice",
    kde: "U rybníka Hvozdnice",
    kategorie: "Voda",
    poloha: [49.90893, 17.84500],
    text:
      "Rybník lidé vybudovali, aby v něm chovali ryby. Dnes je domovem také pro žáby, vážky " +
      "a vodní ptáky.",
    ukol: "Buďte chvíli potichu a poslouchejte. Kolik různých zvuků zvířat uslyšíte?",
    kviz: {
      otazka: "Kdo dnes bydlí u rybníka?",
      odpovedi: ["Velbloudi a lvi", "Nikdo, rybník je prázdný", "Žáby, vážky a vodní ptáci"],
      spravne: 2,
    },
    fotoDriv: { soubor: "fotky/04-driv.jpg", popisek: "Mapka rezervace (R.H. = rybník Hvozdnice) – " + ZDROJ_BROZURA },
    fotoDnes: { soubor: "fotky/04-dnes.jpg", popisek: "Rybník Hvozdnice dnes" },
  },
  {
    cislo: 5,
    tabule: 5,
    nazev: "Kameny z dávného moře",
    kde: "Lom – odkryté dno prvohorního moře",
    kategorie: "Kameny a krajina",
    poloha: [49.90840, 17.83949],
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
    fotoDriv: { soubor: "fotky/05-driv.jpg", popisek: "Lom u rybníka Hvozdnice – " + ZDROJ_BROZURA + ", s. 15" },
    fotoDnes: { soubor: "fotky/05-dnes.jpg", popisek: "Lom dnes" },
  },
  {
    cislo: 6,
    tabule: 6,
    nazev: "Rybník Vrbovec a rákosí",
    kde: "Břeh rybníka Vrbovec",
    kategorie: "Voda",
    poloha: [49.90802, 17.83815],
    text:
      "V rákosí u břehu se skrývají ptáci a kladou se tu žabí vajíčka. Okolí rybníků obývá " +
      "mnoho druhů ptáků.",
    ukol: "Najděte rákosí. Nakreslete zvíře, které by tu mohlo bydlet.",
    kviz: {
      otazka: "Proč je rákosí u rybníka důležité?",
      odpovedi: ["Roste z něj chleba", "Zvířata se v něm schovávají a žáby tu kladou vajíčka", "Rybník bez něj vyteče"],
      spravne: 1,
    },
    fotoDriv: { soubor: "fotky/06-driv.jpg", popisek: "Rybník Vrbovec – " + ZDROJ_BROZURA + ", s. 21" },
    fotoDnes: { soubor: "fotky/06-dnes.jpg", popisek: "Rybník Vrbovec dnes" },
  },
  {
    cislo: 7,
    tabule: 7,
    nazev: "Jankův rybník a mokřad",
    kde: "Mokřad u Jankova rybníka",
    kategorie: "Voda",
    poloha: [49.90450, 17.83356],
    text:
      "U Jankova rybníka je mokřad. Je to místo, kde je skoro pořád mokro, jako v bažině. " +
      "Patří k nejcennějším částem rezervace, protože tu žijí žáby, čolci a vážky. " +
      "Potok sem přináší bahno, a tak lidé na jaře koryto čistí, aby mokřad nezarostl.",
    ukol: "Podívejte se na mapu z roku 1978. Najdete na ní rybníky? Jsou dnes na stejném místě?",
    kviz: {
      otazka: "Co je mokřad?",
      odpovedi: ["Místo, kde je pořád mokro a žije tu hodně zvířat", "Písečná pláž", "Parkoviště pro auta"],
      spravne: 0,
    },
    fotoDriv: { soubor: "fotky/07-driv.jpg", popisek: "Mapa lesa a rybníků ve SPR Hvozdnice, stav k 1. 1. 1978 (KSSPPOP Ostrava)" },
    fotoDnes: { soubor: "fotky/07-dnes.jpg", popisek: "Jankův rybník dnes" },
  },
  {
    cislo: 8,
    tabule: 8,
    nazev: "Kameny, které přinesl ledovec",
    kde: "Štěrky a písky z doby ledové",
    kategorie: "Kameny a krajina",
    poloha: [49.90335, 17.83478],
    text:
      "V dobách ledových sem ze severu, až ze Skandinávie, dorazil obrovský ledovec. Přinesl " +
      "s sebou kameny, písek a jíl. Když roztál, kameny tu zůstaly. Potok je dnes vymývá z břehu.",
    ukol: "Najděte na břehu nebo v potoce oblý kámen. Proč myslíte, že nemá ostré hrany?",
    kviz: {
      otazka: "Kdo sem kdysi přinesl velké oblé kameny?",
      odpovedi: ["Nákladní auta", "Obrovský ledovec", "Obři z pohádky"],
      spravne: 1,
    },
    fotoDriv: { soubor: "fotky/08-driv.jpg", popisek: "Morénové uloženiny na břehu Hvozdnice – " + ZDROJ_BROZURA + ", s. 23" },
    fotoDnes: { soubor: "fotky/08-dnes.jpg", popisek: "Břeh Hvozdnice dnes" },
  },
  {
    cislo: 9,
    tabule: 9,
    nazev: "Potok Hvozdnice",
    kde: "U potoka Hvozdnice",
    kategorie: "Voda",
    poloha: [49.90094, 17.83096],
    text:
      "Potok Hvozdnice dal jméno celé rezervaci. Jeho voda napájí rybníky, mokřady i lužní les. " +
      "Čistá voda je domovem ryb, hmyzu a dalších drobných živočichů.",
    ukol: "Hoďte do vody list a pozorujte, kam ho proud odnese. Teče voda rychle, nebo pomalu?",
    kviz: {
      otazka: "Proč do potoka nesmíme házet odpadky?",
      odpovedi: ["Protože by se potok rozzlobil", "Protože by voda byla moc rychlá", "Protože by voda byla špinavá a zvířatům by škodila"],
      spravne: 2,
    },
    fotoDriv: { soubor: "fotky/09-driv.jpg", popisek: "Potok a Slavkovský rybník na staré mapě" },
    fotoDnes: { soubor: "fotky/09-dnes.jpg", popisek: "Potok Hvozdnice dnes" },
  },
  {
    cislo: 10,
    tabule: 14,
    nazev: "Klikatý potok",
    kde: "Meandry potoka Hvozdnice (cestou zpátky)",
    kategorie: "Voda",
    poloha: [49.91013, 17.84599],
    text:
      "Hvozdnice se tu vine krajinou jako had. Těmto zákrutům se říká meandry. Klikatý potok teče " +
      "pomaleji, a krajina proto déle udrží vodu. To je důležité, když dlouho neprší.",
    ukol: "Spočítejte, kolik zákrut potoka odsud vidíte. Kde teče voda rychleji, v zákrutě, nebo na rovném úseku?",
    kviz: {
      otazka: "Jak se říká zákrutám potoka?",
      odpovedi: ["Meandry", "Vodopády", "Mosty"],
      spravne: 0,
    },
    fotoDriv: { soubor: "fotky/10-driv.jpg", popisek: "Mapka č. 1 – hranice rezervace a koryto Hvozdnice" },
    fotoDnes: { soubor: "fotky/10-dnes.jpg", popisek: "Meandry dnes" },
  },
];
