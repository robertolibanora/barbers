# DonadaBarbershop 🪒✨

Un sito vetrina moderno e responsive per il barbershop Donada, creato con React e TypeScript.

## 🚀 Caratteristiche

- **Design Moderno**: Stile minimalista e POP con palette azzurro/bianco/nero
- **Completamente Responsive**: Ottimizzato per mobile e desktop
- **Componenti Riutilizzabili**: Architettura modulare e ben strutturata
- **Animazioni Fluide**: Transizioni e hover effects eleganti
- **Performance Ottimizzate**: Build ottimizzato per la produzione

## 🛠️ Tecnologie Utilizzate

- React 18
- TypeScript
- CSS3 con variabili CSS
- Framer Motion per le animazioni
- Lucide React per le icone
- Font Inter per la tipografia

## 📱 Sezioni del Sito

1. **Header**: Navigazione fissa con menu mobile
2. **Hero**: Sezione principale con call-to-action
3. **Servizi**: Taglio classico, barba e combo
4. **Team**: Presentazione dei due barber
5. **Contatti**: Informazioni e orari di apertura
6. **Footer**: Link utili e copyright

## 🚀 Come Avviare il Progetto

### Sviluppo Locale

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm start

# Il sito sarà disponibile su http://localhost:3000
```

### Build per la Produzione

```bash
# Crea la build ottimizzata
npm run build

# La cartella build conterrà i file statici
```

## 🌐 Deploy

### Netlify (Raccomandato)

1. Fai push del codice su GitHub
2. Vai su [Netlify](https://netlify.com)
3. Connetti il repository GitHub
4. Imposta la build command: `npm run build`
5. Imposta la publish directory: `build`
6. Deploy automatico ad ogni push!

### GitHub Pages

1. Installa gh-pages: `npm install --save-dev gh-pages`
2. Aggiungi nel package.json:
   ```json
   "homepage": "https://tuousername.github.io/donadabarbershop",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Esegui: `npm run deploy`

### Vercel

1. Installa Vercel CLI: `npm i -g vercel`
2. Esegui: `vercel` nella root del progetto
3. Segui le istruzioni per il deploy

## 🎨 Personalizzazione

### Colori
Modifica le variabili CSS in `src/App.css`:
```css
:root {
  --primary: #00bfff;    /* Azzurro principale */
  --secondary: #1e90ff;  /* Azzurro secondario */
  --accent: #ff6b35;     /* Accento arancione */
  --white: #ffffff;      /* Bianco */
  --black: #000000;      /* Nero */
}
```

### Contenuti
- **Team**: Modifica i dati in `src/components/Team.tsx`
- **Servizi**: Aggiorna in `src/components/Services.tsx`
- **Contatti**: Cambia in `src/components/Contact.tsx`

## 📱 Responsive Design

Il sito è completamente responsive e ottimizzato per:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1200px+)

## 🔧 Script Disponibili

- `npm start` - Avvia il server di sviluppo
- `npm run build` - Crea la build di produzione
- `npm test` - Esegue i test
- `npm run eject` - Ejecta la configurazione (irreversibile)

## 📄 Licenza

Questo progetto è creato per DonadaBarbershop. Tutti i diritti riservati.

## 🤝 Supporto

Per domande o modifiche, contatta il team di sviluppo.

---

**DonadaBarbershop** - Stile professionale per uomini moderni ✂️💈
