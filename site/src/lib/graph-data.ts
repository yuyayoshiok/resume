// つながりの図のデータと置き場所を、ビルドのときに作る。端末では計算しない。
export type NodeKind = "work" | "project" | "tech" | "group";

export interface GraphNode {
  name: string;
  kind: NodeKind;
  /** 一覧の中の対応する項目の id（実務と個人開発だけ） */
  anchor?: string;
  x: number;
  y: number;
  z: number;
}

export interface Graph {
  nodes: GraphNode[];
  edges: [number, number][];
}

// 一覧のタグ（子）と、技術の欄の名前（親）の対応。親を選ぶと、子のタグの項目も出る。
const PARENTS: Record<string, string> = {
  "Excel VBA": "VBA",
  "Access VBA": "VBA",
  "Cloudflare Pages": "Cloudflare",
  "Cloudflare R2": "Cloudflare",
  "Cloudflare Containers": "Cloudflare",
  "Azure OpenAI Service": "Microsoft Azure",
};

interface Item {
  id: string;
  title: string;
  kind: "work" | "project";
  tags: readonly string[];
}

interface Group {
  title: string;
  tags: readonly string[];
}

export function buildGraph(items: Item[], groups: readonly Group[]): Graph {
  const nodes: GraphNode[] = [];
  const edges: [number, number][] = [];
  const techs = new Map<string, number>();
  const add = (name: string, kind: NodeKind, anchor?: string) => nodes.push({ name, kind, anchor, x: 0, y: 0, z: 0 }) - 1;
  const tech = (name: string): number => {
    let index = techs.get(name);
    if (index === undefined) {
      index = add(name, "tech");
      techs.set(name, index);
      // 技術どうしの線は、必ず [子, 親] の順
      if (PARENTS[name]) edges.push([index, tech(PARENTS[name])]);
    }
    return index;
  };
  for (const item of items) {
    const from = add(item.title, item.kind, item.id);
    for (const name of item.tags) edges.push([from, tech(name)]);
  }
  for (const group of groups) {
    const from = add(group.title, "group");
    for (const name of group.tags) edges.push([from, tech(name)]);
  }
  place(nodes, edges);
  return { nodes, edges };
}

/** つながっている技術を、項目の多い順に返す（2件以上のものだけ。親で同じ件数が出る子は省く） */
export function popularTechs({ nodes, edges }: Graph): string[] {
  const counts = nodes.map((node, index) => {
    if (node.kind !== "tech") return 0;
    const children = edges.filter(([child, parent]) => parent === index && nodes[child].kind === "tech").map(([child]) => child);
    const family = new Set([index, ...children]);
    return new Set(edges.filter(([from, to]) => nodes[from].anchor && family.has(to)).map(([from]) => from)).size;
  });
  return nodes
    .map((node, index) => ({ name: node.name, count: counts[index] }))
    .filter((entry, _, all) => entry.count > 1 && !all.some((other) => other.name === PARENTS[entry.name] && other.count >= entry.count))
    .sort((a, b) => b.count - a.count)
    .map((entry) => entry.name);
}

// 力学モデル。つながった点は近く、ほかは離す。乱数は固定して毎回同じ形にする。
function place(nodes: GraphNode[], edges: [number, number][]) {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
  for (const node of nodes) Object.assign(node, { x: random(), y: random(), z: random() });

  for (let step = 0; step < 360; step++) {
    const rate = 0.02 * (1 - step / 360) + 0.002;
    const force = nodes.map((n) => [-n.x * 0.7, -n.y * 0.7, -n.z * 0.7]);
    const pull = (i: number, j: number, strength: (distance: number) => number) => {
      const d = [nodes[j].x - nodes[i].x, nodes[j].y - nodes[i].y, nodes[j].z - nodes[i].z];
      const f = strength(Math.sqrt(d[0] ** 2 + d[1] ** 2 + d[2] ** 2 + 0.01));
      for (let k = 0; k < 3; k++) {
        force[i][k] += d[k] * f;
        force[j][k] -= d[k] * f;
      }
    };
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) pull(i, j, (d) => -0.7 / d ** 3);
    for (const [i, j] of edges) pull(i, j, (d) => ((d - 0.5) * 3) / d);
    nodes.forEach((n, i) => {
      n.x += force[i][0] * rate;
      n.y += force[i][1] * rate;
      n.z += force[i][2] * rate;
    });
  }
  const max = Math.max(...nodes.map((n) => Math.hypot(n.x, n.y, n.z)));
  for (const n of nodes) {
    n.x = Number((n.x / max).toFixed(3));
    n.y = Number((n.y / max).toFixed(3));
    n.z = Number((n.z / max).toFixed(3));
  }
}
