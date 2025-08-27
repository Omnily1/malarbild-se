# Målarbild.se - Teknisk Dokumentation

## Översikt
Målarbild.se är en React-baserad webbapplikation som använder OpenAI:s DALL-E 3 API för att generera målarbilder baserat på textbeskrivningar. Applikationen är byggd för att vara barnvänlig och säker.

## Teknisk Stack
- **Frontend**: React 18.2.0
- **Routing**: React Router DOM 6.30.1
- **Build Tool**: React Scripts 5.0.1
- **AI Service**: OpenAI DALL-E 3 API
- **Styling**: Inline CSS med designsystem

## Projektstruktur

```
src/
├── components/           # Återanvändbara komponenter
│   ├── Navigation.js    # Huvudnavigation
│   ├── Footer.js        # Sidfot med länkar
│   └── SharedComponents.js # Gemensamma UI-komponenter
├── pages/               # Sidkomponenter
│   ├── Home.js          # Startsida
│   ├── AIText.js        # Text-till-målarbild generator
│   ├── AIPhoto.js       # Foto-till-målarbild (ej implementerad)
│   ├── WordArt.js       # Ordkonst generator (ej implementerad)
│   ├── Directory.js     # Bildkatalog
│   ├── Profile.js       # Användarprofil
│   ├── ColoringPage.js  # Färgläggningssida
│   ├── Pricing.js       # Prisplan
│   ├── FAQ.js           # Vanliga frågor
│   ├── PrivacyPolicy.js # Integritetspolicy
│   └── Terms.js         # Användarvillkor
├── services/            # API-tjänster
│   └── openaiService.js # OpenAI API integration
├── styles/              # Design och stilar
│   ├── designSystem.js  # Designsystem och färger
│   └── globalStyles.js  # Globala CSS-stilar
├── App.js               # Huvudapplikation
└── index.js             # Entry point
```

## Kärnfunktionalitet

### 1. AI-Bildgenerering (AIText.js)
**Syfte**: Konverterar textbeskrivningar till målarbilder

**Funktioner**:
- Textinmatning för beskrivning av målarbild
- Stilval (klassisk, tecknad, manga, mandala, tjocka linjer)
- Upplösningsval (A4, Letter, Kvadrat)
- AI-generering via OpenAI DALL-E 3

**Användarflöde**:
1. Användare skriver beskrivning (min 3 tecken, max 500 tecken)
2. Väljer stil från 5 alternativ
3. Väljer upplösning
4. Klickar "Generera Målarbild"
5. Får färdig målarbild att ladda ned eller färglägga

### 2. OpenAI Service (openaiService.js)
**Ansvar**: Hanterar all kommunikation med OpenAI API

**Huvudmetoder**:
- `generateImage(prompt, style, resolution)` - Genererar målarbild
- `validateInput(prompt, style)` - Validerar användarinput
- `downloadImage(imageUrl, filename)` - Laddar ned bilder
- `saveToProfile(imageData)` - Sparar bilder till localStorage

**Säkerhetsåtgärder**:
- Innehållsfiltrering för olämpligt innehåll
- Validering av promptlängd
- Felhantering för API-anrop
- Användarvänliga felmeddelanden på svenska

**Stilmodifierare**:
```javascript
const modifiers = {
  klassisk: 'classic coloring book style, clean simple lines, traditional',
  tecknad: 'cartoon style, friendly and fun, rounded shapes, child-friendly',
  manga: 'manga/anime style, expressive characters, Japanese art style',
  mandala: 'mandala pattern style, geometric, symmetrical, intricate patterns',
  tjocka: 'thick bold lines, very simple shapes, perfect for young children'
};
```

### 3. Designsystem (designSystem.js)
**Syfte**: Enhetliga färger, typografi och komponentstilar

**Färgpalett**:
- Primär: Blå gradient (#2563eb till #1d4ed8)
- Bakgrund: Ljus gradient
- Neutrala nyanser för text och UI-element

**Komponentstilar**:
- Knappar med hover-effekter
- Kort med skuggor och rundade hörn
- Responsiv grid-layout

## Konfiguration

### Miljövariabler (.env)
```env
REACT_APP_OPENAI_API_KEY=sk-proj-[din-api-nyckel]
REACT_APP_ENVIRONMENT=development
```

**OBS**: API-nyckeln exponeras i frontend. I produktion bör detta hanteras via backend.

### Package.json Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.30.1",
  "react-scripts": "5.0.1"
}
```

## API Integration

### OpenAI DALL-E 3 Konfiguration
- **Model**: dall-e-3
- **Size**: 1024x1024 (kvadratisk för målarbilder)
- **Quality**: standard (kostnadseffektivt)
- **Style**: natural (realistisk stil)

### Promptkonstruktion
Varje förfrågan bygger upp en strukturerad prompt:
```
"Create a coloring page featuring: [användarinput]. 
Style: [stilmodifierare]. 
Black and white line art, no shading, no fills, clean outlines only, 
coloring book page, white background, simple drawing suitable for coloring 
with crayons or markers."
```

## Felhantering

### Input-validering
- Längdkontroll (3-500 tecken)
- Innehållsfiltrering (våld, vapen, skrämmande ord)
- Stilvalidering mot tillåtna alternativ

### API-felhantering
- 401: Ogiltig API-nyckel
- 429: För många förfrågningar
- 400: Ogiltig prompt/innehåll
- Allmänna fel: Standardfelmeddelande

### Användargränssnitt
- Ladikoner under generering
- Tydliga felmeddelanden på svenska
- Fallback för misslyckad bildladdning

## Säkerhet och Integritet

### Innehållssäkerhet
- Förbjudna ord filtreras bort
- AI-prompter konstrueras för barnvänligt innehåll
- Endast målarbilder (inga fyllda färger)

### Datahantering
- Bilder sparas lokalt i localStorage
- Inga personuppgifter lagras permanent
- GDPR-kompatibel implementation

## Deployment och Utveckling

### Utvecklingsserver
```bash
npm start          # Startar på port 3000
npm run build      # Bygger för produktion
npm test           # Kör tester
```

### Miljökrav
- Node.js 14+ 
- Modern webbläsare med ES6-stöd
- OpenAI API-nyckel med DALL-E 3 access

## Framtida Utveckling

### Planerade funktioner
1. **Användarautentisering** - Konton och inloggning
2. **Premium-funktioner** - Fler stilar och upplösningar  
3. **Foto-till-målarbild** - Konvertera foton till målarbilder
4. **Målarboksexport** - Skapa PDF-böcker
5. **Administrationsverktyg** - Innehållsmoderation

### Tekniska förbättringar
- Backend API för säker API-nyckelhantering
- Database för användarprofiler och bilder
- Caching för snabbare bildladdning
- PWA-funktionalitet för offline-användning

## Support och Underhåll

### Loggning
- Console.log för utvecklingsdebug
- Fel loggas för felsökning
- Användarbeteende spåras inte

### Kontaktinformation
- **Email**: support@målarbild.se
- **Teknisk support**: Genom GitHub Issues
- **Användarrapporter**: Via kontaktformulär

---

*Dokumentation uppdaterad: 27 augusti 2025*  
*Version: 1.0.0*  
*Utvecklad med ❤️ för att inspirera kreativitet*