# Študijná strana v štýle omaľovánky: štýlový sprievodca

Tento sprievodca vychádza zo vzorových strán na webe: `top-01`, `top-03`, `top-06`, čitateľom vyfarbenej `page-5` a obsahu v `page-6`. Opisuje iba vizuálny systém. Nepreberá žiadny text, názvy ani kresby zo vzoriek.

> **Pozor: web ukazuje štyri rôzne vizuálne štýly, nie jeden.**
> | Vzorka | Štýl | Omaľovánka? |
> |---|---|---|
> | `top-01/03/06`, `page-5`, `page-6` | **Pracovný zošit „Top 200“**: čierna kresba líniami, obrysové písmo, bodkované a čiarkované rámčeky | **Áno — tento sprievodca** |
> | `hy-01…11` | Farebná pastelová karta s AI ilustráciou, 3 farebné panely s tipmi + pruh „memory hook“ | Nie (už vyfarbené) |
> | `card-*` | Pozadie milimetrového papiera, render produktu v strede, mätové štítky s hranatými odkazovými čiarami | Nie |
> | `byg-*` | Časopisecký akvarel, pätkový nadpis, 4 očíslované kvadranty okolo realistickej ilustrácie | Nie |
>
> Vaše zadanie (kresba líniami, biele plochy na vyfarbenie, mnemotechnická kotva) zodpovedá iba prvému riadku. Ostatné tri štýly sú stručne opísané v prílohe.

Všetky rozmery som odmeral na náhľadoch 640 × 829 px strany US Letter (asi 75 px na palec), takže berte ich s toleranciou ±10 %.

---

## 1. Architektúra strany a mriežka

| Vlastnosť | Špecifikácia |
|---|---|
| Formát | **US Letter na výšku, 8,5 × 11 palca** (21,6 × 27,9 cm). Pomer vzorky 640:829 = 0,772, čo je Letter. Tlačený zošit s lepenou väzbou. Pre tlač na Slovensku je bližší formát A4; postup je v §5. |
| Pozadie | Čisto biely papier. Bez tónu, textúry aj mriežky. |
| Okraje | Asi 1,4 cm hore, 1,5 cm po stranách a 1,65 cm dole. Číslo strany je vo vonkajšom dolnom rohu, asi 0,8 cm od okrajov. |
| Hlavička a päta | **Žiadne.** Nie je tam záhlavie, farebný pruh ani čiara v päte, iba obyčajné číslo strany v bežnej hrúbke, asi 12 pt. |
| Mriežka | Voľná **asymetrická dvojstĺpcová mriežka** v cik-caku: ťažší blok sa v každom riadku strieda vľavo a vpravo. Stĺpce sú hore asi 42/58 a v strede asi 56/44. Spodný blok ide cez celú šírku. |
| Voľné miesto | Veľkorysé. Asi 20–25 % strany ostáva prázdnych a ilustrácia „pláva“ bez rámu. |

### Rozloženie A: strana skupiny (`top-03` SSRI, `top-06` ACE inhibítory)

