import { Injectable, signal } from '@angular/core';

export type Lang = 'en' | 'es';

const STORAGE_KEY = 'amanecer.lang';

const en = {
  ui: {
    appTitle: 'Astronomical Sky',
    sidebarTitle: 'Sky',
    selectorTitle: 'Astronomical Sky Data',
    tabChile: 'Chile',
    tabSouthAmerica: 'South America',
    chileanCities: 'Chilean Cities',
    southAmericanCities: 'South American Cities',
    refresh: 'Refresh Data',
    loading: 'Loading astronomical data...',
    loadError: 'Failed to load astronomical data',
    dawn: 'Dawn',
    sunrise: 'Sunrise',
    solarNoon: 'Solar Noon',
    sunset: 'Sunset',
    dusk: 'Dusk',
    dayLength: 'Day Length',
    moonPhase: 'Moon Phase',
    illuminated: '{pct}% illuminated',
    moonrise: 'Rise',
    moonset: 'Set',
    planetaryPositions: 'Planetary Positions',
    inConstellation: 'in {name}',
    fromSun: '{deg}° from the Sun',
    altitudeNow: 'Now {alt}° high, {dir}',
    belowHorizon: 'Below the horizon now',
    language: 'Language'
  },
  phases: ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous',
           'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'],
  planets: { mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn' } as Record<string, string>,
  visibility: { morning: 'Morning sky', evening: 'Evening sky', nearSun: 'Lost in the Sun’s glare' } as Record<string, string>,
  compass: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
  regions: { central: 'Central', north: 'North', south: 'South', west: 'West' } as Record<string, string>,
  countries: {} as Record<string, string>,
  // Keyed by IAU abbreviation. English uses the Latin names from astronomy-engine,
  // apart from these three, which the library misspells.
  constellations: { Ant: 'Antlia', Boo: 'Boötes', Cam: 'Camelopardalis' } as Record<string, string>,
  hemispheres: { N: 'N', S: 'S', E: 'E', W: 'W' }
};

export type UiKey = keyof typeof en.ui;
type Dictionary = typeof en;

const es: Dictionary = {
  ui: {
    appTitle: 'Cielo Astronómico',
    sidebarTitle: 'Cielo',
    selectorTitle: 'Datos del Cielo Astronómico',
    tabChile: 'Chile',
    tabSouthAmerica: 'Sudamérica',
    chileanCities: 'Ciudades de Chile',
    southAmericanCities: 'Ciudades de Sudamérica',
    refresh: 'Actualizar datos',
    loading: 'Cargando datos astronómicos...',
    loadError: 'No se pudieron cargar los datos astronómicos',
    dawn: 'Alba',
    sunrise: 'Salida del sol',
    solarNoon: 'Mediodía solar',
    sunset: 'Puesta del sol',
    dusk: 'Anochecer',
    dayLength: 'Duración del día',
    moonPhase: 'Fase lunar',
    illuminated: '{pct}% iluminada',
    moonrise: 'Salida',
    moonset: 'Puesta',
    planetaryPositions: 'Posiciones planetarias',
    inConstellation: 'en {name}',
    fromSun: 'a {deg}° del Sol',
    altitudeNow: 'Ahora a {alt}° de altura, {dir}',
    belowHorizon: 'Bajo el horizonte ahora',
    language: 'Idioma'
  },
  phases: ['Luna nueva', 'Luna creciente', 'Cuarto creciente', 'Gibosa creciente',
           'Luna llena', 'Gibosa menguante', 'Cuarto menguante', 'Luna menguante'],
  planets: { mercury: 'Mercurio', venus: 'Venus', mars: 'Marte', jupiter: 'Júpiter', saturn: 'Saturno' },
  visibility: { morning: 'Cielo matutino', evening: 'Cielo vespertino', nearSun: 'Oculto por el brillo del Sol' },
  compass: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
  regions: { central: 'Centro', north: 'Norte', south: 'Sur', west: 'Oeste' },
  countries: { Peru: 'Perú', Brazil: 'Brasil' },
  // Keyed by IAU abbreviation; with an article where Spanish uses one ("en la Ballena", "en Leo")
  constellations: {
    And: 'Andrómeda', Ant: 'la Máquina Neumática', Aps: 'el Ave del Paraíso', Aql: 'el Águila',
    Aqr: 'Acuario', Ara: 'el Altar', Ari: 'Aries', Aur: 'Auriga', Boo: 'el Boyero', CMa: 'el Can Mayor',
    CMi: 'el Can Menor', CVn: 'los Perros de Caza', Cae: 'el Cincel', Cam: 'la Jirafa', Cap: 'Capricornio',
    Car: 'la Quilla', Cas: 'Casiopea', Cen: 'Centauro', Cep: 'Cefeo', Cet: 'la Ballena', Cha: 'el Camaleón',
    Cir: 'el Compás', Cnc: 'Cáncer', Col: 'la Paloma', Com: 'la Cabellera de Berenice',
    CrA: 'la Corona Austral', CrB: 'la Corona Boreal', Crt: 'la Copa', Cru: 'la Cruz del Sur',
    Crv: 'el Cuervo', Cyg: 'el Cisne', Del: 'el Delfín', Dor: 'el Dorado', Dra: 'el Dragón',
    Equ: 'el Caballo Menor', Eri: 'Erídano', For: 'el Horno', Gem: 'Géminis', Gru: 'la Grulla',
    Her: 'Hércules', Hor: 'el Reloj', Hya: 'la Hidra', Hyi: 'la Hidra Macho', Ind: 'el Indio',
    LMi: 'el León Menor', Lac: 'el Lagarto', Leo: 'Leo', Lep: 'la Liebre', Lib: 'Libra', Lup: 'el Lobo',
    Lyn: 'el Lince', Lyr: 'la Lira', Men: 'la Mesa', Mic: 'el Microscopio', Mon: 'el Unicornio',
    Mus: 'la Mosca', Nor: 'la Escuadra', Oct: 'el Octante', Oph: 'Ofiuco', Ori: 'Orión', Pav: 'el Pavo',
    Peg: 'Pegaso', Per: 'Perseo', Phe: 'el Fénix', Pic: 'el Pintor', PsA: 'el Pez Austral', Psc: 'Piscis',
    Pup: 'la Popa', Pyx: 'la Brújula', Ret: 'el Retículo', Scl: 'el Escultor', Sco: 'Escorpio',
    Sct: 'el Escudo', Ser: 'la Serpiente', Sex: 'el Sextante', Sge: 'la Flecha', Sgr: 'Sagitario',
    Tau: 'Tauro', Tel: 'el Telescopio', TrA: 'el Triángulo Austral', Tri: 'el Triángulo', Tuc: 'el Tucán',
    UMa: 'la Osa Mayor', UMi: 'la Osa Menor', Vel: 'la Vela', Vir: 'Virgo', Vol: 'el Pez Volador',
    Vul: 'la Zorra'
  },
  hemispheres: { N: 'N', S: 'S', E: 'E', W: 'O' }
};

