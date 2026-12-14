# Astronomical Sky

> Aplicación Angular que muestra amanecer, atardecer y datos astronómicos de ciudades de Chile y Sudamérica.

An Angular web application that displays astronomical information for cities in South America, with special emphasis on Chile.

## Features

- Select cities from a dropdown with focus on Chilean cities
- View astronomical data including:
  - Dawn, sunrise, and sunset times
  - Dusk times
  - Day length
  - Moon phase and illumination
  - Planetary positions
  - Solar noon time

## Getting Started

### Prerequisites

- Node.js (v18+)
- Angular CLI (v18+)

### Installation

```bash
npm install
```

### Development server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Build

```bash
npm run build
```

### Test

```bash
npm test
```

## Project Structure

```
src/
├── app/
│   ├── app.component.ts          # Main app component
│   ├── app.module.ts             # Main module
│   ├── city-selector/            # City selection component
│   │   ├── city-selector.component.ts
│   │   ├── city-selector.component.html
│   │   └── city-selector.component.css
│   └── sky-data/                 # Astronomical data display component
│       ├── sky-data.component.ts
│       ├── sky-data.component.html
│       └── sky-data.component.css
└── index.html
```

## Planned Enhancements

- Integration with astronomical API for real-time data
- End-to-end testing
- Dark/Light mode toggle
- Map visualization of selected city
- Weather data integration