```
┌─────────────────────────────────────────────┐
│ [■ PILULKA ■]           Značka IBA          │  RIADOK 1  (~30 %)
│  NÁZOV ZOZNAMU          Skupina: …          │
│ ┌┈┈┈┈┈┈┈┈┈┈┈┈┈┐       ┌┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┐    │  bodkované rámčeky
│ ┊ Obrys. názov┊       ┊ POUŽITIE: …    ┊    │
│ ┊ Obrys. názov┊       └┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┘    │
│ ┊ …           ┊        Poznámka: … ↗ šípka  │
│ └┈┈┈┈┈┈┈┈┈┈┈┈┈┘                             │
├─────────────────────────────────────────────┤
│                         ┌┈┈┈┈┈┈┈┈┈┈┐        │  RIADOK 2  (~40 %)
│   HLAVNÁ ILUSTRÁCIA     ┊  TÉMA    ┊        │
│   METAFORY              ┊Pomysli na┊  ← mnemotechnická kotva
│   (bez rámu, ~55 % š.)  ┊ PREDMET  ┊        │
│                         └┈┈┈┈┈┈┈┈┈┈┘        │
│                         • odrážka analógie  │
│                         • odrážka analógie  │
├─────────────────────────────────────────────┤
│           MECHANIZMUS ÚČINKU: (obrysové)    │  RIADOK 3  (~25 %)
│ ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐   │  čiarkovaný rámček
│   centrovaný odsek o mechanizme             │
│           ZJEDNODUŠENE (obrysové)           │
│   ZNÍŽENÉ x      ━━━▶      ZVÝŠENÉ y        │
│ └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘   │
│ 32                                          │
└─────────────────────────────────────────────┘
```
Strana ACE inhibítorov toto rozloženie zrkadlí: mechanizmus hore vpravo, hlavná ilustrácia dole vľavo, kotva v strede vpravo. **Riadky si môžu vymeniť poradie**, ale striedanie ťažiska vľavo a vpravo ostáva.

### Rozloženie B: strana jednej témy (`top-01` Levodopa)

Dva stĺpce, asi 52/48, oddelené **plnými vodorovnými čiarami** hrúbky asi 1,5 pt pod každým blokom. Poradie čítania:

1. **Ľavý stĺpec:** malý štítok verzálkami, veľký hrubý názov, šípka, bodkovaný odznak s iným názvom, malé ilustrácie postavičiek, akrostich na oblúku, čiara, potom nadpis **UPOZORNENIA:** a rámček s bodkovaným ľavým a spodným okrajom.
2. **Pravý stĺpec:** akrostich na oblúku, hlavná postava, čiara, čierna záložka s tipom, rámček s **plným okrajom** s kľúčovými bodmi, potom „MYSLI NA“ s obrovskými obrysovými písmenami, čierna pilulka PRECVIČ SI s ručne kreslenou šípkou a čiarkovaný rámček na doplnenie.

### Vertikálny tok čítania (obe rozloženia)

**Identita** (čo to je) → **kotva** (obrázok a pomôcka na zapamätanie) → **význam** (mechanizmus alebo použitie) → **zjednodušene** (jedna príčinná šípka) → **nebezpečenstvo** (upozornenie) → **aktívne vybavovanie** (prázdne riadky na precvičenie).

---

## 2. Typografia a hierarchia

Vzorky používajú štyri typografické „hlasy“ a **žiadnu farbu**. Hierarchiu tvorí len hrúbka, obrysy a rámčeky.

| Rola | Vzhľad vo vzorkách | Bezplatná náhrada (so slovenskou diakritikou) | Veľkosť (tlač) | Písmená |
|---|---|---|---|---|
| **Hrubé titulkové**: názov témy, riadky kotvy, text pilulky | Extra hrubé, zaoblené, mierne zúžené, plne čierne | Baloo 2 ExtraBold (800) | 26–36 pt | Prvé veľké (názvy) / VERZÁLKY (kotva, pilulka) |
| **Obrysové titulkové**: názvy v zozname, slovo „Pomysli na“, odznak | Zaoblený **dutý obrys** s bielou výplňou na vyfarbenie | Baloo 2 800 + `-webkit-text-stroke` | 22–30 pt | Prvé veľké |
| **Nadpis sekcie**: MECHANIZMUS, POUŽITIE, ZJEDNODUŠENE, UPOZORNENIA, KĽÚČOVÉ BODY | Hranaté verzálky s **dvojitým/vnútorným obrysom**, vždy s dvojbodkou na konci | Bungee Outline · Bungee Inline | 15–22 pt | VERZÁLKY + „:“ |
| **Základný text** | Zúžené humanistické bezpätkové písmo, často **do bloku**, kľúčové frázy hrubo | Fira Sans Condensed · Roboto Condensed | 9,5–11 pt, tesné riadkovanie 1,2 | Bežné vety |
| **Mikroštítky**: NÁZOV, Skupina: | Hrubé zúžené verzálky, centrované nad rámčekom | rovnaká rodina ako text, hrúbka 800 | 8,5–10 pt | VERZÁLKY |
| **Hravý riadok na oblúku** | Zaoblené bezpätkové písmo **na krivke**, kľúčové písmená zväčšené a hrubé, tvoria akrostich | Baloo 2 | 13–16 pt (kľúčové písmená +20 %) | zmiešané: VERZÁLKY tvoria pomôcku |

