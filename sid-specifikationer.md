
# Sid‑PRD (detaljer per sida)
_Datum: 2025-08-27_

> Fokus: **hur varje sida ska se ut och fungera**, inklusive sektioner, komponenter, tillstånd, valideringar och vilken process som krävs **på just den sidan**. Minimalt om övergripande arkitektur/flow.

---

## 1) Hem (`/`)
**Syfte:** Förklara värdet, visa exempel, driva “Börja gratis”.  
**Sektioner (ordning):**
1. **Hero**: Rubrik, underrad, primär CTA (Börja gratis), sekundär CTA (Prova utan konto → `/directory`). Bakgrundsillustration/exempel‑carousel.
2. **Funktioner** (kort): 4–6 kort med ikon + titel + 1 rad: Text→målarbild, Foto→målarbild, Namn/Ord, Online‑färgläggning, (Bokgenerator), Utskrift i hög kvalitet.
3. **Så funkar det**: 3 steg (Skriv prompt/Uppladdning → Generera → Ladda ned/Färglägg).
4. **Exempelgalleri**: 8–12 miniatyrer; klick öppnar **/page/[slug]** eller lightbox.
5. **Planer i korthet**: Gratis vs Premium (kort), länk till **/pricing**.
6. **Trygghet**: Citat/omdömen, “Byggt i Sverige”, GDPR‑puff, barnvänliga filter.
7. **FAQ‑teaser**: 3–4 vanliga frågor med länkar till **/faq**.
8. **Footer**: länkar (blogg, jur, kontakt).

**Komponenter:** CTA‑knappar, kortgrid, image‑carousel, testimonial‑slider, FAQ‑accordion.  
**Tillstånd:** laddas snabbt (LCP < 2.5s), fallback‑bilder för exempel.  
**Process på sidan:** inga tunga processer; endast navigations‑CTA och lightboxförhandsvisningar.  
**Validering:** inga forminmatningar här.  
**SEO:** H1, meta‑beskrivning, schema.org (WebSite), interna länkar.  

---

## 2) Katalog/Directory (`/directory`) & Kategorier (`/directory/[category]`)
**Syfte:** Bläddra bland fria/featured målarbilder.  
**Sektioner:**
- **Filterbar grid**: sökfält, kategorifilter, taggar, svårighetsgrad (Barn/Vuxen), sortering (Senaste/Populär).  
- **Kort**: miniatyr, titel, badge (Gratis/Premium), knappar: **Färglägg online**, **Detalj**.

**Detaljsida för målarbild** (`/page/[slug]`):  
- **Titel** + kort beskrivning (SEO).  
- **Förhandsbild** (zoom).  
- **Primära knappar**: Ladda ned (PNG/PDF [planstyrt]), **Färglägg online**.  
- **Taggar** (klickbara), **Relaterade** (4–6 st).  
- **Info**: upplösning, licens (plan‑beroende), kategori.

**Tillstånd:** tomt resultat (empty state), laddning, fel.  
**Process:** ingen generering; endast visning/filhämtning. Nedladdning kontrollerar plan/credits om relevant.  
**Validering:** sök & filterparametrar (sanering).  
**SEO:** List‑/Detail‑templates, breadcrumb, schema.org (CollectionPage/ImageObject).

---

## 3) AI Text‑till‑målarbild (`/ai/text`)
**Syfte:** Skapa linjegrafik från prompt.  
**Sektioner:**
- **Promptfält** (flerradig), **Stilväljare** (klassisk/tecknad/manga/mandala/tjocka linjer), **Upplösning** (A4), **Kreditinfo** (”Kostar X krediter”).  
- **Generera‑knapp** (primär).  
- **Resultatområde**: när klart, visar **Förhandsbild** + åtgärder: **Ladda ned**, **Färglägg online**, **Spara** (till profil), **Varianter x4** (drar fler krediter).  
- **Tips/Exempel**: 4–6 klickbara exempelprompter.

