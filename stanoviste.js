/*
  DATA APLIKACE – tady se mění všechno, co děti uvidí.
  ----------------------------------------------------
  • poloha: [zeměpisná šířka, zeměpisná délka] – zjistíš ji tak, že otevřeš
    aplikaci s adresou končící ?upravy a klikneš do mapy (nebo přetáhneš kolečko).
  • fotky: soubory dej do složky "fotky". Když fotka chybí, aplikace ukáže
    šedé okénko s popiskem, takže je hned vidět, co ještě doplnit.
  • kategorie: určuje barvu kolečka (barvy jsou v KATEGORIE níže).
  • Text piš normálně, bez HTML značek.
*/

const STEZKA = {
  nazev: "Naučná stezka Hvozdnice",
  podnadpis: "Přírodní rezervace Hvozdnice · Slavkov u Opavy",
  uvitani:
    "Ahoj! Projdeš se údolím potoka Hvozdnice. Na mapě jsou kolečka s čísly. " +
    "Když na kolečko klikneš, dozvíš se něco o tom místě, uvidíš, jak vypadalo dřív, " +
    "a dostaneš úkol. Jdi popořadě od čísla 1.",
};

const KATEGORIE = {
  "Úvod":             { barva: "#7b4fa8" },
  "Kameny a krajina": { barva: "#b0602a" },
  "Voda":             { barva: "#1f78b4" },
  "Zvířata a les":    { barva: "#2e8b57" },
};

/* Čára naučné stezky. Když je prázdná [], spojí se kolečka popořadě.
   Přesnou trasu můžeš doplnit body [šířka, délka] v režimu úprav. */
const TRASA = [];

const ZDROJ_BROZURA = "Brožura o naučné stezce Hvozdnice (asi 1989)";