> Pôvodne navrhované písmo Lilita One nemá znak „č“, preto šablóna používa Baloo 2. Pri výmene písma vždy otestujte slovenské znaky: **č ď ľ ĺ ň ŕ š ť ž ô ä**.

**Pravidlá**
- Nadpisy sekcií vždy končia **dvojbodkou** a sú obrysové, nikdy plné.
- Plne čierna hrúbka patrí iba trom veciam: názvu témy, riadkom „TÉMA / PREDMET“ v kotve a textu pilulky.
- „**ZNÍŽENÉ / ZVÝŠENÉ**“ sú pevné hrubé tokeny vo verzálkách v zjednodušenom toku.
- Pilulky a odznaky sú troch druhov:
  - **čierny plný zaoblený obdĺžnik** (polomer asi 0,5 cm) s bielym hrubým textom, niekedy ohnutý do oblúkového transparentu
  - **bodkovaný lístok** okolo obrysového slova
  - **čierna záložka** s malým posunutým tieňom pre jednoriadkové tipy

---

## 3. Ilustrácie v štýle omaľovánky a farebný systém

### Paleta
| Premenná | Hodnota | Použitie |
|---|---|---|
| Papier | `#FFFFFF` | Všetko. Každá plocha vnútri obrysu ostáva biela. |
| Atrament | `#111111` (takmer čierna) | Všetky ťahy, všetky plné titulkové slová a všetky pilulky |
| Akcent | **v tlači žiadny** | Originál je tlačený 100 % čiernobielo. `page-5` ukazuje, ako čitatelia pridávajú tyrkysový, limetkový a žltý zvýrazňovač a pastelky. Premenná `--accent` v šablóne je predvolene čierna a môžete ju nastaviť na jednu farbu kategórie. |

Žiadna sivá, rastre, šrafovanie ani prechody. Farbu dodá čitateľ, takže každý uzavretý tvar je plocha na vyfarbenie.

### Hrúbky čiar (v tlačovej veľkosti)
| Prvok | Hrúbka |
|---|---|
| Vonkajší obrys ilustrácie | asi **2,5–3 pt**, rovnomerná, zaoblené konce a spoje |
| Vnútorné detaily ilustrácie (okná, nity, zuby kľúča) | asi **1,25–1,75 pt** |
| Čiary pohybu, vetra a iskričky | asi 1,5 pt, otvorené ťahy |
| Bodkované lístky | okrúhle bodky asi 2–2,5 pt |
| Čiarkované rámčeky (mechanizmus, precvičovanie) | asi 1,25 pt, dĺžka čiarky 6–8 pt |
| Plné rámčeky a vodorovné čiary | asi 1,5 pt |

