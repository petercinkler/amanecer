# Cielo Astronómico

Aplicación Angular que muestra amanecer, atardecer y datos astronómicos de ciudades de Chile y Sudamérica.

## Funcionalidades

- Selección de ciudades, con énfasis en las ciudades de Chile
- Datos astronómicos del día, en la hora local de cada ciudad:
  - Alba, salida y puesta del sol
  - Anochecer
  - Duración del día
  - Fase lunar, porcentaje iluminado, salida y puesta de la luna
  - Posiciones planetarias: si cada planeta está en el cielo matutino o vespertino, su constelación, su distancia al Sol y su altura y dirección actuales sobre el horizonte
  - Mediodía solar
- Interfaz en español e inglés: el idioma se elige según el navegador y se puede cambiar con el botón ES / EN

Los datos del sol, la luna y los planetas se calculan con la biblioteca [Astronomy Engine](https://github.com/cosinekitty/astronomy), con una precisión de alrededor de un minuto en las horas de salida y puesta.

## Primeros pasos

### Requisitos

- Node.js (v18+)
- Angular CLI (v18+)

### Instalación

```bash
npm install
```

### Servidor de desarrollo

```bash
npm start
```

Abre `http://localhost:4200/`. La aplicación se recarga automáticamente al modificar cualquier archivo fuente.

### Compilación

```bash
npm run build
```

### Pruebas

```bash
npm test
```

## Estructura del proyecto

```
src/
├── app/
│   ├── app.component.ts          # Componente principal
│   ├── app.module.ts             # Módulo principal
│   ├── cities.ts                 # Lista de ciudades (nombre, país, región, coordenadas, zona horaria)
│   ├── i18n.service.ts           # Traducciones (español / inglés) y formato de fechas y horas
│   ├── city-selector/            # Componente de selección de ciudad
│   │   ├── city-selector.component.ts
│   │   ├── city-selector.component.html
│   │   └── city-selector.component.css
│   └── sky-data/                 # Componente de datos astronómicos
│       ├── sky-data.component.ts
│       ├── sky-data.component.html
│       ├── sky-data.component.css
│       └── sky-data.service.ts   # Cálculos del sol, la luna y los planetas
└── index.html
```

## Mejoras planificadas

- Pruebas end-to-end
- Modo claro / oscuro
- Mapa de la ciudad seleccionada
- Integración de datos meteorológicos

## Licencia

MIT. Ver [LICENSE](LICENSE).