const STANOVISTE = [
  {
    cislo: 1,
    nazev: "Vítejte v rezervaci!",
    kde: "Začátek naučné stezky u Slavkova",
    kategorie: "Úvod",
    poloha: [49.9164, 17.837],
    text:
      "Vstupujete do přírodní rezervace Hvozdnice. Rezervace je místo, kde příroda může žít po svém. " +
      "Lidé tu nesmějí nic ničit, trhat ani odnášet. Rezervace chrání potok, rybníky a starý les " +
      "i se zvířaty, která tu žijí.",
    ukol: "Porovnejte starou a novou tabuli. Co se změnilo? Vymyslete jedno pravidlo, jak se v rezervaci chovat.",
    fotoDriv: { soubor: "fotky/01-driv.jpg", popisek: "Tabule naučné stezky – " + ZDROJ_BROZURA + ", s. 10" },
    fotoDnes: { soubor: "fotky/01-dnes.jpg", popisek: "Dnešní tabule naučné stezky" },
  },
  {
    cislo: 2,
    nazev: "Kameny z dávného moře",
    kde: "Lom u rybníka Hvozdnice",
    kategorie: "Kameny a krajina",
    poloha: [49.9145, 17.83538],
    text:
      "Před více než 300 miliony let tu nebyl les, ale moře. Na dně se usazoval písek a bahno " +
      "a z nich postupně vznikl kámen. Ve skále se dají najít otisky mušlí a dalších mořských " +
      "živočichů. Říká se jim zkameněliny.",
    ukol: "Prohlédněte si skálu. Vidíte, že je poskládaná z vrstev jako dort? Spočítejte, kolik vrstev najdete.",
    fotoDriv: { soubor: "fotky/02-driv.jpg", popisek: "Lom u rybníka Hvozdnice – " + ZDROJ_BROZURA + ", s. 15" },
    fotoDnes: { soubor: "fotky/02-dnes.jpg", popisek: "Lom dnes" },
  },
  {
    cislo: 3,
    nazev: "Rybník Hvozdnice",
    kde: "Hráz nebo břeh rybníka Hvozdnice",
    kategorie: "Voda",
    poloha: [49.9126, 17.83375],
    text:
      "Rybník lidé vybudovali, aby v něm chovali ryby. Dnes je domovem také pro žáby, vážky " +
      "a vodní ptáky.",
    ukol: "Buďte chvíli potichu a poslouchejte. Kolik různých zvuků zvířat uslyšíte?",
    fotoDriv: { soubor: "fotky/03-driv.jpg", popisek: "Mapka rezervace (R.H. = rybník Hvozdnice) – " + ZDROJ_BROZURA },
    fotoDnes: { soubor: "fotky/03-dnes.jpg", popisek: "Rybník Hvozdnice dnes (letecký snímek Mapy.cz)" },
  },
  {
    cislo: 4,
    nazev: "Kameny, které přinesl ledovec",
    kde: "Morény na pravém břehu Hvozdnice",
    kategorie: "Kameny a krajina",
    poloha: [49.9107, 17.83213],
    text:
      "V dobách ledových sem ze severu, až ze Skandinávie, dorazil obrovský ledovec. Přinesl " +
      "s sebou kameny a písek. Když roztál, kameny tu zůstaly. Potok je dnes vymývá z břehu.",
    ukol: "Najděte na břehu nebo v potoce oblý kámen. Proč myslíte, že nemá ostré hrany?",
    fotoDriv: { soubor: "fotky/04-driv.jpg", popisek: "Morénové uloženiny na břehu Hvozdnice – " + ZDROJ_BROZURA + ", s. 23" },
    fotoDnes: { soubor: "fotky/04-dnes.jpg", popisek: "Břeh Hvozdnice dnes" },
  },
  {
    cislo: 5,
    nazev: "Rybník Vrbovec a rákosí",
    kde: "Břeh rybníka Vrbovec",
    kategorie: "Voda",
    poloha: [49.9088, 17.8305],
    text:
      "V rákosí u břehu se skrývají ptáci a kladou se tu žabí vajíčka. Okolí rybníků obývá " +
      "mnoho druhů ptáků.",
    ukol: "Najděte rákosí. Proč je pro žáby a ptáky dobrou skrýší? Nakreslete zvíře, které by tu mohlo bydlet.",
    fotoDriv: { soubor: "fotky/05-driv.jpg", popisek: "Rybník Vrbovec – " + ZDROJ_BROZURA + ", s. 21" },
    fotoDnes: { soubor: "fotky/05-dnes.jpg", popisek: "Rybník Vrbovec dnes" },
  },
  {
    cislo: 6,
    nazev: "Ptačí domečky",
    kde: "Lesní úsek s budkami",
    kategorie: "Zvířata a les",
    poloha: [49.9069, 17.82888],
    text:
      "Na stromech visí budky. Zabydlel se v nich i vzácný lejsek bělokrký. Je to malý černobílý " +
      "ptáček s bílým límečkem kolem krku. Na zimu odlétá do Afriky.",
    ukol: "Kolik budek uvidíte? Proč lidé ptákům věší budky?",
    fotoDriv: { soubor: "fotky/06-driv.jpg", popisek: "Budka na stromě – " + ZDROJ_BROZURA + ", s. 27" },
    fotoDnes: { soubor: "fotky/06-dnes.jpg", popisek: "Budky dnes" },
  },
  {
    cislo: 7,
    nazev: "Jak starý je les?",
    kde: "Lesní porost u Jankova rybníka",
    kategorie: "Zvířata a les",
    poloha: [49.905, 17.82725],
    text:
      "Lesníci si zakreslují do map, jak jsou stromy staré. Na mapě z roku 1978 má každé stáří " +
      "stromů jinou barvu. Některé stromy tu tehdy byly staré přes 100 let.",
    ukol: "Obejměte strom. Kolik dětí ho dokáže obejmout? Čím tlustší strom, tím je obvykle starší.",
    fotoDriv: { soubor: "fotky/07-driv.jpg", popisek: "Mapa stáří lesa ve SPR Hvozdnice, stav k 1. 1. 1978 (KSSPPOP Ostrava)" },
    fotoDnes: { soubor: "fotky/07-dnes.jpg", popisek: "Les dnes (letecký snímek Mapy.cz)" },
  },
  {
    cislo: 8,
    nazev: "Klikatý potok a lužní les",
    kde: "Meandry potoka Hvozdnice",
    kategorie: "Voda",
    poloha: [49.9031, 17.82563],
    text:
      "Hvozdnice se vine krajinou jako had. Těmto zákrutům se říká meandry. Klikatý potok teče " +
      "pomaleji, a krajina proto déle udrží vodu. Les, který se při povodních zaplavuje, " +
      "se jmenuje lužní les.",
    ukol: "Hoďte do vody list a pozorujte, kam ho proud odnese. Kde teče voda rychleji, v zákrutě, nebo na rovném úseku?",
    fotoDriv: { soubor: "fotky/08-driv.jpg", popisek: "Mapka č. 1 – hranice rezervace a koryto Hvozdnice" },
    fotoDnes: { soubor: "fotky/08-dnes.jpg", popisek: "Meandry dnes (letecký snímek Mapy.cz)" },
  },
  {
    cislo: 9,
    nazev: "Štáblovický mlýn",
    kde: "Konec trasy (volitelné stanoviště)",
    kategorie: "Úvod",
    poloha: [49.9012, 17.824],
    text: "Dřív se tu voda z potoka využívala k pohonu mlýna, který mlel mouku.",
    ukol: "Najděte, kudy k mlýnu tekla voda.",
    fotoDriv: { soubor: "fotky/09-driv.jpg", popisek: "Okolí Štáblovického mlýna a Slavkovského rybníka na staré mapě" },
    fotoDnes: { soubor: "fotky/09-dnes.jpg", popisek: "Štáblovický mlýn dnes" },
  },
];
