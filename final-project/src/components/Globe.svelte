<script lang="ts">
  import countries from '../data/countries.json';
  import { ease, project, shortestTurn, toPoints } from '../lib/globe.js';

  // What one project looks like. "type" only describes the data; it adds no code.
  type Project = {
    id: string;
    title: string;
    place: string;
    lat: number;
    lng: number;
    color: string;
    href: string;
  };
  // activeId is the project whose card is open, or null.
  let { projects, activeId = null }: { projects: Project[]; activeId?: string | null } = $props();

  const COLORS: Record<string, string> = {
    land: '#a9b2b5',
    coral: '#f0705a',
    yellow: '#e8c15a',
    green: '#6fc3a6',
  };
  const shapes = countries.map(({ color, ring }) => ({ color, points: toPoints(ring) }));

  let canvas: HTMLCanvasElement;
  let paused = $state(false);
  let pinFocused = $state(false);
  // Where each marker is on screen. Empty until the globe is first drawn.
  let pins: { x: number; y: number; visible: boolean; flip: boolean }[] = $state([]);

  // These change on every frame and nothing in the markup reads them, so
  // they are plain variables instead of $state.
  const view = { lng: 62, lat: 24 };
  let turn: { start: number; fromLng: number; fromLat: number; byLng: number; byLat: number } | null = null;
  let drag: { x: number; y: number; moved: number } | null = null;

  const prefersLessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // When the globe would run into the list, it moves above it instead. Keep this
  // the same as the @media rule below and in CollectionsStage.astro.
  const STACKED = '(max-width: 1079px), (max-aspect-ratio: 139/100)';

  // Size and centre of the globe. On wide screens it runs off the right edge.
  function layout() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    return matchMedia(STACKED).matches
      ? { width, height, radius: Math.min(width, height) * 0.44, cx: width / 2, cy: height / 2 }
      : { width, height, radius: Math.max(height * 0.6, width * 0.4), cx: width * 0.6, cy: height * 0.56 };
  }

  // Builds the outline of one country, or returns null if it's all on the far side.
  function outline(points: { lng: number; lat: number }[], { cx, cy, radius }: ReturnType<typeof layout>) {
    const spots = points.map((point) => project(point.lng, point.lat, view));
    if (!spots.some((spot) => spot.z > 0)) return null;
    const path = new Path2D();
    let lastAngle: number | null = null;
    spots.forEach((spot, i) => {
      let { x, y } = spot;
      if (spot.z < 0) {
        // Hidden points slide to the globe's rim, and we follow the rim between them.
        const angle = Math.atan2(y, x);
        x = Math.cos(angle);
        y = Math.sin(angle);
        if (lastAngle !== null) {
          const step = Math.atan2(Math.sin(angle - lastAngle), Math.cos(angle - lastAngle));
          path.arc(cx, cy, radius, lastAngle, lastAngle + step, step < 0);
        }
        lastAngle = angle;
      } else {
        lastAngle = null;
      }
      if (i === 0) path.moveTo(cx + x * radius, cy + y * radius);
      else path.lineTo(cx + x * radius, cy + y * radius);
    });
    path.closePath();
    return path;
  }

  function draw() {
    const box = layout();
    const { width, height, radius, cx, cy } = box;
    const ctx = canvas.getContext('2d');
    if (!ctx || width === 0) return;

    // Sharp on high-density screens: more canvas pixels than CSS pixels.
    const density = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(width * density) || canvas.height !== Math.round(height * density)) {
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
    }
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const disc = new Path2D();
    disc.arc(cx, cy, radius, 0, Math.PI * 2);

    const ocean = ctx.createRadialGradient(cx - radius * 0.45, cy - radius * 0.6, 0, cx, cy, radius * 1.25);
    ocean.addColorStop(0, '#24282b');
    ocean.addColorStop(1, '#0c0d0e');
    ctx.fillStyle = ocean;
    ctx.fill(disc);

    ctx.save();
    ctx.clip(disc);
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = '#15181a';
    const highlights: { path: Path2D; color: string }[] = [];
    for (const { color, points } of shapes) {
      const path = outline(points, box);
      if (!path) continue;
      ctx.fillStyle = COLORS[color];
      ctx.fill(path);
      ctx.stroke(path);
      if (color !== 'land') highlights.push({ path, color });
    }

    // Shade towards the edge so it looks round, then bring the project countries back up.
    const shade = ctx.createRadialGradient(cx - radius * 0.42, cy - radius * 0.5, radius * 0.1, cx - radius * 0.1, cy - radius * 0.12, radius * 1.16);
    shade.addColorStop(0, '#0a0b0c00');
    shade.addColorStop(0.45, '#0a0b0c2e');
    shade.addColorStop(1, '#0a0b0ce0');
    ctx.fillStyle = shade;
    ctx.fill(disc);
    ctx.globalAlpha = 0.6;
    for (const { path, color } of highlights) {
      ctx.fillStyle = COLORS[color];
      ctx.fill(path);
    }
    ctx.restore();

    const rim = ctx.createLinearGradient(cx - radius * 0.7, cy - radius, cx + radius * 0.6, cy + radius * 0.8);
    rim.addColorStop(0, '#ffffffd0');
    rim.addColorStop(0.4, '#ffffff30');
    rim.addColorStop(1, '#ffffff08');
    ctx.strokeStyle = rim;
    ctx.lineWidth = 1.2;
    ctx.stroke(disc);

    pins = projects.map((item) => {
      const spot = project(item.lng, item.lat, view);
      const x = cx + spot.x * radius;
      return { x, y: cy + spot.y * radius, visible: spot.z > 0.12, flip: x > width - 130 };
    });
  }

  // Turns the globe to a project, a little off-centre so the card doesn't hide it.
  function turnTo(item: Project) {
    const byLng = shortestTurn(view.lng, item.lng - 12);
    const byLat = Math.max(-40, Math.min(40, item.lat - 10)) - view.lat;
    if (prefersLessMotion()) {
      view.lng += byLng;
      view.lat += byLat;
      draw();
    } else {
      turn = { start: performance.now(), fromLng: view.lng, fromLat: view.lat, byLng, byLat };
    }
  }

  // Runs once the component is on the page, and cleans up when it leaves.
  $effect(() => {
    if (prefersLessMotion()) paused = true;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = Math.min(50, now - last);
      last = now;
      if (turn) {
        const t = Math.max(0, Math.min(1, (now - turn.start) / 900));
        view.lng = turn.fromLng + turn.byLng * ease(t);
        view.lat = turn.fromLat + turn.byLat * ease(t);
        if (t === 1) turn = null;
        draw();
      } else if (!paused && !pinFocused && !drag && !activeId) {
        view.lng -= elapsed * 0.005;
        draw();
      }
      frame = requestAnimationFrame(tick);
    });
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  });

  // Runs again whenever a different card opens.
  $effect(() => {
    const active = projects.find((item) => item.id === activeId);
    if (active) turnTo(active);
  });

  function startDrag(event: PointerEvent) {
    turn = null;
    drag = { x: event.clientX, y: event.clientY, moved: 0 };
    canvas.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent) {
    if (!drag) return;
    view.lng -= (event.clientX - drag.x) * 0.2;
    view.lat = Math.max(-40, Math.min(50, view.lat + (event.clientY - drag.y) * 0.2));
    const moved = drag.moved + Math.abs(event.clientX - drag.x) + Math.abs(event.clientY - drag.y);
    drag = { x: event.clientX, y: event.clientY, moved };
    draw();
  }

  function endDrag(event: PointerEvent) {
    // A click that barely moved isn't a drag: it stops or starts the globe.
    if (event.type === 'pointerup' && drag && drag.moved < 5) paused = !paused;
    drag = null;
  }
