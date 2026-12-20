# Štýl 3: Pastelový karusel — výzor obrázkov a prompty

Rozbor vychádza z 5 snímok, ktoré ste nahrali (prehľad skupín liekov na tlak, detail ACE inhibítorov, ARB, betablokátorov a snímka o mechanizme inhalačného kortikoidu). Celé tieto snímky sú takmer isto **vygenerované naraz AI generátorom obrázkov** (štýl a písmo zodpovedajú modelom typu ChatGPT/GPT-image). Preto je najúčinnejšie generovať **celú snímku jedným promptom** (§3) a šablónu `template-karusel.html` použiť iba vtedy, keď chcete mať text úplne pod kontrolou.

---

## 1. Ako vyzerajú obrázky

### Celkový dojem
- **Roztomilá „sticker“ ilustrácia** pre deti, ale na odbornú tému. Všetko má tvár.
- **Pastelové, mliečne farby**, žiadna sýta ani neónová farba okrem malých akcentov (červená šípka ↑, značka zákazu).
- **Mäkké tieňovanie** ako farbičky alebo digitálny akvarel: jemný prechod svetlejšia–tmavšia na objeme, mierna zrnitosť, žiadne tvrdé tiene.
- **Obrys:** tenký až stredný, **tmavý hnedofialový** (nie čisto čierny), mierne nerovnomerný ako perom.
- Pod postavami **plochý oválny tieň** v tóne panela.

### Postavy (vždy kawaii)
| Prvok | Ako vyzerá |
|---|---|
| Oči | Čierne bodky alebo ovály s malým bielym odleskom; pri emócii „> <“ alebo oblúčiky (^ ^) |
| Ústa | Malý oblúčik, otvorené „D“ pri nadšení, vlnovka pri nevoľnosti |
| Líčka | Ružové ovály vždy |
| Obočie | Iba pri „hrdinovi“: šikmé, odhodlané/nahnevané |
| Končatiny | Krátke rúčky a nôžky ako fazuľky, v **levanduľovej/fialovej** farbe pri maskotovi |

### Opakujúce sa postavy a metafory
- **Maskot lieku = kapsula-superhrdina:** biela kapsula s **levanduľovým vrchom**, fialové rúčky a nôžky, **ružovo-červený plášť**, odhodlané obočie, na bruchu názov alebo písmeno, póza: ruky v bok, päsť hore alebo ukazuje prstom.
- **Iný typ lieku = vlastný predmet s tvárou:** napr. tyrkysový inhalátor s bielym vrchom a štítkom.
- **Enzým = sivý priemyselný stroj** s komínom a obláčikom pary, štítkom navrchu a tvárou; látky idú po **bežiacom páse** ako **guličky s nahnevanými tvárami**.
- **Receptor = fialový tvar „Y“** zapustený v ružovej membráne.
- **Orgány s tvárami:** srdce (ospalé = pomalý pulz), pľúca (kašlú obláčik), oblička, cieva v priereze s krvinkami.
- **Ľudia:** čibi dieťa s veľkou hlavou, hnedé kučeravé vlasy, fialové tričko (opuch pery = angioedém, päsť pri ústach + obláčik = kašeľ).
- **Ikony stavu:** kvapka s „K⁺“ a červená šípka ↑, glukomer s výstražným trojuholníkom, cieva so žltou šípkou ↓.
- **Pred → po:** dva prierezy orgánu vedľa seba, medzi nimi **zelená obrysová šípka**, pod nimi štítky-pilulky.
- **Ochrana = štíty s krížom a tvárami**, zlo = **oranžovo-červené ostnaté guľky** s nahnevanými tvárami a čiarkami okolo.

### Kompozícia snímky
- Formát **4:5 na výšku** (1080 × 1350 px), krémovo-biele pozadie `#fbf8f3`.
- Navrchu **levanduľový titulný pruh** cez celú šírku, pod ním 3–5 **zaoblených pastelových panelov** s tenkým plným okrajom o odtieň tmavším. Poradie farieb: **ružová → maslovo žltá → svetlomodrá → mätová**, záver opäť levanduľový.
- V paneli je obrázok vždy **na jednej strane** a text na druhej. V hlavnom (vyššom) paneli je maskot + metafora cez celú šírku.
- Vpravo hore sivá pilulka s číslom snímky „3/7“ (tú pridáva Instagram aj tak — **do obrázka ju nedávajte**).

