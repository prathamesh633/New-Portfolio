// Turns a JSON diagram spec (src/data/diagrams/*.json) into SVG markup.
// Titles are escaped; notes may contain trusted inline HTML.

export interface DiagramSpec {
  title: string;
  description: string;
  size: [number, number];
  zones: { x: number; y: number; w: number; h: number; label: string }[];
  nodes: { id: string; x: number; y: number; title: string; sub: string; note: string; unconfirmed?: boolean }[];
  edges: {
    from: string;
    to: string;
    d: string;
    label?: string;
    lx?: number;
    ly?: number;
    anchor?: string;
    dashed?: boolean;
  }[];
}

const NODE_W = 150;
const NODE_H = 56;

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const num = (i: number) => String(i + 1).padStart(2, '0');

const specs = import.meta.glob<DiagramSpec>('../data/diagrams/*.json', { eager: true, import: 'default' });

export function loadDiagram(name: string): DiagramSpec {
  const spec = specs[`../data/diagrams/${name}.json`];
  if (!spec) throw new Error(`Unknown diagram: ${name}`);
  return spec;
}

/** The inner SVG content (zones, edges, nodes); `id` keeps marker ids unique per page. */
export function diagramBody(spec: DiagramSpec, id: string): string {
  const zones = spec.zones
    .map(
      (z) =>
        `<rect class="dg-zone" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="4"/>` +
        `<text class="dg-zone-label" x="${z.x + 12}" y="${z.y + 20}">${escape(z.label)}</text>`,
    )
    .join('');

  const edges = spec.edges
    .map((e) => {
      const label = e.label
        ? `<text class="dg-edge-label" x="${e.lx}" y="${e.ly}" text-anchor="${e.anchor ?? 'middle'}">${escape(e.label)}</text>`
        : '';
      const cls = e.dashed ? 'dg-edge is-dashed' : 'dg-edge';
      return `<path class="${cls}" data-ref="${e.from} ${e.to}" d="${e.d}" marker-end="url(#${id}-arrow)"/>${label}`;
    })
    .join('');

  const nodes = spec.nodes
    .map(
      (n, i) =>
        `<g class="dg-node${n.unconfirmed ? ' is-unconfirmed' : ''}" data-ref="${n.id}" transform="translate(${n.x} ${n.y})">` +
        `<rect width="${NODE_W}" height="${NODE_H}" rx="4"/>` +
        `<text x="12" y="24">${escape(n.title)}</text>` +
        `<text class="dg-sub" x="12" y="42">${escape(n.sub)}</text>` +
        `<text class="dg-num" x="${NODE_W - 10}" y="18" text-anchor="end">${num(i)}</text></g>`,
    )
    .join('');

  const marker = `<defs><marker id="${id}-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="dg-arrow" d="M0 0 8 4 0 8z"/></marker></defs>`;
  return marker + zones + edges + nodes;
}
