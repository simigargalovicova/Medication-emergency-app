# SIMAI — logo

## Čo je v priečinku

| Súbor | Na čo |
|---|---|
| `simai-logo-master.png` | Originálny render. **Hlavná značka.** Titulné slajdy, hero sekcie, profilovky, všade kde je priestor. |
| `simai-monogram.png` | Orez samotného „S" z renderu. Profilovka, avatar, watermark. |
| `simai-wordmark.png` | Orez samotného nápisu z renderu. |
| `simai-lockup-vertical.png` | Orez celej kompozície s rovnomerným okrajom. |
| `simai-lockup-horizontal.svg` | **Základný vektor.** Hlavička webu, e-mailový podpis, hlavičkový papier. |
| `simai-lockup-vertical.svg` | Štvorcové plochy — social, titulné slajdy, pečiatky. |
| `simai-wordmark.svg` | Samotný nápis, keď je „S" už niekde inde na ploche. |
| `simai-monogram-flat.svg` | Ploché „S" pre malé veľkosti. |
| `simai-monogram-mono.svg` | Jednofarebné „S" — razítko, výšivka, gravírovanie, jednofarebná tlač. |
| `favicon.svg` | Ikona v prehliadači. |

## Dôležité: PNG vs. SVG

3D render je **tvoj originál a ostáva hlavnou značkou.** SVG súbory sú
**monolineárna rekonštrukcia** — obkreslila som geometriu z renderu, aby si mala
niečo, čo funguje tam, kde 3D render zlyháva: pri malých veľkostiach, v jednej
farbe, vo výšivke, na pečiatke, v e-maile.

Presne takto fungujú reálne značkové systémy — expresívna verzia na reprezentáciu,
plochá na prevádzku.

**Ak máš od dizajnéra pravý vektorový súbor loga, nahraď ním tieto SVG.** Budú
presnejšie než moja rekonštrukcia.

Pri obkresľovaní som zachovala detail, ktorý je ľahké stratiť:
**písmeno „A" nemá priečku.** Je to len dva ťahy zbiehajúce sa do hrotu. Vďaka
tomu wordmark vyzerá modernejšie a je to jedna z vecí, podľa ktorých je značka
rozpoznateľná. Keby ti niekto raz prepisoval logo do bežného fontu, priečka sa
tam vráti — a značka stratí tvár.

## Ochranná zóna

Okolo loga nechaj zo všetkých štyroch strán voľný priestor **rovný výške písmena
„S" vo wordmarku.** Nič doň nevstupuje — text, obrázok, okraj, ani hrana stránky.

V CSS na to je trieda `.logo-zona` (`brand/brand.css`). Používaj ju namiesto
odsadenia od oka.

## Minimálne veľkosti

| Variant | Digitálne | Tlač |
|---|---|---|
| Horizontálny lockup | 120 px šírka | 30 mm |
| Vertikálny lockup | 96 px šírka | 24 mm |
| Monogram | 24 px | 8 mm |
| Favicon | 16 px | — |

Pod tieto hodnoty nejdi. Ak je menej miesta, použi monogram namiesto lockupu —
nezmenšuj lockup.

## Na akom podklade

Značka je navrhnutá na **takmer čierne plátno.** Vychádza z toho aj to, prečo
funguje: sklo potrebuje tmu, aby bolo vidieť odlesk.

- ✓ Obsidián `#050609` a čokoľvek tmavšie než `#1A1A1A`
- ✓ Piesok `#ECE3DE` — ale **iba s `simai-monogram-mono.svg`**, nie s renderom
- ✗ Stredne tmavé podklady (`#333`–`#999`) — značka sa v nich stratí
- ✗ Fotografie s rušným pozadím
- ✗ Farebné plochy, ktoré nie sú z palety

Ak logo musí ísť na fotku, polož pod neho tmavý obdĺžnik alebo gradient — nie
tieň okolo písmen.

## Poznámka k `currentColor`

`simai-monogram-mono.svg` dedí farbu z okolitého textu. To ale funguje **len
keď je SVG vložené priamo do HTML** (`<svg>…</svg>` v kóde stránky).

Ak ho vložíš cez `<img src="…">`, farba sa nezdedí a vykreslí sa **čierne**.
Na tmavom podklade tým pádom zmizne. V takom prípade si sprav kópiu súboru
a nahraď v nej `currentColor` konkrétnou hodnotou.

## Čo s logom nikdy nerobiť

1. **Neprefarbuj ho.** Ani „len pre túto jednu kampaň".
2. **Nenaťahuj a neotáčaj.** Mierka vždy proporčne.
3. **Nepridávaj tieň, žiaru ani obrys.** Značka má vlastné svetlo — každý ďalší
   efekt ju zašpiní.
4. **Nerozdeľuj lockup.** Pomer „S" k nápisu a medzera medzi nimi sú dané.
5. **Neprepisuj nápis bežným fontom.** Stratíš prestrkanie aj „A" bez priečky.
6. **Nevkladaj ho do rámčeka ani do bubliny.**
7. **Nepoužívaj render na svetlom podklade.** Na to je jednofarebná verzia.