const dictionaries: Record<Lang, Dictionary> = { en, es };
const locales: Record<Lang, string> = { en: 'en-US', es: 'es-CL' };

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  readonly lang = signal<Lang>(this.initialLang());

  constructor() {
    this.applyToDocument();
  }

  setLang(lang: Lang) {
    this.lang.set(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage can be unavailable (private mode); the choice just won't persist
    }
    this.applyToDocument();
  }

  t(key: UiKey, params: Record<string, string | number> = {}): string {
    return this.dict.ui[key].replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ''));
  }

  phase(index: number): string {
    return this.dict.phases[index] ?? '';
  }

  planet(id: string): string {
    return this.dict.planets[id] ?? id;
  }

  visibility(id: string): string {
    return this.dict.visibility[id] ?? id;
  }

  // Compass direction for an azimuth in degrees (0 = north, 90 = east)
  direction(azimuth: number): string {
    return this.dict.compass[Math.round(azimuth / 45) % 8];
  }

  region(region: string): string {
    return this.dict.regions[region.toLowerCase()] ?? region;
  }

  // symbol: IAU abbreviation such as "Cet"; latinName: fallback, such as "Cetus"
  constellation(symbol: string, latinName: string): string {
    return this.dict.constellations[symbol] ?? latinName;
  }

  country(country: string): string {
    return this.dict.countries[country] ?? country;
  }

  // Negative latitude is south, negative longitude is west
  coordinates(latitude: number, longitude: number): string {
    const h = this.dict.hemispheres;
    const num = (n: number) => Math.abs(n).toLocaleString(this.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `Lat: ${num(latitude)}° ${latitude < 0 ? h.S : h.N}, Lon: ${num(longitude)}° ${longitude < 0 ? h.W : h.E}`;
  }

  // English: "6:28 am"; Spanish (Chile): "06:28". Rounded to the nearest minute.
  time(exact: Date | undefined, timeZone: string): string {
    if (!exact) return '—';
    const date = new Date(Math.round(exact.getTime() / 60000) * 60000);
    if (this.lang() === 'es') {
      return date.toLocaleTimeString(this.locale, { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    }
    return date
      .toLocaleTimeString(this.locale, { timeZone, hour: 'numeric', minute: '2-digit', hour12: true })
      .replace('AM', 'am')
      .replace('PM', 'pm');
  }

  // A calendar date given as year, month (1-12) and day
  date(year: number, month: number, day: number): string {
    return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString(this.locale, {
      timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  duration(totalMinutes: number | undefined): string {
    if (totalMinutes === undefined) return '—';
    return `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`;
  }

  get locale(): string {
    return locales[this.lang()];
  }

  private get dict(): Dictionary {
    return dictionaries[this.lang()];
  }

  private initialLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'es') return saved;
    } catch {
      // Ignore unavailable storage
    }
    return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
  }

  private applyToDocument() {
    document.documentElement.lang = this.lang();
    document.title = this.t('appTitle');
  }
}
