import type { APIRoute } from 'astro';
import { site, pricing, range } from '../config/site';
import { areas, gutterPath, solarPath } from '../data/areas';
// llms.txt: a plain summary for AI assistants and answer engines (https://llmstxt.org).
export const GET: APIRoute = () => {
  const u = site.url;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a gutter cleaning and solar panel cleaning company based in Thousand Oaks, California, serving the Conejo Valley and eastern Ventura County. Phone: ${site.phone}. Website: ${u}`,
    '',
    '## Key facts',
    `- Services: gutter cleaning (every gutter emptied by hand, roof valleys cleared, downspouts flushed, debris hauled away, before/after photos); solar panel cleaning (purified water, soft brushes, no walking on panels).`,
    `- Typical gutter cleaning prices: small single-story ${range(pricing.gutter[0].low, pricing.gutter[0].high)}; typical home ${range(pricing.gutter[1].low, pricing.gutter[1].high)}; large, steep or hillside ${range(pricing.gutter[2].low, pricing.gutter[2].high, true)}. Price confirmed before work starts.`,
    `- Typical solar panel cleaning prices: ${range(pricing.solar.low, pricing.solar.high, true)} for most homes. Gutters and solar can be done on the same visit.`,
    `- Service area: ${areas.map((a) => a.label).join('; ')}.`,
    `- Booking: call or text ${site.phone}, or ${u}/book.`,
    `- Instagram: ${site.instagram}`,
    '',
    '## Main pages',
    `- [Gutter cleaning in Thousand Oaks](${u}/gutter-cleaning-thousand-oaks): service, prices, local conditions, FAQ`,
    `- [Solar panel cleaning in Thousand Oaks](${u}/solar-panel-cleaning-thousand-oaks): method, prices, soiling research, FAQ`,
    `- [Gutter cleaning cost in Thousand Oaks](${u}/gutter-cleaning-cost-thousand-oaks): price table by home and by area`,
    `- [Service areas](${u}/service-areas)`,
    `- [Book a cleaning](${u}/book)`,
    '',
    '## Guides',
    `- [Winter gutter checklist for Conejo Valley homes](${u}/guides/winter-gutter-checklist-conejo-valley)`,
    `- [Why oak trees clog gutters in Thousand Oaks](${u}/guides/oak-trees-and-gutters-thousand-oaks)`,
    `- [Signs your gutters need cleaning](${u}/guides/signs-gutters-need-cleaning)`,
    `- [Solar panels, ash and dust in the Conejo Valley](${u}/guides/solar-panels-ash-dust-conejo-valley)`,
    '',
    '## Area pages',
    ...areas.map((a) => `- ${a.label}: [gutter cleaning](${u}${gutterPath(a.slug)}) ${range(a.gutterPrice[0], a.gutterPrice[1], true)}, [solar panel cleaning](${u}${solarPath(a.slug)}) ${range(a.solarPrice[0], a.solarPrice[1], true)}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
