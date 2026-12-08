# Mapová aplikace – Naučná stezka Hvozdnice

Jednoduchá webová stránka s mapou pro žáky 1. stupně ZŠ Slavkov.
Děti ji otevřou načtením QR kódu, nic neinstalují a nikam se nepřihlašují.

## Co je ve složce

| Soubor | K čemu je |
|---|---|
| `index.html` | samotná stránka (neměň) |
| `aplikace.js` | jak stránka funguje (neměň) |
| `styl.css` | vzhled: barvy, písmo (měnit můžeš, když chceš) |
| **`stanoviste.js`** | **texty, úkoly, polohy a fotky – tady děláš všechny změny** |
| `fotky/` | fotky ke stanovištím |

## 1. Vyzkoušení na počítači
Dvakrát klikni na `index.html` a stránka se otevře v prohlížeči. Je potřeba internet, protože z něj se načítá mapa.

## 2. Polohy stanovišť
Kolečka stojí u **skutečných tabulí naučné stezky**. Jejich polohy jsou převzaté
z OpenStreetMap (tabule č. 1–9 a 14). Při návštěvě v terénu se vyplatí je zkontrolovat.
Kdyby některé kolečko nesedělo, posuneš ho takto:

1. Otevři stránku a na konec adresy v prohlížeči připiš `?upravy`, například
   `…/index.html?upravy`.
2. Přetáhni kolečko na správné místo. Ukáže se jeho poloha, například `[49.91234, 17.83012]`.
3. Klikni na **Kopírovat** a v `stanoviste.js` přepiš řádek `poloha:` u daného stanoviště.

Když v režimu úprav klikneš kamkoli do mapy, ukáže se poloha toho místa.
Podle zastávek stezky si pomoz na Mapy.cz (letecká mapa).

**Čára trasy:** zatím jen spojuje kolečka rovnou čarou. Jestli chceš, aby vedla
po skutečné cestě, naklikej v režimu úprav body podél cesty a vlož je do `TRASA = [ ... ]`,
například `const TRASA = [[49.91, 17.83], [49.909, 17.829], ...];`.

## 3. Fotky
- Staré fotky (**dřív**) jsou už připravené ve složce `fotky/`. Číslo v názvu souboru
  odpovídá číslu stanoviště (`01-driv.jpg` … `10-driv.jpg`). Pro stanoviště 2 (lužní les)
  stará fotka zatím chybí.
- Současné fotky (**dnes**) ulož jako `01-dnes.jpg`, `02-dnes.jpg` … `10-dnes.jpg`.
  Dokud chybí, aplikace ukáže šedé okénko „Fotka zatím chybí“.
- Fotky zmenši zhruba na 1200 px na delší straně, aby se dětem rychle načítaly na mobilních datech.
- U každé fotky uprav v `stanoviste.js` popisek a uveď zdroj (např. „Mapy.cz, 2024“).

## 4. Zveřejnění na internetu (GitHub Pages, zdarma)
1. Založ si účet na <https://github.com>.
2. Vpravo nahoře klikni na **+ → New repository**, pojmenuj ho např. `hvozdnice`,
   zvol **Public** a klikni na **Create repository**.
3. Klikni na **uploading an existing file** a přetáhni tam **obsah** složky
   `aplikace_hvozdnice` (všechny soubory i složku `fotky`). Potvrď **Commit changes**.
4. Jdi do **Settings → Pages**. U „Branch“ vyber `main`, dej **Save**.
5. Za chvíli tam uvidíš adresu, například `https://tvoje-jmeno.github.io/hvozdnice/`.

Když později něco změníš, nahraj upravený soubor znovu stejným způsobem (přepíše se).

## 5. QR kód
- Hotové QR kódy na stránku <https://klariiisek.github.io/hvozdnice-app/> jsou ve složce `qr/`:
  `qr_hvozdnice_k_tisku.png` (s nadpisem, na pracovní list), `qr_hvozdnice.png` a `qr_hvozdnice.svg`
  (vektorový, pro plakát).
- Adresu stránky vlož do libovolného generátoru QR kódů (např. <https://www.qr-code-generator.com>)
  a QR kód vytiskni na pracovní list.
- **Tip:** každé stanoviště může mít vlastní QR kód. Stačí na konec adresy přidat `#` a číslo,
  například `https://tvoje-jmeno.github.io/hvozdnice/#5`. Otevře se rovnou stanoviště 5.

## Co aplikace umí
- Barevná kolečka s čísly. Barva podle tématu: fialová úvod, hnědá kameny, modrá voda, zelená les.
- Po kliknutí se otevře panel s textem, úkolem a fotkami. Mezi nimi se přepíná tlačítky **Dřív / Dnes**.
- U každého stanoviště je **kvíz** se třemi odpověďmi. Špatná odpověď se přeškrtne,
  po správné se na kolečku v mapě objeví zelená fajfka.
- U stanoviště je uvedené i **číslo tabule** v terénu (stanoviště 10 = tabule č. 14 cestou zpátky).
- Tlačítka **Předchozí / Další** pro procházení stanovišť popořadě.
- Tlačítko **📍 Kde jsem?** ukáže modrou tečku na místě, kde dítě stojí. Funguje jen po zveřejnění (https)
  a když prohlížeč dostane povolení k poloze.

## Do SOČ (metodika)
Aplikace je postavená na knihovně Leaflet. Mapové podklady jsou od ČÚZK:
Základní topografická mapa a Ortofoto (letecká mapa). Jsou to otevřená data, která se smí používat zdarma.
Polohy tabulí naučné stezky jsou převzaté z OpenStreetMap. V rohu mapy je vždy uvedeno „© ČÚZK“
a to tam musí zůstat.
