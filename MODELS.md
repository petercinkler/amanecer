# MODELS

## Project Summary

**Astronomical Sky** is an Angular web application that displays astronomical information for cities in South America, with special emphasis on Chile.

## Technology Stack

### Frontend Framework
- **Angular 18.2.0** - Core framework
  - @angular/core
  - @angular/common
  - @angular/forms
  - @angular/platform-browser
  - @angular/router

### Testing
- **Jasmine 5.1.0** - Unit testing framework
- **Karma 6.4.0** - Test runner

### Build Tools
- **TypeScript 5.4.2** - Type-safe JavaScript
- **Angular CLI 18.2.0** - Build and development tools

## Project Structure

```
angular-test/
├── src/
│   └── app/
│       ├── app.component.ts          # Main app component
│       ├── app.module.ts             # Root module
│       ├── city-selector/            # City selection component
│       │   └── city-selector.component.*
│       └── sky-data/                 # Astronomical data display
│           └── sky-data.component.*
├── angular.json                       # Angular configuration
├── package.json                       # Dependencies
└── README.md                          # Documentation
```

## Key Features

- City selection with focus on Chilean locations
- Astronomical data display:
  - Sunrise, sunset, and dawn times
  - Dusk times
  - Day length calculations
  - Moon phase and illumination
  - Planetary positions
  - Solar noon time

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| start | `ng serve` | Development server |
| build | `ng build` | Production build |
| test | `ng test` | Unit tests |

## Planned Enhancements

- Integration with astronomical API for real-time data
- End-to-end testing
- Dark/Light mode toggle
- Map visualization of selected city
- Weather data integration
