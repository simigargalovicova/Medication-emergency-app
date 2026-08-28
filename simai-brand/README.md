# SIMAI — značková identita

Živé súbory, nie PDF. Všetko sa dá otvoriť v prehliadači a kopírovať priamo do práce.

## Kde začať

Otvor **`brandbook/index.html`** — to je hlavný dokument. Positioning, tón hlasu,
farby, typografia, pravidlá loga, do's & don'ts.

## Čo je kde

| Priečinok | Čo obsahuje |
|---|---|
| `brand/` | `tokens.css` — všetky farby, písma a rozmery na jednom mieste. `brand.css` — hotové komponenty. `contrast-check.mjs` — kontrola prístupnosti. |
| `logo/` | Master render, orezy a vektorové varianty. Pravidlá použitia v `logo/README.md`. |
| `brandbook/` | Brand book. |
| `canvas/` | Landing page (desktop + mobil) a social šablóny ako zdrojové `.dc.html` súbory pre dizajnové plátno. |

## Farby nie sú vymyslené

Sú namerané priamo z tvojho loga — z telesných tónov materiálov, nie z odleskov.
Obsidián `#050609`, Šampanské `#AB9D95`, Sklo `#4D5874`, Signál `#505FF8`.

Keď paletu zmeníš, spusti kontrolu:

```bash
node simai-brand/brand/contrast-check.mjs
```

Otestuje 22 farebných párov proti WCAG 2.1 a povie ti, čo prestalo vyhovovať.
Dva problémy už odhalila počas návrhu — preto je slabý text vo svetlom režime
tmavší, než by človek od oka zvolil, a preto má fokusový prstenec vlastnú farbu.

## Jedno pravidlo, ktoré sa ľahko poruší

**Signál `#505FF8` nepatrí na malý text.** Na tmavom pozadí má kontrast 4.18:1 —
stačí to na tlačidlá a veľké nadpisy, ale nie na bežný text. Na odkazy a malý
akcentový text používaj Signál jasný `#6C81FF`.

## Čo si ešte doplniť

- **Ceny** — stránka bez ceny odrádza viac ľudí, než odradí samotná cena.
- **Referencie** — s konkrétnym číslom, nie „skvelá spolupráca".
- **Text o sebe** — najčítanejší odsek na celej stránke.
- **Fotky** — reálne, tmavé, jeden zdroj svetla. Žiadne stock roboty.
- **Pravý vektor loga** od dizajnéra, ak ho máš — nahradí moju rekonštrukciu SVG.

Všetky takéto miesta sú v súboroch označené `[doplniť]`.
