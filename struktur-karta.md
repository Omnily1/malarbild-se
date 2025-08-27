
# Strukturkarta & Sidöversikt (Astro + React)
_Datum: 2025-08-27_

## Översikt
Detta dokument beskriver **sidorna som ska skapas**, deras **URL:er**, **ägarrelationer** samt viktiga **korslänkar**. Syftet är att ge utvecklare och innehållsteam en tydlig bild av informationsarkitekturen innan komponenter och flöden implementeras.

## Huvudnavigation (Top Nav)
- **Hem** (`/`)
- **AI Text‑till‑målarbild** (`/ai/text`)
- **AI Foto‑/Ritning‑till‑målarbild** (`/ai/photo`)
- **Katalog** (`/directory`)
- **Priser** (`/pricing`)
- **Profil** (`/profile`) _(kräver inloggning)_

### Sekundära länkar (Footer/Utility)
- **Galleri** (`/gallery`) _(valfritt i v1)_
- **Blogg** (`/blog`) & **Inlägg** (`/blog/[slug]`)
- **FAQ** (`/faq`)
- **Juridik**: **Integritet** (`/privacy`), **Villkor** (`/terms`)
- **Kontakt** (`/contact`) _(om vi vill ha formulär)_
- **Admin** (`/admin`) _(endast personal)_

### Autentisering
- **Skapa konto** (`/auth/signup`)
- **Logga in** (`/auth/login`)
- **Glömt lösenord** (`/auth/reset`)

---

## Webbplatskarta (textträd)
/  
├─ /ai/  
│  ├─ /ai/text  
│  ├─ /ai/photo *(inkl. Ritning)*  
│  └─ /ai/word-art  
├─ /ai/book *(Bok‑generator, premium)*  
├─ /color /*Färgläggare* — laddas med query `?asset=[id]` eller `/color/[id]`*/  
├─ /directory  
│  ├─ /directory/[category]  
│  └─ /page/[slug] *(målarbild‑detalj)*  
├─ /gallery *(publika skapelser, valfritt v1)*  
├─ /pricing  
├─ /profile  
│  ├─ /profile/history  
│  ├─ /profile/saved  
│  └─ /profile/billing  
├─ /faq  
├─ /blog  
│  └─ /blog/[slug]  
├─ /privacy  
├─ /terms  
├─ /contact *(valfritt)*  
└─ /admin *(skyddat)*

---

## Relationer & korslänkar (huvudsakliga)
- **/ai/text**, **/ai/photo**, **/ai/word-art**, **/ai/book** → efter generering länkar till:  
  - **/color/[assetId]** (Färglägg online)  
  - **/page/[slug]** (om vi publicerar som statisk sida i katalogen)  
  - Nedladdning (PNG/PDF/SVG)
- **/directory** & **/page/[slug]** → **/color/[assetId]** (Färglägg online) + relaterade kategorier/taggar.
- **/pricing** → **/auth/signup** eller **/profile/billing** (om inloggad).
- **/profile** → **/color** (redigera sparade), nedladdningar, radera.
- **/gallery** (om aktiv) → **/page/[slug]** eller direkt **/color** (skapa remixer om tillåtet).
- **/blog/[slug]** → CTA till **/ai/**‑verktyg och relaterade katalogsidor.
- **/faq** → länkar till **/pricing**, **/privacy**, **/terms**.

---

## Åtkomst & begränsningar per sida (sammanfattning)
- **Publikt**: `/`, `/directory`, `/directory/[category]`, `/page/[slug]`, `/pricing`, `/faq`, `/blog`, `/blog/[slug]`, juridik, (ev. delar av `/gallery`).  
- **Login krävs**: `/profile`, `/profile/*`, `/color` (för att spara), **AI‑sidor** när krediter krävs för generering.  
- **Premium**: högupplösta nedladdningar, watermark‑borttagning, AI‑upscale, premiumverktyg i `/color`, **/ai/book**.  
- **Admin**: `/admin` + undersektioner.

---

## URL‑konventioner
- Gemener, bindestreck i sluggar.  
- Svenska titlar i UI, engelska i routes accepteras för korthet (`/ai/photo`).  
- SEO‑vänliga sluggar för **/page/[slug]** och **/blog/[slug]**.

---

## Breadcrumbs (rekommenderat)
- Hem / Katalog / [Kategori] / [Titel]  
- Hem / Blogg / [Inlägg]
