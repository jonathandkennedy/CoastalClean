// Neighborhoods within each city (and sub-areas of existing neighborhood pages).
// Facts come from src/data/neighborhoods.json, researched with sources; empty fields mean "not verified".
import raw from './neighborhoods.json';

interface RawHood { name: string; where?: string; homes?: string; setting?: string; notable?: string; gutterAngle?: string; sources?: string[] }
interface RawSub { name: string; detail?: string }

export interface Hood { name: string; where: string; body: string; angle: string; sources: string[] }

const tidy = (s?: string) =>
  (s ?? '')
    .replace(/\s*\((?:per [^)]*|unverified[^)]*|approx[^)]*)\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
const sentence = (s: string) => (s && !/[.!?]$/.test(s) ? s + '.' : s);
const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

export function cityHoods(slug: string): Hood[] {
  const list = ((raw as { cities?: Record<string, RawHood[]> }).cities?.[slug] ?? []) as RawHood[];
  return list
    .filter((h) => h.name && (h.where || h.homes || h.setting))
    .map((h) => ({
      name: tidy(h.name),
      where: tidy(h.where),
      body: [h.where, h.homes, h.setting, h.notable].map(tidy).filter(Boolean).map((s) => sentence(cap(s))).join(' '),
      angle: sentence(cap(tidy(h.gutterAngle))),
      sources: h.sources ?? [],
    }));
}

export function subareasOf(slug: string): { name: string; detail: string }[] {
  const e = (raw as { existing?: Record<string, { subareas?: RawSub[] }> }).existing?.[slug];
  return (e?.subareas ?? []).filter((s) => s.name).map((s) => ({ name: tidy(s.name), detail: sentence(cap(tidy(s.detail))) }));
}

export function hoodSources(slug: string): string[] {
  const r = raw as { cities?: Record<string, RawHood[]>; existing?: Record<string, { sources?: string[] }> };
  const fromCity = (r.cities?.[slug] ?? []).flatMap((h) => h.sources ?? []);
  const fromExisting = r.existing?.[slug]?.sources ?? [];
  return [...new Set([...fromCity, ...fromExisting])].filter((u) => /^https?:\/\//.test(u));
}

export const hoodNames = (slug: string) => cityHoods(slug).map((h) => h.name).concat(subareasOf(slug).map((s) => s.name));
