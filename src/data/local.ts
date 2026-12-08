// Local signals for area pages: which city each neighborhood belongs to (breadcrumbs + internal links)
// and what the Dec. 1, 2026 storm did there (sourced: LA Times live coverage, NBC News/AP, Fox Weather).
import { areaBySlug } from './areas';

export const parentOf: Record<string, string> = {
  'lang-ranch': 'thousand-oaks',
  wildwood: 'thousand-oaks',
  'lynn-ranch': 'thousand-oaks',
  'sunset-hills': 'thousand-oaks',
  'lake-sherwood': 'thousand-oaks',
  'dos-vientos': 'newbury-park',
  'north-ranch': 'westlake-village',
  'hidden-valley': 'westlake-village',
};

export const childrenOf = (slug: string) =>
  Object.entries(parentOf).filter(([, p]) => p === slug).map(([c]) => areaBySlug[c]).filter(Boolean);

const storm: Record<string, string> = {
  'thousand-oaks': 'The National Weather Service in Oxnard measured 10.39 inches of rain in Thousand Oaks over two days, more than 6.5 inches of it between midnight and noon on Tuesday, and cars were submerged on city streets.',
  'newbury-park': 'In Newbury Park, Bouchard Road at Michael Drive filled a couple of feet deep with runoff from the surrounding hillsides, and a debris flow buried Potrero Road toward Westlake Village.',
  'westlake-village': 'Roads across Westlake Village flooded by early afternoon, leaving vehicles stranded, and a debris flow closed Potrero Road between Westlake Village and Newbury Park.',
  'lake-sherwood': 'Lake Sherwood recorded 9.35 inches of rain, among the highest totals in the region, and floodwaters inundated neighborhood roads.',
  'simi-valley': 'Simi Valley recorded about 8.1 inches of rain, and Ventura County ordered residents of Sandy Avenue to evacuate because of flooding and debris-flow risk.',
  moorpark: 'Floodwaters rose near the Villa Del Arroyo Mobile Home Park in Moorpark, prompting road closures and an evacuation order.',
  camarillo: 'Camarillo got nearly 5 inches of rain by Tuesday afternoon, Conejo Creek overflowed its channel, and firefighters rescued 16 people and 11 pets in a single incident.',
  calabasas: 'Calabasas recorded 4.94 inches of rain by Tuesday afternoon as flooding spread across the Santa Monica Mountains.',
};

/** One sentence on the Dec. 1, 2026 storm for this area, falling back to its city or to Thousand Oaks. */
export function stormNote(slug: string): string {
  if (storm[slug]) return storm[slug];
  const parent = parentOf[slug];
  if (parent && storm[parent]) return `Nearby: ${storm[parent]}`;
  return `Nearby: ${storm['thousand-oaks']}`;
}