### Písmo v obrázku
- Titulky: **vysoké, úzke, hrubé ručne písané paličkové písmo**, takmer čierne.
- Text v paneloch: rovnaké úzke písmo, alebo okrúhlejšie ručne písané písmo pri vysvetľujúcich vetách.
- Kľúčové slovo: **ružová vlnovka pod ním** alebo ružový zvýrazňovač.

---

## 2. Paleta (HEX)
| Použitie | Farba |
|---|---|
| Pozadie | `#fbf8f3` |
| Text, obrysy | `#1d1530` |
| Titulný pruh | výplň `#ece3fb`, okraj `#c9b6ef` |
| Panel ružový | `#fbe4e8` / `#efbcc5` |
| Panel žltý | `#fdf3dd` / `#efd9a6` |
| Panel modrý | `#e3effb` / `#a9cdee` |
| Panel mätový | `#e7f5e4` / `#b6dcb0` |
| Akcent (podčiarknutie) | `#e0457b` |
| Maskot | biela `#ffffff`, levanduľa `#c7b3ef`, fialová `#9c7fd6`, plášť `#e5747f` |

---

## 3. Prompt na CELÚ snímku (odporúčané)

Prompt píšte **po anglicky**, ale text, ktorý má byť na obrázku, dajte **v úvodzovkách po slovensky**. Krátke texty (2–6 slov na panel) generátor napíše s diakritikou spoľahlivejšie. Po vygenerovaní **každé slovo skontrolujte**, či má správne háčiky a dĺžne.

### 3a. Snímka „detail skupiny“ (maskot + akrostich)
```
Cute educational pharmacology infographic slide, portrait 4:5, warm cream background (#fbf8f3).
Layout: a lavender rounded title banner across the top with very bold tall condensed hand-lettered text
"[A — SKUPINA]" and a white rounded pill below it reading "[-koncovka • Príklad]".
Below it, stacked full-width rounded pastel panels with thin slightly darker solid borders, small gaps between them:
1) tall pink panel: a kawaii white capsule superhero mascot with a lavender top, small purple arms and legs,
   a pink-red cape, determined eyebrows and rosy cheeks, the text "[názov]" written on its body,
   [ACTION, e.g. pushing a lever on a cute grey industrial machine labeled "[ENZÝM]" with a smokestack and puff of steam,
   small angry round red molecules riding a conveyor belt];
2) butter-yellow panel: on the left [ICON 1, e.g. a chibi kid with a swollen lip], on the right the text "[A — Bod jeden]";
3) light-blue panel: on the left [ICON 2], on the right "[C — Bod dva]";
4) mint-green panel: on the left [ICON 3], on the right "[E — Bod tri]".
Style: kawaii sticker illustration, soft colored-pencil and digital watercolor shading, gentle grain,
thin dark plum-brown outlines, every object has a cute face with dot eyes and pink cheeks, soft oval ground shadows,
pastel palette (lavender, blush pink, butter yellow, baby blue, mint), clean flat panels, lots of breathing room.
Text: tall narrow bold handwritten sans lettering in near-black, perfectly spelled exactly as given, Slovak diacritics correct.
No page counter, no logo, no watermark, no extra text.
```

### 3b. Snímka „prehľad“ (3–5 skupín)
```
Cute educational infographic slide, portrait 4:5, cream background.
Lavender rounded title banner on top with huge bold tall condensed hand-lettered text "[TITULOK]".
Below, four equal full-width rounded pastel panels (blush pink, butter yellow, baby blue, mint green), thin darker borders.
Each panel: left side two lines of bold condensed handwritten text, right side one small kawaii illustration.
Panel 1 text "[A — Skupina]" and "[-koncovka • Príklad]", illustration: [e.g. a purple round character pushing a grey machine with a face].
Panel 2 text "[B — Skupina]" / "[-koncovka • Príklad]", illustration: [e.g. a purple Y-shaped receptor blocking an angry red ball, a lavender-white capsule nearby].
Panel 3 text "[C — Skupina]" / "[-koncovka • Príklad]", illustration: [e.g. a sleepy smiling heart with little arms].
Panel 4 text "[D — Skupina]" / "[-koncovka • Príklad]", illustration: [e.g. a relaxed smiling blood vessel cross-section with red cells].
Same style rules: kawaii sticker art, soft pencil/watercolor shading, thin plum-brown outlines, faces with dot eyes and pink cheeks,
pastel palette, text spelled exactly as given with correct Slovak diacritics, no watermark, no extra text.
```