</script>

<div class="globe">
  <!-- The drawing is hidden from screen readers: the links say the same thing. -->
  <canvas
    bind:this={canvas}
    aria-hidden="true"
    onpointerdown={startDrag}
    onpointermove={moveDrag}
    onpointerup={endDrag}
    onpointercancel={endDrag}
  ></canvas>

  {#each projects as item, i (item.id)}
    {#if pins[i]?.visible}
      <a
        class="pin {item.color}"
        class:flip={pins[i].flip}
        href={item.href}
        aria-label="{item.place}: {item.title}"
        style:transform="translate({pins[i].x}px, {pins[i].y}px)"
        onfocus={() => (pinFocused = true)}
        onblur={() => (pinFocused = false)}
      >
        <i></i><span>{item.place}</span>
      </a>
    {/if}
  {/each}

  <!-- Moving content needs a way to stop it (WCAG 2.2.2). Mouse and touch: click
       the globe. Keyboard and screen reader: this button, which shows on focus. -->
  <button class="button edge" type="button" onclick={() => (paused = !paused)}>
    {paused ? 'Rotate Globe' : 'Pause Rotation'}
  </button>
</div>

<style>
  .globe { position: absolute; inset: 0 0 0 27%; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: pan-y; }
  canvas:active { cursor: grabbing; }

  .pin { position: absolute; left: -22px; top: -22px; width: 44px; height: 44px; display: grid; place-items: center; color: var(--ink); }
  .pin i { width: 13px; height: 13px; border-radius: 50%; border: 2px solid var(--bg); background: var(--accent); box-shadow: 0 0 0 1.5px #fff; transition: scale 0.2s; }
  .pin:hover i { scale: 1.35; }
  .pin span { position: absolute; left: 36px; padding: 3px 9px; background: #0a0b0ce0; font-size: 0.8125rem; font-weight: 560; white-space: nowrap; }
  .pin.flip span { left: auto; right: 36px; }

  button { position: absolute; right: 1.5rem; bottom: 1.5rem; opacity: 0; pointer-events: none; }
  button:focus-visible { opacity: 1; }

  @media (max-width: 1079px), (max-aspect-ratio: 139/100) {
    .globe { position: relative; inset: auto; height: min(92vw, 80svh); }
    button { right: 1rem; bottom: 0.5rem; }
  }
</style>
