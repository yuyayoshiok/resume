// つながりの図を Canvas 2D に描く。動くのは、最初の登場、指やマウスで回したとき、選んだときだけ。
import type { Graph, GraphNode } from "../lib/graph-data";

interface Point extends GraphNode {
  links: Set<Point>;
  /** この技術を親にしている技術も含めた、実務と個人開発 */
  items: Point[];
  width: number;
  sx: number;
  sy: number;
  sz: number;
  scale: number;
}

export function start(canvas: HTMLCanvasElement, data: Graph, buttons: HTMLButtonElement[], out: HTMLElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas 2d is not available");
  const ctx = context;

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const style = getComputedStyle(document.documentElement);
  const color = (name: string) => style.getPropertyValue(name).trim();
  const INK = color("--ink");
  const SUB = color("--sub");
  const ACCENT = color("--accent");
  const MARK = color("--mark");
  const GROUND = color("--ground");
  const FONT = color("--font-sans");
  const isItem = (n: Point) => n.kind === "work" || n.kind === "project";
  const fontOf = (n: Point, strong: boolean) => `${strong ? 600 : 400} ${isItem(n) ? 12.5 : 11.5}px ${FONT}`;

  const nodes: Point[] = data.nodes.map((n) => ({ ...n, links: new Set(), items: [], width: 0, sx: 0, sy: 0, sz: 0, scale: 1 }));
  const edges = data.edges.map(([a, b]) => [nodes[a], nodes[b]] as const);
  for (const [a, b] of edges) {
    a.links.add(b);
    b.links.add(a);
  }
  for (const node of nodes) {
    if (node.kind !== "tech") continue;
    const children = edges.filter(([a, b]) => b === node && a.kind === "tech").map(([a]) => a);
    node.items = [...new Set([node, ...children].flatMap((t) => [...t.links].filter(isItem)))];
  }
  for (const node of nodes) {
    ctx.font = fontOf(node, isItem(node));
    node.width = ctx.measureText(node.name).width;
  }

  let angle = 0.6;
  let tilt = 0.25;
  let velocity = 0;
  let goal: number | null = null;
  let grow = still ? 1 : 0;
  let selected: Point | null = null;
  let hovered: Point | null = null;
  let visible = true;
  let frame = 0;
  let last = performance.now();
  let drag: { x: number; y: number; angle: number; tilt: number; moved: number; lastX: number; lastTime: number } | null = null;
  let width = 0;
  let height = 0;

  const focus = () => selected ?? hovered;
  const lit = (n: Point) => {
    const c = focus();
    return !c || n === c || c.links.has(n) || c.items.includes(n);
  };
  const radius = (n: Point) => (n.kind === "tech" ? 2.5 + Math.min(n.links.size, 5) * 0.7 : n.kind === "group" ? 4 : 7) * n.scale;

  function project(n: Point) {
    const x = n.x * Math.cos(angle) + n.z * Math.sin(angle);
    const depth = -n.x * Math.sin(angle) + n.z * Math.cos(angle);
    const y = n.y * Math.cos(tilt) - depth * Math.sin(tilt);
    const z = n.y * Math.sin(tilt) + depth * Math.cos(tilt);
    const eased = grow * grow * (3 - 2 * grow);
    const r = Math.min(width, height) * 0.38;
    n.scale = 3.2 / (3.2 + z);
    n.sx = width / 2 + x * r * n.scale * eased;
    n.sy = height / 2 + y * r * n.scale * eased;
    n.sz = z;
  }

  function draw() {
    frame = 0;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const now = performance.now();
    const elapsed = Math.min(50, now - last);
    last = now;
    if (grow < 1) grow = Math.min(1, grow + elapsed / 1500);
    if (goal !== null) {
      const turn = Math.atan2(Math.sin(goal - angle), Math.cos(goal - angle));
      angle += turn * 0.08;
      tilt += (0.2 - tilt) * 0.08;
      if (Math.abs(turn) < 0.004 && Math.abs(0.2 - tilt) < 0.004) goal = null;
    } else if (!drag) {
      angle += velocity;
      velocity *= 0.94;
      if (Math.abs(velocity) < 0.0002) velocity = 0;
    }

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    nodes.forEach(project);
    const c = focus();

    for (const [a, b] of edges) {
      const on = c !== null && (a === c || b === c || (lit(a) && lit(b)));
      const near = 1 - (a.sz + b.sz + 2) / 4;
      ctx.strokeStyle = on ? INK : SUB;
      ctx.lineWidth = on ? 1.5 : 1;
      ctx.globalAlpha = on ? 0.8 : c ? 0.07 : 0.15 + near * 0.3;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // 奥の点から描く
    const order = [...nodes].sort((a, b) => b.sz - a.sz);
    for (const n of order) {
      const r = radius(n);
      ctx.globalAlpha = lit(n) ? 0.55 + 0.45 * (1 - (n.sz + 1) / 2) : 0.25;
      ctx.beginPath();
      if (n.kind === "group") ctx.rect(n.sx - r, n.sy - r, r * 2, r * 2);
      else ctx.arc(n.sx, n.sy, n.kind === "project" ? r - 1.5 : r, 0, Math.PI * 2);
      // 実務は塗りつぶし、個人開発は輪。色だけでなく形でも分ける
      ctx.fillStyle = n === c ? MARK : n.kind === "work" ? INK : n.kind === "group" ? SUB : GROUND;
      ctx.fill();
      if (n.kind === "project" || n.kind === "tech" || n === c) {
        ctx.strokeStyle = n === c ? INK : n.kind === "project" ? ACCENT : SUB;
        ctx.lineWidth = n.kind === "project" ? 3 : 1.5;
        ctx.stroke();
      }
    }

    // 名前は大事な順、手前の順に置き、重なるものは出さない。選んだ点の名前は必ず出す
    if (grow > 0.9) {
      // 一覧の先頭の実務（代表の仕事）は、ほかの項目より先に名前を置く
      const rank = (n: Point) => (n === c ? 4 : 0) + (isItem(n) ? 2 : 0) + (n === nodes[0] ? 1 : 0);
      const placed: number[][] = [];
      for (const n of order.reverse().sort((a, b) => rank(b) - rank(a) || a.sz - b.sz)) {
        if (c ? !lit(n) : !isItem(n) && (n.links.size < 2 || n.sz > 0.2)) continue;
        const r = radius(n);
        let x = n.sx + r + 6;
        if (x + n.width > width - 8) x = n.sx - r - 6 - n.width;
        if (n === c) x = Math.max(8, Math.min(x, width - 8 - n.width));
        const y = n.sy + 4;
        const box = [x - 4, y - 14, x + n.width + 4, y + 6];
        if (n !== c && (x < 8 || placed.some((p) => box[0] < p[2] && box[2] > p[0] && box[1] < p[3] && box[3] > p[1]))) continue;
        placed.push(box);
        ctx.globalAlpha = 0.86;
        ctx.fillStyle = GROUND;
        ctx.fillRect(box[0], box[1] + 2, n.width + 8, 16);
        ctx.globalAlpha = 1;
        ctx.font = fontOf(n, isItem(n) || n === c);
        ctx.fillStyle = isItem(n) || n === c ? INK : SUB;
        ctx.fillText(n.name, x, y);
      }
    }
    ctx.globalAlpha = 1;

    const moving = grow < 1 || goal !== null || (!drag && velocity !== 0);
    if (moving && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function redraw() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }

  function link(node: Point, label: string) {
    const a = document.createElement("a");
    a.href = `#${node.anchor}`;
    a.textContent = label;
    return a;
  }

  // 選んだ点を、図、ボタン、下の一覧に同時に反映する
  function select(node: Point | null) {
    selected = node === selected ? null : node;
    hovered = null;
    for (const n of nodes) {
      if (!n.anchor) continue;
      const hit = selected !== null && (n === selected || selected.links.has(n) || selected.items.includes(n));
      document.getElementById(n.anchor)?.classList.toggle("hit", hit);
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.textContent === selected?.name));
    out.replaceChildren();
    if (selected) {
      if (!still) goal = Math.PI - Math.atan2(selected.x, selected.z);
      const text = document.createElement("p");
      out.append(text);
      if (selected.kind === "tech") {
        const { name, items } = selected;
        text.textContent = items.length ? `${name} を使ったもの（${items.length}件）` : `${name} は「使っている技術」に載せています。実務と個人開発の項目には、このタグはありません。`;
        out.append(...items.map((item) => link(item, item.name)));
      } else {
        const names = [...selected.links].filter((n) => n.kind === "tech").map((n) => n.name);
        text.textContent = `${selected.name}：${names.join("、")}`;
        if (selected.anchor) out.append(link(selected, "この項目を読む"));
      }
    }
    redraw();
  }

  for (const button of buttons) {
    button.addEventListener("click", () => select(nodes.find((n) => n.kind === "tech" && n.name === button.textContent) ?? null));
  }

  function nodeAt(event: PointerEvent, reach: number) {
    const box = canvas.getBoundingClientRect();
    let best: Point | null = null;
    let distance = reach;
    for (const n of nodes) {
      const d = Math.hypot(n.sx - (event.clientX - box.left), n.sy - (event.clientY - box.top));
      if (d < distance) {
        distance = d;
        best = n;
      }
    }
    return best;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, angle, tilt, moved: 0, lastX: e.clientX, lastTime: e.timeStamp };
    goal = null;
    velocity = 0;
    canvas.setPointerCapture(e.pointerId);
    redraw();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!e.isPrimary) return;
    if (!drag) {
      if (e.pointerType !== "mouse" || selected) return;
      const node = nodeAt(e, 18);
      if (node === hovered) return;
      hovered = node;
      canvas.style.cursor = node ? "pointer" : "grab";
      redraw();
      return;
    }
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
    velocity = (e.clientX - drag.lastX) * 0.007;
    drag.lastX = e.clientX;
    drag.lastTime = e.timeStamp;
    angle = drag.angle + dx * 0.007;
    tilt = Math.max(-1, Math.min(1, drag.tilt + dy * 0.004));
    redraw();
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!e.isPrimary || !drag) return;
    const tap = drag.moved < 6;
    if (still || tap || e.timeStamp - drag.lastTime > 80) velocity = 0;
    drag = null;
    if (tap) select(nodeAt(e, 26) ?? selected);
    redraw();
  });
  canvas.addEventListener("pointercancel", () => {
    drag = null;
    velocity = 0;
    redraw();
  });
  canvas.addEventListener("pointerleave", () => {
    if (!hovered) return;
    hovered = null;
    redraw();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) redraw();
  }).observe(canvas);
  document.addEventListener("visibilitychange", redraw);
  new ResizeObserver(redraw).observe(canvas);
  redraw();
}