### 3c. Snímka „mechanizmus“ (text vľavo, scéna vpravo, záver)
```
Cute educational infographic slide, portrait 4:5, cream background.
Lavender title banner: bold condensed hand-lettered "[ČO TO ROBÍ]" with a wavy pink hand-drawn underline under the last word.
Three stacked rounded pastel panels, each with a short handwritten sentence on the left (rounded casual handwriting, short colored underline under it)
and a wide kawaii scene on the right:
1) pink panel "[Veta 1]" — [e.g. a teal inhaler mascot and a purple receptor character inside a cell control room, a screen shows a falling bar chart];
2) mint panel "[Veta 2]" — [e.g. three smiling blue shields with plus signs facing two angry orange spiky blobs];
3) yellow panel with a pink highlighted label "[Postupne:]" and "[menej …, menej …, lepšie …]" — [before → after: two cross-sections of an airway, green outlined arrow between, small pill labels "[Pred]" and "[Po]"].
Bottom lavender strip: the mascot giving a thumbs up next to an outlined speech bubble "[Čo to robí. Čo to nerobí.]".
Style: kawaii sticker illustration, soft colored-pencil shading, thin plum-brown outlines, cute faces, pastel palette,
text spelled exactly as given with correct Slovak diacritics, no watermark, no extra text.
```

---

## 4. Prompty na JEDNOTLIVÉ obrázky (do šablóny, bez textu)

Použite ich so šablónou `template-karusel.html`, keď chcete text písať sami (100 % správna diakritika).

**Spoločný „štýlový chvost“** — pridajte na koniec každého promptu:
```
kawaii sticker illustration, soft colored-pencil and digital watercolor shading, subtle grain,
thin dark plum-brown outline, cute face with dot eyes and pink cheeks, soft flat oval shadow underneath,
pastel palette (lavender, blush pink, butter yellow, baby blue, mint), isolated on plain cream background #fbf8f3.
Negative: no text, no letters, no labels, no numbers, no frame, no harsh shadows, no photorealism.
```

| Čo potrebujete | Začiatok promptu (+ štýlový chvost) | Pomer |
|---|---|---|
| Maskot lieku | `a white capsule superhero mascot with a lavender top, small purple arms and legs, pink-red cape, determined eyebrows, hands on hips, a blank white area on its body for a label,` | 3:4 |
| Enzým/stroj | `a cute grey industrial machine with a smokestack and puff of steam, a blank label plate on top, a smiling face, a conveyor belt with small angry round red molecules,` | 4:3 |
| Receptor | `a purple Y-shaped receptor character embedded in a pink membrane, blocking an angry red ball with one hand,` | 1:1 |
| Orgán | `a [heart / pair of lungs / kidney / blood vessel cross-section] with a [sleepy / coughing / happy] face and tiny arms,` | 1:1 |
| Pacient | `a chibi child with curly brown hair and a purple t-shirt, [symptom, e.g. coughing into a fist with a small white puff],` | 1:1 |
| Ikona stavu | `a pink blood drop with an angry face next to a bold red up arrow,` / `a purple glucometer with a yellow warning triangle,` | 1:1 |
| Pred → po | `two cross-sections of an airway side by side, left inflamed and narrow with yellow mucus, right open and calm, a green outlined arrow between,` | 5:2 |
| Ochrana vs. zlo | `three smiling blue shields with white plus signs standing proudly facing two angry orange spiky blobs,` | 2:1 |

---

## 5. Tipy na konzistentnosť
1. **Opíšte maskota vždy rovnakými slovami** (skopírujte celú vetu). Ak generátor podporuje referenčný obrázok, priložte prvý vydarený obrázok maskota.
2. Generujte celý karusel v **jednom rozhovore** s generátorom a pýtajte si „next slide in the same style“.
3. **Jedna myšlienka na panel, max. 6 slov.** Čím menej textu, tým menej chýb v písmenách.
4. Kontrolujte diakritiku (č, ď, ľ, ň, š, ť, ž, ô, ä, dĺžne). Chybné slovo prepíšte cez šablónu alebo v editore (Canva, Photopea).
5. Prvá snímka karuselu: veľký titulok + maskot; posledná: zhrnutie v bubline maskota.

---

## 6. Šablóna `template-karusel.html`
Obsahuje všetky 3 typy snímok (prehľad, detail skupiny, mechanizmus) vo formáte 1080 × 1350 px, slovenský zástupný text a miesta na obrázky. Na Instagram exportujte každú snímku cez Chrome DevTools → „Capture node screenshot“ na prvku `.slide`, alebo všetky naraz do PDF cez Tlačiť.
