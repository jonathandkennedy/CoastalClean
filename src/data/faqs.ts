import { pricing, range, site, showPrices, offer } from '../config/site';

const proposalAnswer = (place: string, what: string) =>
  `It depends on the home: ${what}. Instead of guessing over the phone, we come out and give you a free written proposal on site, with no obligation. Approve it and we do the work the same day or the next day, guaranteed. Call or text ${site.phone} to set up a visit in ${place}.`;

const guaranteeFaq = {
  q: 'What does the same-day or next-day guarantee mean?',
  a: 'Once you approve your written proposal, we do the work the same day or the next day. You don’t wait weeks on a schedule while the storms roll in.',
};

export const gutterFaqs = (place = 'Thousand Oaks', local?: [number, number]) => [
  {
    q: `How much does gutter cleaning cost in ${place}?`,
    a: showPrices
      ? `${local ? `Most homes in ${place} pay ${range(local[0], local[1], true)}. Across the Conejo Valley` : `Most homes in ${place} pay ${range(pricing.gutter[1].low, pricing.gutter[1].high)}. Across the Conejo Valley`}, a small single-story home can be ${range(pricing.gutter[0].low, pricing.gutter[0].high)}, a typical home ${range(pricing.gutter[1].low, pricing.gutter[1].high)}, and large, steep or hillside homes ${range(pricing.gutter[2].low, pricing.gutter[2].high, true)}. Height, total gutter length, roof type and how much oak debris is up there set the price. We confirm the exact number before any work starts.`
      : proposalAnswer(place, 'its height, total gutter length, roof type and pitch, access, and how much oak and leaf debris is up there'),
  },
  {
    q: 'How often should gutters be cleaned in the Conejo Valley?',
    a: 'At least once a year, in late fall before the winter rains. Homes under oaks, sycamores or eucalyptus usually need a second cleaning in spring, when coast live oaks drop their old leaves and tassels. About 79% of Thousand Oaks’ yearly rain falls from December through March, so a cleaning in November or early December does the most good.',
  },
  {
    q: 'What is included in a gutter cleaning?',
    a: 'Every gutter emptied by hand, roof valleys cleared, every downspout flushed to the outlet, a check of hangers, seams and slope, all debris bagged and hauled away, and before and after photos sent to you.',
  },
  {
    q: 'What month is best to clean gutters?',
    a: 'In the Conejo Valley, November or early December, just before the December-to-March rains. If oaks hang over the roof, add a second cleaning in late spring (May), after coast live oaks drop their old leaves and catkins.',
  },
  {
    q: 'Is it better to clean gutters before or after rain?',
    a: 'Before. Clean gutters let the first storm drain properly, and dry leaves come out much more easily than wet, packed sludge. After a big storm, a second check is worth it, because heavy rain washes shingle grit and leaves off the roof into the gutters.',
  },
  {
    q: 'Does gutter cleaning include downspouts?',
    a: 'It should. Ours includes flushing every downspout with water to the outlet and clearing any clog, because a clean gutter with a packed downspout still overflows. Ask any company you hire whether downspout flushing is included.',
  },
  {
    q: 'How long does gutter cleaning take?',
    a: 'Most homes take under two hours. Large, two-story, tile or hillside homes, heavy oak debris and gutter guards that need lifting take longer.',
  },
  {
    q: 'Can a handyman clean gutters?',
    a: 'Many do. Whoever you hire, check that they carry insurance, use a ladder stabilizer, clear roof valleys, flush every downspout, haul the debris away and show you before and after photos.',
  },
  {
    q: 'Do I need to be home?',
    a: showPrices
      ? 'No. Most customers aren’t. We need access to the outside of the house and any side gates; tell us about pets or gate codes when you book. We text the photos when we finish.'
      : 'Not for the cleaning. For the free proposal it helps if someone can walk the outside with us for a few minutes; if you can’t, tell us and we’ll text you the written proposal. Let us know about pets or gate codes.',
  },
  {
    q: 'Does clearing gutters help with wildfire safety?',
    a: 'Yes. Ventura County Fire Department’s defensible-space guideline tells residents to remove dead or dry leaves and pine needles from roofs and rain gutters, because dry debris there can catch wind-blown embers.',
  },
  {
    q: 'Can you clean solar panels on the same visit?',
    a: showPrices ? `Yes. ${pricing.bundleNote} Tell us how many panels you have when you book.` : `Yes. ${offer.bundle} Tell us how many panels you have.`,
  },
  {
    q: 'How do I book?',
    a: showPrices ? `Call or text ${site.phone}, or send the booking form on this site. We reply to confirm a day and time.` : `Call or text ${site.phone}, or send the form on this site. We set a time to come out for your free proposal.`,
  },
  ...(showPrices ? [] : [guaranteeFaq]),
];

export const solarFaqs = (place = 'Thousand Oaks', local?: [number, number]) => [
  {
    q: `How much does solar panel cleaning cost in ${place}?`,
    a: showPrices
      ? `Most residential arrays in ${place} cost ${local ? range(local[0], local[1], true) : range(pricing.solar.low, pricing.solar.high, true)} to clean, depending on the number of panels, roof height and pitch, and how heavy the soiling is. Adding gutters to the same visit saves a second trip charge.`
      : proposalAnswer(place, 'the number of panels, roof height and pitch, access, and how heavy the dust, pollen or ash is'),
  },
  {
    q: 'How much output do dirty solar panels lose?',
    a: 'Researchers at the National Renewable Energy Laboratory put annual losses from soiling at up to about 7% in parts of the U.S., and NREL data summarized by Aurora Solar puts central California around 4–5%. Losses are higher right after ash fall, heavy pollen or bird droppings, which can shade whole cells.',
  },
  {
    q: 'How often should solar panels be cleaned here?',
    a: 'Once or twice a year for most homes: late spring after pollen season and again in early fall, after the dry months and before Santa Ana season. Panels under trees, near farm fields or after a nearby fire may need it every three to six months.',
  },
  {
    q: 'Will cleaning void my panel warranty?',
    a: 'Not with the right method. We use purified water and soft brushes, no pressure washers, abrasive pads or harsh soaps, and we never walk on the modules. Check your manufacturer’s care instructions; most recommend exactly this.',
  },
  {
    q: 'Why not just hose them off?',
    a: 'Tap and well water leave mineral spots as they dry, and a hose does not lift the sticky film that ash, pollen and droppings leave. Climbing up with a hose is also the riskiest way to do it.',
  },
  ...(showPrices ? [] : [guaranteeFaq]),
];
