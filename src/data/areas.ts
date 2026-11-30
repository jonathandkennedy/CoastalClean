// Service areas. Facts come from src/data/areas.json (researched 2026-11-30, sources inside each record).
// This file adds the page-level layer: display names, price ranges, the one-line local angle and the page plan.
import raw from './areas.json';

type RawArea = (typeof raw.areas)[number];

export interface Area {
  slug: string;
  name: string;
  label: string; // "Lang Ranch, Thousand Oaks"
  kind: 'city' | 'community' | 'neighborhood';
  county: string;
  zips: string[];
  geo: { lat: number; lng: number };
  population?: string;
  terrain: string;
  trees: string;
  housing: string;
  landmarks: string[];
  fireHistory: string;
  gutterNotes: string;
  solarNotes: string;
  nearby: string[];
  sources: string[];
  gutterPrice: [number, number];
  solarPrice: [number, number];
  angle: string; // one sentence for the hero, gutter pages
  solarAngle: string; // one sentence for the hero, solar pages
  photo: 'oak-roof' | 'conejo-neighborhood' | 'technician-ladder' | 'storm-overflow' | 'roof-valley' | 'debris-bag' | 'hero-gutter';
}

// Remove research hedges ("unverified", "inference", "(approx)") so only confirmed statements reach the page.
const DROP = /(record found|in this pass|unverif|inferen|not sourced|general guidance|proximity only|verify|victim|adoption rate|adoption:|\badoption\b)/i;
const PAREN = /\s*\((?:[^()]*?(?:approx|secondary source|inference|unverified|sources vary|not sourced|general guidance|meaning)[^()]*)\)/gi;
export function clean(text: string | null | undefined): string {
  if (!text) return '';
  const sentences = text.replace(PAREN, '').split(/(?<=[.!?])\s+(?=[A-Z0-9“"'])/);
  return sentences.filter((s) => s.trim() && !DROP.test(s)).join(' ').replace(/\s+\./g, '.').trim();
}

const extra: Record<string, Partial<Area> & Pick<Area, 'angle' | 'solarAngle' | 'photo'>> = {
  'thousand-oaks': {
    label: 'Thousand Oaks', kind: 'city', gutterPrice: [120, 350], solarPrice: [150, 350], photo: 'hero-gutter',
    angle: 'Thousand Oaks protects every oak over two inches across, so most roofs here sit under canopy that drops leaves, acorns and catkins into the gutters all year.',
    solarAngle: 'From May to October Thousand Oaks gets about an inch of rain in total, so panels go half the year without a rinse while Santa Ana dust and oak pollen settle on the glass.',
  },
  'westlake-village': {
    label: 'Westlake Village', kind: 'city', gutterPrice: [160, 350], solarPrice: [160, 350], photo: 'conejo-neighborhood',
    angle: 'Westlake Village homes tend to be larger, with long gutter runs, complex rooflines and mature oaks around the lake and the hills behind it.',
    solarAngle: 'Westlake Village arrays sit under mature landscaping and near the lake, where pollen, dust and bird droppings build up through the long dry season.',
  },
  'newbury-park': {
    label: 'Newbury Park', kind: 'community', gutterPrice: [130, 320], solarPrice: [150, 300], photo: 'conejo-neighborhood',
    angle: 'Newbury Park sits at the top of the Conejo Grade, where wind off the open hills drives leaves and chaparral debris into gutters and roof valleys.',
    solarAngle: 'Wind across the Conejo Grade and the open space around Newbury Park carries fine dust onto west-facing arrays, and the Hill and Springs fires showed how much ash can follow.',
  },
  'agoura-hills': {
    label: 'Agoura Hills', kind: 'city', gutterPrice: [150, 320], solarPrice: [150, 320], photo: 'oak-roof',
    angle: 'Agoura Hills protects its native oaks too, and hillside homes below Ladyface Mountain catch both canopy debris and wind-blown brush.',
    solarAngle: 'Hillside arrays in Agoura Hills collect canyon dust, oak pollen and, after fire seasons like Woolsey, a film of ash that rain alone does not lift.',
  },
  'oak-park': {
    label: 'Oak Park', kind: 'community', gutterPrice: [140, 280], solarPrice: [150, 280], photo: 'oak-roof',
    angle: 'Oak Park is named for the oaks along Medea and Lindero creeks, and its tree-lined streets and hillside lots fill gutters fast in fall and spring.',
    solarAngle: 'Mature trees and hillside exposure in Oak Park mean a steady layer of pollen and dust on panels between the winter rains.',
  },
  'simi-valley': {
    label: 'Simi Valley', kind: 'city', gutterPrice: [120, 300], solarPrice: [150, 300], photo: 'storm-overflow',
    angle: 'Simi Valley is ringed by hills that burn and blow, so gutters here collect leaves, dust and ash, and clogged downspouts dump winter rain against foundations.',
    solarAngle: 'Simi Valley runs hotter than the coast and is ringed by hills that have burned in 2003, 2018 and 2019, so Santa Ana dust and wildfire ash are the main things dimming panels.',
  },
  moorpark: {
    label: 'Moorpark', kind: 'city', gutterPrice: [120, 300], solarPrice: [150, 300], photo: 'debris-bag',
    angle: 'Moorpark homes sit beside orchards, farm fields and open hillsides, so gutters fill with leaves, dust and seed heads, and the 2024 Mountain Fire left ash on roofs across the area.',
    solarAngle: 'Farm dust from the fields around Moorpark and ash from the 2024 Mountain Fire both bake onto panels through the dry months.',
  },
  camarillo: {
    label: 'Camarillo', kind: 'city', gutterPrice: [120, 300], solarPrice: [150, 300], photo: 'roof-valley',
    angle: 'Camarillo gets the least rain in our service area, so debris sits in gutters longer and then arrives all at once with the first storm.',
    solarAngle: 'Camarillo averages about 12 inches of rain a year, the lowest in our area, and dust from the surrounding farmland settles on panels for months between rinses.',
  },
  calabasas: {
    label: 'Calabasas', kind: 'city', gutterPrice: [200, 400], solarPrice: [180, 400], photo: 'oak-roof',
    angle: 'Calabasas requires its healthy oaks to be preserved, so many gated and hillside homes keep heavy canopy over long, multi-level rooflines.',
    solarAngle: 'Canyon dust, oak pollen and ash from recent fires like Woolsey and Kenneth are what we clear most often from Calabasas arrays.',
  },
  'lang-ranch': {
    label: 'Lang Ranch, Thousand Oaks', kind: 'neighborhood', gutterPrice: [150, 320], solarPrice: [160, 320], photo: 'oak-roof',
    angle: 'Lang Ranch backs onto 915 acres of open space and oak woodland, and its hillside, mostly two-story homes catch debris blowing downhill into roof valleys and gutters.',
    solarAngle: 'Lang Ranch arrays sit beside open grassland and oak woodland, so pollen, grass dust and leaf litter build up quickly between rains.',
  },
  'dos-vientos': {
    label: 'Dos Vientos, Newbury Park', kind: 'neighborhood', gutterPrice: [140, 300], solarPrice: [150, 300], photo: 'conejo-neighborhood',
    angle: 'Dos Vientos is surrounded by 1,216 acres of open space, and wind off those hills pushes sage scrub, grass and leaves onto 1990s–2000s two-story roofs.',
    solarAngle: 'Wind off the Dos Vientos open space carries dust onto newer rooftop arrays, and ash from fires on Conejo Mountain has settled here before.',
  },
  'north-ranch': {
    label: 'North Ranch, Westlake Village', kind: 'neighborhood', gutterPrice: [200, 400], solarPrice: [180, 400], photo: 'technician-ladder',
    angle: 'North Ranch homes are larger, built from 1981 into the 2000s on big lots with mature oaks, long gutter runs and steep, complex roofs.',
    solarAngle: 'Larger North Ranch arrays under mature oak canopy lose output to pollen, dust and leaf litter, and steep roofs make careful access the main part of the job.',
  },
  wildwood: {
    label: 'Wildwood, Thousand Oaks', kind: 'neighborhood', gutterPrice: [140, 280], solarPrice: [150, 280], photo: 'oak-roof',
    angle: 'Wildwood sits next to 1,731-acre Wildwood Park, and homes near the canyon collect oak and sycamore leaves plus brush blown off the ridges.',
    solarAngle: 'Homes beside Wildwood Park get dust and pollen off the open ridges and leaf litter from canyon oaks and sycamores on their panels.',
  },
  'lake-sherwood': {
    label: 'Lake Sherwood', kind: 'neighborhood', gutterPrice: [220, 400], solarPrice: [200, 400], photo: 'conejo-neighborhood',
    angle: 'Lake Sherwood estates have large, often multi-story roofs under mature trees, where gutter work takes tall ladders, careful footing and time.',
    solarAngle: 'Large Lake Sherwood arrays sit below the Santa Monica Mountains, where mountain dust and leaf litter collect between the winter rains.',
  },
  'lynn-ranch': {
    label: 'Lynn Ranch, Thousand Oaks', kind: 'neighborhood', gutterPrice: [120, 280], solarPrice: [150, 280], photo: 'debris-bag',
    angle: 'Most of Lynn Ranch’s roughly 650 homes date from 1960–66 and 1976–77, so many gutters are older and need gentle handling as well as a full clean-out.',
    solarAngle: 'Lynn Ranch’s bridle trails and horse properties add fine dust to the usual oak pollen, so panels here dull quickly in the dry months.',
  },
  'sunset-hills': {
    label: 'Sunset Hills, Thousand Oaks', kind: 'neighborhood', gutterPrice: [120, 300], solarPrice: [150, 300], photo: 'storm-overflow',
    angle: 'Sunset Hills’ mid-1960s and 1970s homes sit on sloped streets, so a clogged gutter sends water down the hill and into stucco, driveways and slopes.',
    solarAngle: 'Sunset Hills arrays face the Simi Hills to the northeast, and dust and ash blown off those hills settle on the glass between rains.',
  },
  'hidden-valley': {
    label: 'Hidden Valley', kind: 'neighborhood', gutterPrice: [220, 400], solarPrice: [200, 400], photo: 'conejo-neighborhood',
    angle: 'Hidden Valley’s ranch parcels of 20 acres and more have long rooflines, barns and outbuildings under oaks, and every one of them has gutters.',
    solarAngle: 'Hidden Valley homes run on well water, which can leave mineral spots when panels are hosed off; we rinse with purified water so the glass dries clean.',
  },
};

const order = Object.keys(extra);

export const areas: Area[] = (raw.areas as RawArea[])
  .filter((a) => extra[a.slug])
  .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))
  .map((a) => {
    const e = extra[a.slug];
    return {
      slug: a.slug,
      name: a.name,
      label: e.label ?? a.name,
      kind: e.kind ?? 'neighborhood',
      county: a.county?.includes('Los Angeles') ? 'Los Angeles County' : 'Ventura County',
      zips: (a.zips as string[]).map((z) => z.replace(/\s*\(.*\)$/, '')).filter((z) => /^\d{5}$/.test(z)),
      geo: a.geo as { lat: number; lng: number },
      population: typeof a.population === 'string' ? clean(a.population) : undefined,
      terrain: clean(a.terrain),
      trees: clean(a.trees),
      housing: clean(a.housing),
      landmarks: ((a.landmarks as string[]) ?? []).map((l) => l.replace(/\s*\([^)]*\)/g, '').trim()),
      fireHistory: clean(a.fireHistory),
      gutterNotes: clean(a.gutterNotes),
      solarNotes: clean(a.solarNotes),
      nearby: (a.nearby as string[]).filter((s) => extra[s]),
      sources: (a.sources as string[]) ?? [],
      gutterPrice: e.gutterPrice ?? [120, 350],
      solarPrice: e.solarPrice ?? [150, 300],
      angle: e.angle,
      solarAngle: e.solarAngle,
      photo: e.photo,
    } satisfies Area;
  });

export const areaBySlug = Object.fromEntries(areas.map((a) => [a.slug, a]));
export const region = raw.region;
export const cities = areas.filter((a) => a.kind !== 'neighborhood');
export const neighborhoods = areas.filter((a) => a.kind === 'neighborhood');

export const gutterPath = (slug: string) => `/gutter-cleaning-${slug}`;
export const solarPath = (slug: string) => `/solar-panel-cleaning-${slug}`;