### Pravidlá ilustrácií
- **Jedna hlavná metafora na stranu** premení pojem na fyzický predmet, napr. „N členov = N častí predmetu“. Zaberá asi 45–55 % šírky a 35–40 % výšky strany, **bez rámu**, voľne na bielom.
- **Kawaii zosobnenie:** predmety a orgány majú bodkové oči, malý otvorený úsmev a niekedy ovály líčok len ako obrys. Ako doplnkové ilustrácie slúžia malé maskoty (orgán s rukami a nohami, mávajúca postavička).
- **Kreslený štýl** s čistými uzavretými tvarmi, ktoré sú dosť veľké na vyfarbenie, aspoň asi 0,6 cm.
- **Doodle doplnky** okolo hlavnej ilustrácie: zakrivené čiary pohybu alebo vetra, štvorcípe iskričky a načmáraný trs trávy pod predmetom.
- **Popisy v kresbe:** vzorky vpisujú položky zoznamu na časti predmetu, napr. každá lopatka veterného mlyna nesie jeden názov hrubými verzálkami. Obrázok generujte **bez textu** a popisy pridajte ako HTML alebo vektorový text dodatočne (pozri §6).
- **Ručne kreslená šípka** je zakrivený jednoduchý ťah s otvorenou hlavičkou. Spája obrázok s rámčekom alebo pilulku „PRECVIČ SI“ s prázdnymi riadkami.
- **Prepojenie metafory:** odrážky vedľa ilustrácie musia paralelu povedať výslovne (počet, funkcia a spoločná fráza), aby obrázok aj slová ukazovali na tú istú myšlienku.

---

## 4. Opakovateľné obsahové bloky

| # | Modul | Okraj / tvar | Rohy | Obsah | Počet slov |
|---|---|---|---|---|---|
| 1 | **Pilulka skupiny** | Plná čierna výplň (alebo oblúkový transparent) | polomer ~0,5 cm | Skrátený názov skupiny, biele hrubé písmo | 1–3 slová |
| 2 | **Lístok so zoznamom** | Bodkovaný 2,2 pt, štítok centrovaný nad ním | Hranaté | Jeden obrysový názov na riadok | 2–6 položiek |
| 3 | **Značka + riadok skupiny** | Žiadny. Malý centrovaný text pod hrubou značkou. | — | „Skupina: kategória – celý názov“ | ≤ 10 slov |
| 4 | **Rámček POUŽITIE** | Bodkovaný, obrysový nadpis vľavo, centrovaný text vpravo | Hranaté | Hlavné použitie | ≤ 12 slov |
| 5 | **Poznámka** | Žiadny. Podčiarknuté hrubé „Poznámka:“ a zakrivená šípka na okraji. | — | Výnimka alebo nuansa | 30–50 slov |
| 6 | **Mnemotechnická kotva** | Bodkovaný lístok, 3 riadky nad sebou: **PLNÉ VERZÁLKY / obrysové „Pomysli na“ / PLNÉ VERZÁLKY** | Hranaté | `[TÉMA] Pomysli na [PREDMET]` | 3 riadky, 1–2 slová |
| 7 | **Odrážky s analógiou** | Obyčajné okrúhle odrážky, hrubé kľúčové frázy | — | Paralela v počte, vo funkcii, „prečo to sedí“ | 2–3 odrážky × 20–40 slov |
| 8 | **Rámček mechanizmu** | **Čiarkovaný** 1,25 pt. Obrysový nadpis sedí na hornej hrane, väčšinou zarovnaný vpravo. | Hranaté | Centrovaný alebo do bloku zarovnaný príčinný odsek, 2–3 hrubé pojmy | 45–75 slov |
| 9 | **Zjednodušený tok** | Vnútri #8: obrysový nadpis „ZJEDNODUŠENE“, voliteľný drobný podnadpis, riadok s 3 stĺpcami | — | **ZNÍŽENÉ** príčina → hrubá plná šípka → **ZVÝŠENÉ** účinok | ≤ 6 slov na stranu |
| 10 | **Akrostich na oblúku** | Text na miernej krivke, bez rámčeka | — | Veta, ktorej zväčšené VERZÁLKY tvoria pojem | ≤ 8 slov |
| 11 | **Čierna záložka s tipom** | Plná čierna, biely text, posunutý tieň 3 pt | Hranaté | Bonusová rýmovačka alebo tip | 10–18 slov |
| 12 | **Rámček kľúčových bodov** | **Plný** 1,5 pt, obrysový nadpis | Hranaté | 4 odrážky, ktorých hrubé prvé písmeno je rovnaké | 4 × ≤ 7 slov |
| 13 | **MYSLI NA + veľké písmená** | Obrysové písmená asi 50–58 pt | — | „MYSLI NA“ + počet + písmeno, napr. „4 P“ | 2 tokeny |
| 14 | **Prázdne riadky na precvičenie** | Čierna pilulka PRECVIČ SI → zakrivená šípka → čiarkovaný rámček s linkami | Pilulka zaoblená, rámček hranatý | Jedno obrysové písmeno-nápoveda + prázdna linka na položku | 0 slov (dopĺňa študent) |
| 15 | **Rámček s upozornením** | Obrysový nadpis „UPOZORNENIA:“; rámček má **bodkovaný len ľavý a spodný okraj** | Hranaté | Hrubý úvod rizika + odsek do bloku | 45–70 slov |
| 16 | **Čiary** | Plné vodorovné 1,5 pt, na šírku stĺpca | — | Oddeľujú bloky nad sebou v rozložení B | — |