**Tillstånd:**  
- **Idle** (inget genererat), **Loading** (progress/spinner + köstatus), **Success**, **Fail** (med tips för förbättring).  
- **Kreditslut**: modal med **Uppgradera**/**Top‑up**.

**Process på sidan:**  
1) Användare fyller prompt + stil och trycker **Generera**.  
2) Sidan startar jobb, visar progress.  
3) Vid **Success**: render förhandsbild; aktivera åtgärdsknappar.  
4) Vid **Fail**: visa fel & erbjud “Försök igen” (ingen kreditdragn. om fail).

**Validering:** min/max längd, förbjudna ord/NSFW, rate‑limit.  
**Export:** PNG/PDF (planstyrt), ev. SVG‑knapp om tillgängligt.  
**UI‑detaljer:** tydlig kreditindikator i header/sidhuv.  

---

## 4) AI Foto‑/Ritning‑till‑målarbild (`/ai/photo`)
**Syfte:** Konvertera foto eller handritad skiss till linjeart.  
**Sektioner:**
- **Uppladdare** (drag‑&‑släpp), tillåtet: JPG/PNG, maxstorlek.  
- **Välj källa**: Foto eller Ritning (radio‑val).  
- **Kontroller**: Detaljnivå (Låg/Medel/Hög), Linjetjocklek (Tunn/Normal/Tjock), Stil (Standard/Manga/”Tjock kontur”), Bakgrund (Behåll/ta bort).  
- **Kreditinfo** + **Konvertera**.  
- **Resultat**: förhandsbild + **Ladda ned**, **Färglägg online**, **Spara**, **Finjustera** (kör om med ändrade parametrar → drar ny kredit).

**Tillstånd:** sama som text‑sidan. Förhandsvisning före/efter om möjligt.  
**Process:** uppladdning→klientvalidering→start jobb→progress→resultat.  
**Validering:** filtyp, filstorlek, min. upplösning, integritetsvarning (porträtt minderåriga).  
**Export:** PNG/PDF; SVG om kontur tillräckligt “ren”.  

---

## 5) Namn/Ord‑generator (`/ai/word-art`)
**Syfte:** Skapa dekorativ text som målarbild.  
**Sektioner:**
- **Textfält** (max 30 tecken).  
- **Stilmallar** (Block, Graffiti, Blommor, Alfabet‑ark, “Bubbelbokstäver”).  
- **Dekor‑tillägg** (valfritt): ramar, små ikoner (hjärtan/stjärnor).  
- **Kreditinfo** + **Generera**.  
- **Resultat** med **Ladda ned**, **Färglägg online**, **Spara**.

**Validering:** förbjudna tecken/ord, längd.  
**Process:** input→generering→resultat.  

---

## 6) Fler‑sidig Bok‑generator (`/ai/book`) _(premium)_
**Syfte:** Generera en sammanhängande sagobok som målarbilder (PDF).  
**Sektioner:**
- **Formulär**: Tema (dropdown), Huvudfigurens namn, Antal sidor (4–12), Kort synopsis (max 400 tecken).  
- **Stil**: samma som text‑sidan (valfritt).  
- **Kreditinfo**: “X krediter per sida” + total.  
- **Generera**.  
- **Resultat**: Lista över sidor (miniatyrer). Åtgärder: **Ladda ned PDF**, **Ladda ned enstaka sida**, **Öppna i Färgläggaren** (per sida).

**Tillstånd:** progress per sida, partiella fel (om 1 sida failar: retry‑knapp).  
**Process:** LLM skapar sid‑outline → generering per sida → sammanslagning till PDF.  
**Validering:** max sidor, innehållsfilter i synopsis, tom‑fält.  

---

## 7) Färgläggare online (`/color/[assetId]`)
**Syfte:** Digital färgläggning i webben.  
**Layout:**  
- **Canvas** (centrerad, pinch‑zoom, pan).  
- **Verktygspanel** (vänster): Pensel (storlek, opacitet), Färghink (autofill inom kontur), Pipett, Sudd, Ångra/Gör om.  
- **Palettpanel** (höger/botten): Basfärger (gratis), Utökade + Mönster/Glitter (premium).  
- **Toppbar**: Spara, Ladda ned, Visa konturer på/av (preview), Fullskärm.

**Tillstånd:**  
- **Ej inloggad**: kan färglägga, men **Spara** triggar login‑prompt.  
- **Inloggad**: kan spara flera versioner, namnge skapelsen.  
- **Prestanda**: visar FPS‑indikator (diskret) och fallbacks vid låg prestanda.

**Process:** läs in asset (linje‑lager + mask), interaktiva verktyg, spara export (PNG).  
**Validering:** assetId måste finnas och ägas av användaren om privat.  
**Export:** PNG (transparent bakgrund vitas), ev. PDF (premium).  

---

## 8) Galleri & Community (`/gallery`) _(valfritt v1)_
**Syfte:** Visa publika skapelser för inspiration.  
**Sektioner:**  
- **Filterbar grid**: Senaste/Populär, taggar, rapportera‑knapp på kort.  
- **Detaljvy**: Bild, titel, skapare (anonym alias), gilla‑räknare (om vi vill), knappar: **Färglägg denna** (skapar kopia), **Rapportera**.

**Tillstånd:** modereringsflagga; dolda tills godkända (eller efter‑moderation med auto‑filter).  
**Process:** endast visning; rapport skickar ärende till admin.  
**Validering:** inga forminput förutom rapport (orsak krävs).

---

## 9) Profil / Dashboard (`/profile`)
**Syfte:** Eget konto, historik, sparade, fakturor.  
**Sektioner (flikar):**
- **Översikt**: Plan, krediter kvar, CTA Uppgradera/Top‑up.  
- **Historik**: genererade målarbilder (kort med åtgärder: Ladda ned, Färglägg, Radera).  
- **Sparade färgläggningar**: förhandsbilder, byt namn, ladda ned.  
- **Billing**: fakturor, betalmetod, ändra/avsluta plan.  
- **Integritet**: galleri synligt/dolt, radera konto (bekräftelse).

**Tillstånd:** tomstater, laddning, fel.  
**Process:** inga tunga, men export/nedladdning per objekt.  
**Validering:** fältnamn, bekräftelser på destruktiva åtgärder.

---

## 10) Priser (`/pricing`)
**Syfte:** Konvertera till betalplan/top‑up.  
**Sektioner:**  
- **Plan‑kort** (Gratis/Standard/Premium): pris i SEK (månad/år), krediter/månad, inkludering (högupplösta filer, AI‑upscale, watermark bort, premium‑paletter, bok‑generator).  
- **FAQ‑rad** (kort).  
- **CTA**: Välj plan → checkout.

**Tillstånd:** prisväxling mån/år, markerad “Mest populär”.  
**Process:** välj plan → starta checkout.  
**Validering:** ingen på sidan; checkout hanterar betalningsfel.

---

## 11) FAQ (`/faq`)
**Syfte:** Besvara vanliga frågor.  
**Sektioner:**  
- **Sökbar accordion** (kategorier: Kom igång, Planer & krediter, Utskrift & format, Barn & säkerhet, Licens).  
- **Kontaktlänk** till support.

**Tillstånd:** ingen särskild.  
**Process:** endast läsning.  
**SEO:** FAQPage schema.

---

## 12) Blogg (`/blog`, `/blog/[slug]`)
**Syfte:** SEO & utbildning.  
**Listvy:** kort med bild, titel, utdrag, kategori, datum.  
**Detalj:** titel (H1), ingress, innehåll (MDX), relaterade inlägg, CTA till AI‑verktyg.

**Tillstånd/Process:** statiskt innehåll; delningsknappar.  
**SEO:** Article schema, författare, publiceringsdatum.

---

## 13) Autentisering (`/auth/signup`, `/auth/login`, `/auth/reset`)
**Syfte:** Skapa konto/logga in/återställ.  
**Sektioner:**  
- **Signup**: e‑post, lösenord, (Google/Apple), godkänn villkor, ev. föräldrasamtycke (checkbox + infolänk).  
- **Login**: e‑post + lösenord, “Glömt?”.  
- **Reset**: e‑postfält, bekräftelseinfo.

**Tillstånd:** felmeddelanden (oprecis e‑post, svagt lösenord), laddning.  
**Process:** skicka formulär → visa bekräftelse/ny inloggning.  
**Validering:** format/krav på lösenord, TOS/Privacy‑kryss.

---

## 14) Admin (`/admin`)
**Syfte:** Överblick och moderation.  
**Sektioner:**  
- **Översikt**: nyckeltal, senaste fel, jobbstatus.  
- **Användare**: sök, lås/öppna, tilldela krediter.  
- **Innehåll**: kategorier, featured, redigera SEO‑texter.  
- **Moderation**: kö med rapporter, åtgärdsknappar.  
- **Fakturor**: vy (read‑only), länkar till PSP.  

**Tillstånd/Process:** skyddad åtkomst, bekräftelser för destruktiva åtgärder.  
**Validering:** rollkontroller.

---

## 15) Juridik & Kontakt
- **Integritet** (`/privacy`): GDPR, barns data, datalagring.  
- **Villkor** (`/terms`): licens per plan, förbjudet innehåll.  
- **Kontakt** (`/contact`): formulär med ärendetyp, e‑post, meddelande. Validering av e‑post, spam‑skydd.

---

## 16) Komponenter (minimiset per sida)
- **Knappar**: Primär/Sekundär, laddningslägen.  
- **Formfält**: text, textarea, radio, select, filuppladdare med drag‑&‑släpp.  
- **Kort/Grid**: katalogkort, galleri, historik.  
- **Modals**: uppgradera/top‑up, bekräfta radera.  
- **Toasts**: lyckade sparningar/nedladdningar.  
- **Tomstater**: med kort förklaring + CTA.
