# MODELS

## Project Summary

**Astronomical Sky** (Spanish: *Cielo Astronómico*) is an Angular web application that shows the day's sun, moon and planet data for cities in South America, with special emphasis on Chile. All values are calculated in the browser for today's date, in each city's local time.

- Repository: https://github.com/petercinkler/amanecer (branch `main`)
- License: MIT
- Interface languages: Spanish and English

## Technology Stack

### Frontend Framework
- **Angular 18.2** - Core framework (NgModule-based, default change detection)
  - @angular/core
  - @angular/common
  - @angular/forms
  - @angular/platform-browser
  - @angular/router

### Astronomy
- **astronomy-engine 2.1** - Sun, moon and planet calculations (MIT, no dependencies). Rise and set times are accurate to about a minute.

### Testing
- **Jasmine 5.1** - Unit testing framework
- **Karma 6.4** - Test runner
- There are no unit test files (`*.spec.ts`) yet.

### Build Tools
- **TypeScript 5.4** - Type-safe JavaScript
- **Angular CLI 18.2** - Build and development tools
- **Node.js 18+**

### Development Tooling
- **Playwright MCP server** - Configured for Claude Code in `.mcp.json`, so Claude can drive a browser to check the running app. It is not a project dependency.
- `opencode.json` holds the equivalent Playwright setup for the OpenCode tool.

## Project Structure

```
amanecer/
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.css
│   └── app/
│       ├── app.component.*           # Main layout and ES / EN language switch
│       ├── app.module.ts             # Root module
│       ├── cities.ts                 # The one list of cities (name, country, region, coordinates, timezone)
│       ├── i18n.service.ts           # Spanish / English text, and date, time and number formatting
│       ├── city-selector/            # City list with Chile / South America tabs; dropdown on narrow screens
│       │   └── city-selector.component.*
│       └── sky-data/                 # Astronomical data display
│           ├── sky-data.component.*
│           └── sky-data.service.ts   # Sun, moon and planet calculations
├── .mcp.json                         # Playwright MCP server for Claude Code
├── angular.json                      # Angular configuration
├── package.json                      # Dependencies
├── LICENSE                           # MIT
├── MODELS.md                         # This file
└── README.md                         # Documentation (Spanish)
```

## Data Model

- **`City`** (`cities.ts`) - `id`, `name`, `country` and `region` (English names, translated for display), `latitude` and `longitude` (negative = south / west), and an IANA `timezone`. 20 cities: 10 in Chile and 10 elsewhere in South America.
- **`SkyData`** (`sky-data.service.ts`) - Raw values for one city and day. Times are `Date` objects, and a missing time means the event does not happen that local day. The page formats everything for the chosen language.
  - City name, country, timezone and local date
  - Dawn and dusk (civil twilight, Sun 6° below the horizon), sunrise, sunset, solar noon and day length
  - Moon phase (one of eight), illuminated percentage, moonrise and moonset
  - For Mercury, Venus, Mars, Jupiter and Saturn: morning or evening sky (or lost in the Sun's glare when within 15° of the Sun), angle from the Sun, constellation, and current altitude and compass direction above the city's horizon

## Key Features

- City selection with Chile and South America tabs; the selected city is highlighted in the list
- Mobile layout: at 900px wide or less the sidebar stacks above the data, and the tabs and city list become one dropdown grouped into Chilean and South American cities, so the data sits right under the header. Picking a city in the dropdown also switches the tab to match. Spacing and text sizes shrink further at 768px.
- Main heading with the city and country, plus its timezone and the local date
- Astronomical data for today:
  - Dawn, sunrise, solar noon, sunset and dusk
  - Day length
  - Moon phase, illumination, moonrise and moonset
  - Real planetary positions
- Spanish and English interface:
  - The language follows the browser, can be switched with the ES / EN buttons, and is remembered between visits
  - Spanish uses Chilean conventions: 24-hour times, decimal commas, and O (oeste) for west
  - All 88 constellation names are translated to Spanish; English uses the Latin names
- Data is recalculated when a city is selected or the page is reloaded

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| start | `ng serve` | Development server at http://localhost:4200 |
| dev | `npm run start` | Same as `start` |
| build | `ng build` | Production build into `dist/astronomical-sky` |
| test | `ng test` | Unit tests (Karma) |

## Conventions

- Commit messages are written in Spanish.

## Planned Enhancements

- End-to-end testing
- Dark/Light mode toggle
- Map visualization of selected city
- Weather data integration