**Štýl ikon:** nepoužívajú sa sady ikon. Každá „ikona“ je súčasťou toho istého ručne kresleného jazyka línií: šípky, iskričky, malé postavičky a jednoduché obrysové schémy molekúl alebo profilu hlavy.

---

## 5. Tlačová šablóna

Pozri **`template.html`** v tomto priečinku. Otvorte ju v Chrome a zvoľte Tlačiť → „Uložiť ako PDF“, veľkosť Letter, okraje **Žiadne** a zapnutú voľbu **Grafika pozadia**.

- **Strana 1:** rozloženie A (strana skupiny). **Strana 2:** rozloženie B (strana jednej témy).
- Nahraďte každý `[ZÁSTUPNÝ TEXT V HRANATÝCH ZÁTVORKÁCH]`. Odporúčaný počet slov je v HTML komentároch pri každom bloku.
- Každé `[MIESTO NA OBRÁZOK]` je prvok `.slot`. Vložte doň `<img src="vas-obrazok.png">`. Prázdne miesta sa vytlačia neviditeľne.
- Písma, hrúbky a voliteľnú farbu akcentu meníte v premenných `:root`.
- **Pre formát A4:** v CSS zmeňte `8.5in 11in` na `210mm 297mm` v `@page` aj vo `.page`.
- `template-preview.pdf` ukazuje, ako sa vytlačí prázdna šablóna.

---

## 6. Šablóna promptu na AI ilustrácie

Generátory obrázkov zvyčajne lepšie rozumejú angličtine, preto je nižšie slovenská verzia (na pochopenie a úpravy) aj anglická verzia (na kopírovanie do generátora).

**Vzorec (slovensky)**

```
[METAFORA – PREDMET], [ČINNOSŤ/PÓZA], [N POČÍTATEĽNÝCH ČASTÍ, ak metafora kóduje počet],
roztomilé kawaii zosobnenie s jednoduchými bodkovými očami a malým úsmevom,
čiernobiela strana z omaľovánky, čisté hrubé rovnomerné čierne obrysy (hrubý vonkajší obrys,
tenšie vnútorné detaily), uzavreté tvary s veľkými prázdnymi bielymi plochami na vyfarbenie,
kreslená vektorová kresba líniami, niekoľko jednoduchých čiar pohybu a štvorcípych iskričiek okolo,
[VOLITEĽNÁ ZEM: malý načmáraný trs trávy pod predmetom],
jedna centrovaná ilustrácia na čisto bielom pozadí, bez rámu, bez okraja.
Negatívne: žiadny text, žiadne písmená, žiadne čísla, žiadne popisy, žiadne slová, žiadny vodoznak,
žiadne tieňovanie, žiadna sivá, žiadne prechody, žiadne šrafovanie, žiadna farebná výplň,
žiadna scéna v pozadí, žiadne tiene, žiadny fotorealizmus, žiadne roztrasené alebo prerušované čiary.
Pomer strán: [1:1 pre hlavnú ilustráciu strany skupiny | 4:3 pre bočné ilustrácie | 3:4 pre vysoké postavy].
```

**Vzorec (anglicky, na kopírovanie)**

