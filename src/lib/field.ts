// Two independent depth planes let the connected nodes sit behind the portrait
// and the front edge of the particle surface wrap across the shoulders.
type Dot = { x: number; y: number; r: number; phase: number; alpha: number };
type Edge = [number, number, number];

export function drawField(back: HTMLCanvasElement, front: HTMLCanvasElement, still: boolean) {
  const a = back.getContext("2d");
  const b = front.getContext("2d");
  const hero = back.parentElement;
  const portrait = hero?.querySelector<HTMLElement>(".portrait");
  if (!a || !b || !hero || !portrait) return;
  const coarse = matchMedia("(pointer: coarse)").matches;
  let w = 0,
    h = 0,
    cx = 0,
    cy = 0,
    scale = 1,
    phone = false;
  let mx = -1,
    my = -1,
    px = 0,
    py = 0,
    start = 0,
    tick = 0;
  let frame = 0,
    visible = true,
    last = 0;
  const dots: Dot[] = [],
    edges: Edge[] = [],
    dust: Dot[] = [];
  let gradient: CanvasGradient;

  function layout() {
    const box = back.getBoundingClientRect();
    const p = portrait!.getBoundingClientRect();
    w = box.width;
    h = box.height;
    phone = w <= 760;
    cx = p.left - box.left + p.width * 0.49;
    cy = p.top - box.top + p.height * 0.47;
    scale = p.height;
    const density = Math.min(window.devicePixelRatio || 1, coarse ? 1.4 : 1.8);
    for (const canvas of [back, front]) {
      canvas.width = Math.round(w * density);
      canvas.height = Math.round(h * density);
      canvas.getContext("2d")!.setTransform(density, 0, 0, density, 0, 0);
    }
    gradient = b!.createLinearGradient(0, 0, w, 0);
    gradient.addColorStop(0, "#436aff");
    gradient.addColorStop(phone ? 0.35 : 0.49, "#276bff");
    gradient.addColorStop(phone ? 0.52 : 0.64, "#69bbff");
    gradient.addColorStop(phone ? 0.65 : 0.77, "#5661ff");
    gradient.addColorStop(phone ? 0.84 : 0.92, "#9874ff");
    gradient.addColorStop(1, "#7656ff");
    let seed = 113;
    function random() {
      seed = Math.imul(48271, seed) >>> 0;
      return seed / 4294967296;
    }
    dots.length = dust.length = edges.length = 0;
    for (let i = 0; i < (phone ? 78 : 134); i++) {
      const t = 2 * Math.PI * random();
      const distance = 0.27 + random() * 0.52;
      const x = cx + Math.cos(t) * distance * scale;
      const y = cy + Math.sin(t) * distance * scale * 0.74;
      const r = random();
      const fade =
        Math.min(1, Math.max(0, 1.25 - distance) * 1.55) *
        Math.min(1, Math.max(0, (x - (phone ? -40 : w * 0.39)) / (phone ? 80 : w * 0.18)));
      dots.push({
        x,
        y,
        r: r > 0.82 ? 2.4 + r : 0.75 + 1.25 * r,
        phase: t * 8,
        alpha: fade * (0.35 + random() * 0.65),
      });
    }
    for (let i = 0; i < dots.length; i++) {
      const near: [number, number][] = [];
      for (let j = i + 1; j < dots.length; j++) {
        const d = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y) / scale;
        if (d < 0.248) near.push([j, d]);
      }
      near.sort((c, d) => c[1] - d[1]);
      near.slice(0, 4).forEach(([j, d]) => {
        edges.push([i, j, Math.min(dots[i].alpha, dots[j].alpha) * (1 - 2.65 * d)]);
      });
    }
    for (let i = 0; i < (phone ? 150 : 440); i++) {
      dust.push({
        x: random() * w,
        y: (random() - 0.5) * scale * 1.65,
        r: 0.3 + random() ** 3 * 1.2,
        phase: random() * 6.28,
        alpha: random() * 0.78,
      });
    }
    render(tick);
  }

  function render(time: number) {
    if (!w || !h) return;
    const context = a!;
    const surface = b!;
    context.clearRect(0, 0, w, h);
    surface.clearRect(0, 0, w, h);
    if (!still && !coarse && mx >= 0) {
      const light = context.createRadialGradient(mx, my, 0, mx, my, 300);
      light.addColorStop(0, "#487fff18");
      light.addColorStop(1, "#487fff00");
      context.globalAlpha = 1;
      context.fillStyle = light;
      context.fillRect(mx - 300, my - 300, 600, 600);
    }
    const dx = mx > 0 ? mx / w - 0.5 : 0;
    const dy = my > 0 ? my / h - 0.5 : 0;
    px += (dx - px) * 0.075;
    py += (dy - py) * 0.075;
    if (!still && !coarse) {
      portrait!.style.translate = px * 9 + "px " + py * 7 + "px";
    }
    const coords = dots.map((dot) => {
      const interest = Math.max(0, 1 - Math.hypot(dot.x - mx, dot.y - my) / 168);
      const x = dot.x + Math.cos(time * 0.29 + dot.phase) * 7 + px * 27 + (mx - dot.x) * 0.18 * interest;
      const y = dot.y + Math.sin(time * 0.4 + dot.phase) * 7 + py * 24 + (my - dot.y) * 0.18 * interest;
      return { x, y, interest };
    });
    context.lineWidth = phone ? 0.65 : 0.85;
    for (const [i, j, alpha] of edges) {
      const p = coords[i],
        q = coords[j];
      context.globalAlpha = Math.min(1, alpha * (0.76 + p.interest + q.interest));
      context.strokeStyle = p.x > cx + scale * 0.12 ? "#9981fd" : "#488cff";
      context.beginPath();
      context.moveTo(p.x, p.y);
      context.lineTo(q.x, q.y);
      context.stroke();
    }
    dots.forEach((dot, i) => {
      const { x, y, interest } = coords[i];
      const color = x > cx + scale * 0.15 ? "#9165ff" : "#327aff";
      context.globalAlpha = Math.min(
        1,
        dot.alpha * (0.9 + 0.19 * Math.sin(time + dot.phase)) + interest * 0.7,
      );
      const r = dot.r * (phone ? 0.76 : 1) + interest * 1.5;
      if (r > 1.6) {
        const glow = context.createRadialGradient(x, y, 0, x, y, 6 * r);
        glow.addColorStop(0, color + "ef");
        glow.addColorStop(0.24, color + "6d");
        glow.addColorStop(1, color + "00");
        context.fillStyle = glow;
        context.fillRect(x - 6 * r, y - 6 * r, 12 * r, 12 * r);
      }
      context.fillStyle = r > 2.5 ? "#c8ddff" : color;
      context.beginPath();
      context.arc(x, y, r, 0, Math.PI * 2);
      context.fill();
    });
    surface.fillStyle = gradient;
    for (const dot of dust) {
      const x = dot.x + Math.sin(dot.phase + time * 0.13) * 8;
      const y = cy + scale * 0.17 + dot.y + Math.cos(dot.phase + time * 0.2) * 8;
      const right = phone ? 1 : Math.max(0, Math.min(1, (x / w - 0.32) * 4));
      const clearFace = Math.min(
        1,
        Math.max(0, Math.hypot((x - cx) * 1.45, y - cy + scale * 0.12) / scale - 0.31) * 8,
      );
      surface.globalAlpha =
        dot.alpha * right * clearFace * (0.74 + 0.26 * Math.sin(dot.phase + time * 0.55));
      surface.fillRect(x, y, dot.r, dot.r);
    }
    // Project the curves of a twisted sheet, using both the strands and their samples.
    // The tight bends form the highlights where many lines converge.
    const rows = phone ? 25 : 41;
    const step = phone ? 4 : 5;
    const span = phone ? w * 1.05 : Math.min(w * 0.78, scale * 1.91);
    surface.strokeStyle = gradient;
    surface.lineWidth = 0.65;
    const drift = time * 0.21;
    for (let j = 0; j < rows; j++) {
      const v = j / (rows - 1) - 0.5;
      const z = 0.5 + 0.5 * Math.cos(v * 5.7);
      surface.beginPath();
      for (let i = 0; i <= span + step; i += step) {
        const x = w - i;
        const u = (x - cx) / scale;
        const offset = Math.sin(4.4 * u + 0.32 * Math.cos(drift) - 0.5 + v * 1.65);
        const fold = Math.sin(7.5 * u - 0.32 * Math.sin(drift) + 0.75 + v * 2.85);
        const rise = 0.34 + 0.084 * offset + 0.08 * fold - 0.14 * u - 0.24 * u * u;
        const y =
          cy +
          scale * (rise + 0.055 * v + 0.023 * Math.sin(drift + 5 * v + u * 5)) +
          py * 19 * z +
          px * 22 * fold;
        if (i === 0) surface.moveTo(x, y);
        else surface.lineTo(x, y);
        const bright = (i / step + j * 71) % 13 === 0;
        const r = bright ? 1.95 : 0.85 + 0.46 * z;
        surface.globalAlpha = bright ? 0.81 : 0.22 + 0.33 * z;
        surface.fillRect(x, y, r, r);
      }
      surface.globalAlpha = 0.048 + 0.1 * z;
      surface.stroke();
    }
    surface.globalAlpha = 1;
  }
  function animate(now: number) {
    if (!start) start = now;
    if (now - last > (coarse ? 60 : 38)) {
      tick += Math.min(100, now - start) * 0.001;
      render(tick);
      start = last = now;
    }
    frame = requestAnimationFrame(animate);
  }
  function schedule() {
    cancelAnimationFrame(frame);
    if (!still && !document.hidden && visible) frame = requestAnimationFrame(animate);
  }
  const pointer = (e: PointerEvent) => {
    const r = back.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
  };
  const reset = () => {
    mx = my = -1;
  };
  const sizes = new ResizeObserver(layout);
  sizes.observe(hero);
  sizes.observe(portrait);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(hero);
  if (!still && !coarse) {
    hero.addEventListener("pointermove", pointer);
    hero.addEventListener("pointerleave", reset);
  }
  document.addEventListener("visibilitychange", schedule);
  layout();
  schedule();
  return {
    setStill(value: boolean) {
      still = value;
      if (value) {
        hero.removeEventListener("pointermove", pointer);
        hero.removeEventListener("pointerleave", reset);
      } else if (!coarse) {
        hero.addEventListener("pointermove", pointer);
        hero.addEventListener("pointerleave", reset);
      }
      schedule();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      hero.removeEventListener("pointermove", pointer);
      hero.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", schedule);
      portrait.style.removeProperty("translate");
    },
  };
}
