# Weather App

React-Wetter-App (Vite + React), Daten von OpenWeatherMap.

```bash
npm install
npm run dev      # Entwicklungsserver
npm run build    # Produktions-Build nach ./build
npm run preview  # Build lokal ansehen
```

## API-Key

`.env.example` nach `.env` kopieren und den OpenWeatherMap-Key eintragen.
Beim Deployment (z. B. Vercel/Netlify) die Variable `VITE_OPENWEATHER_API_KEY` setzen.