```
[SUBJECT METAPHOR], [ACTION/POSE], [N COUNTABLE PARTS if the metaphor encodes a count],
cute kawaii personification with simple dot eyes and a small smile,
black and white coloring book page, clean bold uniform black outlines (thick outer contour,
thinner interior details), closed shapes with large empty white areas ready to color,
cartoon vector line art, a few simple motion lines and 4-point sparkle doodles around it,
[OPTIONAL GROUND: small scribbled grass tuft at the base],
single centered spot illustration on a pure white background, no frame, no border.
Negative: no text, no letters, no numbers, no labels, no words, no watermark, no shading,
no gray, no gradients, no hatching, no cross-hatching, no color fill, no background scene,
no shadows, no photorealism, no sketchy or broken lines.
Aspect ratio: [1:1 | 4:3 | 3:4].
```

**Čo doplniť**
- `[METAFORA – PREDMET]` je konkrétny predmet alebo postava, ktorej *stavba* alebo *činnosť* zrkadlí pojem. Príklady: maják so 4 lúčmi pre 4 členov skupiny, vyhadzovač blokujúci dvere pre blokátor, špongia nasávajúca vodu pre niečo, čo vstrebáva.
- `[ČINNOSŤ/PÓZA]` má byť jedno zrozumiteľné sloveso: blokuje, drží, pumpuje, odomyká, šplhá.
- `[N POČÍTATEĽNÝCH ČASTÍ]`: ak záleží na počte, napíšte „presne 4 rovnaké lopatky, rovnomerne rozmiestnené, každá s prázdnou plochou na popis“. Popisy potom vpíšete sami v HTML.

**Príklad (pôvodný, nie zo vzoriek)**
> SK: Priateľský kreslený maják s presne štyrmi širokými svetelnými lúčmi rozloženými do vejára, každý lúč je dlhý prázdny obdĺžnik, pri päte sa vlnia vlny, na veži roztomilá kawaii tvár s bodkovými očami a malým úsmevom, čiernobiela strana z omaľovánky, čisté hrubé rovnomerné čierne obrysy, hrubý vonkajší obrys a tenšie vnútorné detaily, veľké prázdne biele plochy na vyfarbenie, jednoduché vlny a iskričky, jedna centrovaná ilustrácia na čisto bielom pozadí, bez rámu. Negatívne: žiadny text, písmená, čísla, tieňovanie, sivá, prechody, šrafovanie ani farba. Pomer strán 1:1.
>
> EN: A friendly cartoon lighthouse with exactly four wide light beams fanning out, each beam a long blank rectangle, waves curling at its base, cute kawaii face on the tower with dot eyes and a small smile, black and white coloring book page, clean bold uniform black outlines, thick outer contour and thinner interior details, large empty white areas ready to color, simple wave and sparkle doodles, single centered spot illustration on pure white background, no frame. Negative: no text, no letters, no numbers, no shading, no gray, no gradients, no hatching, no color. Aspect ratio 1:1.

**Úprava po vygenerovaní:** obrázok prahujte na čisto čiernu a bielu (bez sivých okrajov z vyhladzovania) a exportujte ako PNG alebo SVG v 300 dpi pre danú veľkosť miesta. Hlavné miesto má asi 10,4 × 10,2 cm, teda asi 1230 × 1200 px.

---

## Príloha: ostatné tri štýly na webe (nie omaľovánky)

