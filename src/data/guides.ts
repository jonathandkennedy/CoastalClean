// Every guide, in the order they appear on /guides. Used by the guides index, llms.txt and "More guides" links.
import { showPrices } from '../config/site';

export interface Guide { href: string; title: string; text: string; photo: string; alt: string }

const all: (Guide & { prices?: boolean })[] = [
  { href: '/guides/check-gutters-after-storm', title: 'After a big storm: check your gutters, roof and drainage', text: 'A post-storm checklist: silt in gutters, packed downspouts, sagging runs, stains and erosion, and what to fix before the next rain.', photo: 'post-storm-gutter', alt: 'Gutter full of silt and debris after a storm' },
  { href: '/guides/sandbags-conejo-valley', title: 'Where to get free sandbags in the Conejo Valley', text: 'City of Thousand Oaks and Ventura County Fire locations, and how to place sandbags so they redirect water.', photo: 'sandbags-garage', alt: 'Sandbags placed across a driveway' },
  { href: '/guides/roof-leaking-in-heavy-rain', title: 'Roof leaking in heavy rain? Check these first', text: 'Clogged gutters backing up, valley debris and flashing gaps: how to find the cause before calling a roofer.', photo: 'roof-valley', alt: 'Clearing leaves from a tile roof valley' },
  { href: '/guides/divert-water-away-from-house', title: 'How to divert water away from your house', text: 'Stop yard and garage flooding, from downspout extensions and grading to French drains.', photo: 'downspout-drainage', alt: 'Downspout extension carrying water away' },
  { href: '/guides/atmospheric-rivers-california', title: 'Atmospheric rivers in California', text: 'What they are, the AR 1–5 scale, and why a few storms bring 30–50% of the year’s rain.', photo: 'storm-overflow', alt: 'Rain overflowing a gutter in a storm' },
  { href: '/guides/el-nino-2026-prepare-home-southern-california', title: 'El Niño 2026–27: how to prepare your home', text: 'What NOAA expects for Southern California this winter, and a room-by-room plan for roofs, gutters, drainage and slopes.', photo: 'storm-overflow', alt: 'Rain overflowing a clogged gutter during a storm' },
  { href: '/guides/how-often-should-you-clean-gutters', title: 'How often should you clean your gutters?', text: 'Once or twice a year here, and exactly when, based on oaks, rain and fire season.', photo: 'oak-roof', alt: 'Oak tree over a home’s roof' },
  { href: '/guides/why-gutters-overflow-in-heavy-rain', title: 'Why gutters overflow in heavy rain', text: 'Seven causes, from clogged downspouts to wrong pitch, and how to tell which one you have.', photo: 'gutter-clogged', alt: 'Gutter packed with oak leaves' },
  { href: '/guides/how-to-unclog-a-downspout', title: 'How to unclog a downspout', text: 'Find the clog, clear it from the top or bottom, and keep it from coming back.', photo: 'downspout-flush', alt: 'Downspout being flushed with a hose' },
  { href: '/guides/downspout-drainage-hillside-homes', title: 'Downspout drainage for hillside homes', text: 'Extensions, splash blocks, dry wells and underground lines, and where water should never go on a slope.', photo: 'downspout-drainage', alt: 'Downspout extension carrying water down a slope' },
  { href: '/guides/are-gutter-guards-worth-it', title: 'Are gutter guards worth it under oak trees?', text: 'The five types, what each does with oak tassels and pine needles, and when guards aren’t worth it.', photo: 'gutter-guard', alt: 'Micro-mesh gutter guard with oak leaves on top' },
  { href: '/guides/do-solar-panels-need-to-be-cleaned', title: 'Do solar panels need to be cleaned?', text: 'What rain does and doesn’t wash off, how much dirt costs you, and how often to clean here.', photo: 'solar-dirty', alt: 'Half-cleaned dusty solar panel' },
  { href: '/guides/pigeons-under-solar-panels', title: 'Pigeons under solar panels', text: 'Why they nest there, the damage they do, and how bird-proofing mesh keeps them out.', photo: 'solar-pigeon-mesh', alt: 'Bird-proofing mesh around rooftop solar panels' },
  { href: '/guides/solar-panels-ash-dust-conejo-valley', title: 'Solar panels, ash and dust', text: 'How much output soiling costs, with NREL data, and when to clean after fire season.', photo: 'solar-cleaning', alt: 'Technician cleaning solar panels' },
  { href: '/guides/winter-gutter-checklist-conejo-valley', title: 'Winter gutter checklist', text: 'Ten checks before the December-to-March rains.', photo: 'roof-valley', alt: 'Clearing leaves from a roof valley' },
  { href: '/guides/oak-trees-and-gutters-thousand-oaks', title: 'Why oak trees clog gutters', text: 'What the city’s oak ordinance means for your roof, and how often to clean under oaks.', photo: 'conejo-neighborhood', alt: 'Thousand Oaks homes under oak canopy' },
  { href: '/guides/signs-gutters-need-cleaning', title: 'Signs your gutters need cleaning', text: 'Nine things to look for from the ground before the next storm.', photo: 'gutter-clean', alt: 'Clean gutter draining' },
  { href: '/guides/how-to-hang-christmas-lights-on-gutters', title: 'How to hang Christmas lights on gutters', text: 'Clips that work with and without gutter guards, and what not to do to your gutters.', photo: 'holiday-lights-gutter', alt: 'Christmas lights clipped along a home’s gutters' },
  { href: '/gutter-cleaning-cost-thousand-oaks', title: 'Gutter cleaning cost in Thousand Oaks', text: 'Typical prices by home size and area, and what moves the number.', photo: 'technician-ladder', alt: 'Technician on a ladder against a two-story home', prices: true },
];

export const guides: Guide[] = all.filter((g) => showPrices || !g.prices);
export const moreGuides = (current: string, n = 4) => guides.filter((g) => g.href !== current).slice(0, n);