- **`hy-*` pastelové vizuálne karty** (≈ 2:3): navrchu malý riadok série vo verzálkach, obrovský hrubý zaoblený nadpis, pod ním pastelová pilulka s podnadpisom. Nižšie široká farebná roztomilá ilustrácia s ručne písanými popiskami a šípkami, jedna súhrnná veta, **tri rovnaké tónované panely** (ružový, mätový, maslovo žltý), každý s ikonou, nadpisom vo verzálkach a 2–3 riadkami, a pruh cez celú šírku v levanduľovej farbe s ikonou a pilulkou „memory hook“. V päte drobné upozornenie a zdroj.
- **`card-*` karty na milimetrovom papieri** (štvorec): svetlosivý milimetrový papier, obrovský čierny zúžený bezpätkový nadpis s mätovou pilulkou podnadpisu, jeden lesklý render predmetu v strede a mätové štítky s hranatými odkazovými čiarami, ktoré vypisujú položky v dvoch stĺpcoch po stranách. V pravom dolnom rohu čierna záložka.
- **`byg-*` časopisecké strany s prípadmi** (2:3): tenký riadok s rubrikou a čiara navrchu, veľký pätkový nadpis a pätkový podnadpis, **štyri očíslované karty v kvadrantoch** (01–04, každá vlastnou farbou: tyrkysová, okrová, červená, modrá) s tónovanými pruhmi nadpisov okolo akvarelovej ilustrácie v strede, spojené tenkými farebnými čiarami s bodkou na konci. V tenkej päte upozornenie a číslo strany.

---

# Štýl 2: Kroková infografika „komiksový pás“ (podľa vašich nahraných vzoriek)

Tento štýl vychádza z dvoch infografík, ktoré ste nahrali (krokový reťazec o krvných doštičkách a o účinku lieku). Je **plnofarebný**, nie omaľovánka. Šablóna: **`template-kroky.html`**.

## 1. Architektúra
| Vlastnosť | Špecifikácia |
|---|---|
| Formát | **2:3 na výšku**, 1024 × 1536 px vo vzorke → šablóna 1080 × 1620 px (Instagram ho zobrazí orezaný na 4:5 v mriežke, celý po otvorení) |
| Okraje | Hore ~8 % a dole ~6 % bieleho miesta; po bokoch iba ~1,5 %, panely idú takmer od okraja po okraj |
| Štruktúra | **3–4 panely nad sebou** s rovnakou výškou, medzi nimi ~4 % medzera s bodkovanou šípkou nadol |
| Panel | Rozdelený na **text vľavo (~41 %)** a **obrázok vpravo (~59 %)**. Posledný panel môže mať scénu cez celú šírku v spodnej polovici (napr. cieva) |
| Tok čítania | Zhora nadol ako komiks: **situácia → signál → reakcia → výsledok**, alebo pri lieku **liek koná → cieľ je zablokovaný → menej produktu** |

## 2. Farby
| Prvok | Výplň | Čiarkovaný okraj |
|---|---|---|
| Panel 1 | ružová `#fde3ec` | `#f08cab` |
| Panel 2 | maslovo žltá `#fdf3c8` | `#f2c94c` |
| Panel 3 | svetlozelená `#e6f7d6` | `#9bd77b` |
| Panel 4 / posledný | svetlomodrá `#dcedfb` | `#7dbdeb` |

- Poradie farieb je pevné (ružová → žltá → zelená → modrá). Pri 3 paneloch sa zelená vynecháva a posledný panel je vždy modrý („výsledok“).
- Text a šípky: tmavomodrá `#1f2a44`. Obrysy bublín: tmavočervenohnedá `#7a2e2e`.
- Zvýrazňovač za kľúčovým slovom: žltá `#ffe27a` alebo ružová `#f8c6d3`, tvar zaoblenej pilulky. Striedajte ich, napr. žltá pre dej, ružová pre látku alebo cieľ.
- Pokles alebo zákaz: červená `#d0312d` (šípka ↓, krížik ✕, dopravná značka zákazu).

## 3. Typografia
- **Jedno písmo**: zaoblené ručne písané bezpätkové písmo (šablóna: **Mali 600**, má celú slovenskú diakritiku).
- Text panelu: ~46 px pri šírke 1080, riadkovanie 1,2, zarovnaný vľavo, 2–4 riadky.
- **Jedna veta na panel, 4–8 slov, končí bodkou.** Práve jedno slovo alebo fráza je zvýraznená.
- Bubliny: 30–36 px, tučné, 1–3 slová; látky v oblačnej bubline VERZÁLKAMI.

## 4. Ilustrácie
- **Kawaii postavičky** s bodkovými očami, ružovými líčkami, malými rukami a nohami a jemným eliptickým tieňom pod sebou.
- Technika: mäkké farbičky alebo fixky, tenký teplý hnedočervený obrys, jemná textúra, žiadne tvrdé tiene.
- **Ten istý hrdina vo všetkých paneloch** (napr. bunka), mení sa iba jeho emócia: zmätený (?) → nadšený → spokojný → smutný.
- **Liek ako superhrdina**: guľatá tabletka s plášťom, prísnym obočím a čiarami pohybu.
- **Metafory**: megafón = signál, dvere so štítkom = enzým alebo receptor, prečiarknutý megafón = signál zablokovaný, kopa postavičiek = zhluk.
- Doplnky: krátke žlté čiarky „energie“, čiary pohybu, otázniky a výkričníky.

## 5. Šablóna `template-kroky.html`
- **Variant 1:** 4 kroky (príčinný reťazec). **Variant 2:** 3 kroky (zásah lieku).
- Text panelu prepíšete priamo v HTML a kľúčové slovo obalíte `<span class="hl y">` (žltá) alebo `<span class="hl p">` (ružová).
- Obrázok vložíte do `.slot` ako `<img src="...">`. Bubliny (`.bubble.talk`, `.bubble.cloud`, `.bubble.label`) sú v HTML, takže **text v nich bude vždy správne po slovensky**. AI generátory často kazia diakritiku. Polohu bubliny meníte v jej `style` (left/right/top, width/height).
- Export: v Chrome Tlačiť → Uložiť ako PDF (okraje Žiadne, Grafika pozadia zapnutá), alebo v DevTools „Capture node screenshot“ na prvku `.canvas` pre PNG na Instagram.

## 6. Prompt na AI obrázky do panelov

**Slovensky (na pochopenie a úpravy)**
```
[POSTAVA, napr. roztomilá ružová ostnatá bunka] [ČINNOSŤ, napr. kričí do megafónu], [EMÓCIA],
kawaii štýl, bodkové oči, ružové líčka, malé ruky a nohy, jemný eliptický tieň pod postavou,
detská knižná ilustrácia, mäkké farbičky a fixky, tenký teplý hnedočervený obrys, pastelové farby,
krátke žlté čiarky energie a čiary pohybu okolo, izolované na čisto bielom pozadí.
Negatívne: žiadny text, žiadne písmená, žiadne bubliny, žiadne pozadie, žiadny rám, žiadny fotorealizmus.
Pomer strán 4:3.
```

**Anglicky (na kopírovanie do generátora)**
```
[CHARACTER, e.g. a cute pink spiky round cell] [ACTION, e.g. shouting into a megaphone], [EMOTION],
kawaii style, dot eyes, rosy cheeks, tiny arms and legs, soft oval shadow under the character,
children's book illustration, soft colored pencil and marker texture, thin warm reddish-brown outline,
pastel colors, short yellow energy strokes and motion lines around it, isolated on a pure white background.
Negative: no text, no letters, no speech bubbles, no background, no frame, no photorealism.
Aspect ratio 4:3.
```
- Pre scénu v poslednom paneli: pomer strán **5:2**, „cross-section of a [ORGÁN/CIEVA] spanning the full width, same style“.
- Aby bol hrdina v každom paneli rovnaký, opíšte ho vždy rovnakými slovami. Ak to generátor umožňuje, použite rovnaký seed alebo referenčný obrázok.

## 7. Spojenie s omaľovánkou (voliteľné)
Rovnaké rozloženie panelov funguje aj ako omaľovánka: v `:root` nastavte všetky `--*-bg` na `#ffffff`, okraje na `#111111`, zvýrazňovače vypnite (`--hl-yel` a `--hl-pink` na `transparent`) a obrázky generujte promptom zo štýlu 1 (§6).
