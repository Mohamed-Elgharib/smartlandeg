/**
 * Motion: everything on the page that answers to the scroll.
 *
 * world.css draws the resting pose; this file moves things off it, and it does
 * so by writing the moving property itself (`transform`, `rotate`, `opacity`)
 * on the one element that moves. That is deliberate. A custom property set on a
 * tile is inherited by every shape of the drawing inside it, and the browser
 * re-styles all of them: measured here, about 16 ms for one scene, a whole
 * frame, where the direct write costs 0.03 ms.
 *
 *   .reveal             rises into place from the fold, scrubbed by the scroll;
 *                       gets `.is-in` once it has come on screen (fades it in, once)
 *   [data-scene]        its drawing slides behind its frame, its product drifts and
 *                       leans; `.is-live` while on screen, and the drawing's own
 *                       animations are paused whenever it is not. Its endless
 *                       loops are stepped from here at 30 a second (see `sync`)
 *   [data-p]            the same travel for a photo (`.shot`), a badge, a `.spin`
 *   [data-band]         its rows slide sideways and lean into a fast scroll
 *   [data-stack]        each child's `[data-cover="sink"]` shrinks back and its
 *                       `[data-cover="shade"]` darkens as the next card covers it
 *   .scroll-meter       how far down the page we are
 *
 * A drawing can still ask for two values in its own CSS, and gets them on
 * exactly the elements whose rules use them (they are registered in world.css
 * and do not inherit):
 *
 *   --p         0 → 1 as its tile travels up through the viewport
 *   --mx, --my  -1 → 1, the pointer over a `[data-pointer]` tile (fine pointers only)
 *
 * A visitor who prefers reduced motion gets none of it.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const canObserve = 'IntersectionObserver' in window;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/* --- smooth scrolling ------------------------------------------------------
   Wheels and trackpads only: a finger already scrolls smoothly, and taking
   that over makes phones feel wrong. Nested scrollers (the product panel)
   keep their own native scroll. */
export const lenis =
  !reduced && finePointer
    ? new Lenis({ autoRaf: true, autoToggle: true, anchors: true, allowNestedScroll: true, stopInertiaOnNavigate: true, lerp: 0.115 })
    : null;

/* --- reveal ---------------------------------------------------------------- */

const reveals = [...document.querySelectorAll<HTMLElement>('.reveal')];

if (reduced || !canObserve) {
  reveals.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.style.transitionDelay = `${Number(el.dataset.delay ?? 0)}ms`;
        el.classList.add('is-in');
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -4% 0px', threshold: 0.02 },
  );
  reveals.forEach((el) => io.observe(el));
}

/* --- the scroll loop ---------------------------------------------------------
   This runs on every frame of a scroll, so: measure everything first, then
   write; write only what changed; and write real properties, never inherited
   custom ones (see the note at the top of the file). */

type Moving = HTMLElement | SVGElement;

const OWNER = '[data-scene], [data-p]';
const stackEls = [...document.querySelectorAll<HTMLElement>('[data-stack]')];
const meter = document.querySelector<HTMLElement>('.scroll-meter');
const sceneEls = [...document.querySelectorAll<HTMLElement>(OWNER)];

if (reduced || !canObserve) {
  sceneEls.forEach((el) => el.classList.add('is-live'));
} else {
  const root = getComputedStyle(document.documentElement);
  const rem = parseFloat(root.fontSize) || 16;
  /** 1, or -1 in a right-to-left page: sideways movement is mirrored. */
  const dir = root.getPropertyValue('--reveal-dir').trim() === '-1' ? -1 : 1;

  /* Which elements a drawing's own CSS moves with `--p`, and with the pointer. */
  const usesP: string[] = [];
  const usesPointer: string[] = [];
  const collect = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        const text = rule.style.cssText;
        if (/var\(--p\s*[,)]/.test(text)) usesP.push(rule.selectorText);
        if (/var\(--m[xy]\s*[,)]/.test(text)) usesPointer.push(rule.selectorText);
      } else if ('cssRules' in rule) collect((rule as CSSGroupingRule).cssRules);
    }
  };
  for (const style of document.body.querySelectorAll('style')) {
    try {
      if (style.sheet) collect(style.sheet.cssRules);
    } catch {
      /* a sheet we may not read moves nothing */
    }
  }
  const matching = (scope: Element, selectors: string[]) => {
    if (!selectors.length) return [];
    try {
      return [...scope.querySelectorAll<Moving>(selectors.join(','))].filter((el) => el.closest('.scene'));
    } catch {
      return [];
    }
  };

  /** One thing that moves as its tile travels, and how. */
  interface Part {
    el: Moving;
    kind: 'drawing' | 'product' | 'shot' | 'turn' | 'glyph';
    /** drawing: how far it slides, in % of its height. */
    depth: number;
    /** drawing: how much larger than its frame it is drawn. */
    zoom: number;
    /** Its height in px, measured in `survey`: distances are written in px,
        because a transform in % sends the browser back to lay the element out. */
    size: number;
  }
  interface Row {
    el: HTMLElement;
    owner: Mover;
    /** How far the row travels across the screen, in vw, signed. */
    travel: number;
    last: string;
  }
  /** A `[data-scene]` or `[data-p]` element, and the parts of it that move. */
  type Loop = { a: Animation; every: number; last: number };
  interface Mover {
    el: HTMLElement;
    scene: boolean;
    parts: Part[];
    /** Elements inside the drawing that take `--p`. */
    inner: Moving[];
    /** The drawing's own animations, fetched the first time they are needed,
        and which of them loop for ever. */
    anims: Animation[] | null;
    loops: Loop[];
    sp: number;
    p: string;
    next: number;
    onScreen: boolean;
    covered: boolean;
    live: boolean | null;
  }
  /** A reveal's place in the document, ignoring the transform this file gives it. */
  interface Slot {
    el: HTMLElement;
    top: number;
    /** How far below its place it starts, in px. */
    rise: number;
    last: number;
  }
  interface Card {
    sink: HTMLElement | null;
    shade: HTMLElement | null;
    el: HTMLElement;
    mover: Mover | undefined;
    last: number;
    next: number;
  }

  const movers = new Map<HTMLElement, Mover>();
  const rows: Row[] = [];
  for (const el of sceneEls) {
    const own = (node: Element) => node.closest(OWNER) === el;
    const scene = el.hasAttribute('data-scene');
    const find = (selector: string) => [...el.querySelectorAll<Moving>(selector)].filter(own);
    const parts: Part[] = [];
    const add = (kind: Part['kind'], els: Moving[]) => {
      for (const part of els) {
        const style = kind === 'drawing' ? getComputedStyle(part) : null;
        parts.push({
          el: part,
          kind,
          depth: parseFloat(style?.getPropertyValue('--depth') ?? '') || 9,
          zoom: parseFloat(style?.getPropertyValue('--zoom') ?? '') || 1.12,
          size: 0,
        });
      }
    };
    if (scene) {
      add('drawing', find('.scene > svg'));
      add('product', find('.hero__product'));
    }
    add('shot', find('.shot').filter((shot) => shot.parentElement === el));
    add('turn', find('.badge svg, .spin'));
    if (el.matches('.spin')) add('turn', [el]);
    add('glyph', find('.band__glyph'));

    const mover: Mover = {
      el, scene, parts,
      inner: matching(el, usesP).filter(own),
      anims: null, loops: [], sp: -1, p: '', next: 0.5, onScreen: false, covered: false, live: null,
    };
    movers.set(el, mover);
    for (const row of find('.band__row') as HTMLElement[]) {
      rows.push({ el: row, owner: mover, travel: parseFloat(getComputedStyle(row).getPropertyValue('--travel')) || -46, last: '' });
    }
  }

  const stacks = stackEls.map((stack) =>
    ([...stack.children] as HTMLElement[]).map<Card>((el) => ({
      el,
      sink: el.querySelector<HTMLElement>('[data-cover="sink"]'),
      shade: el.querySelector<HTMLElement>('[data-cover="shade"]'),
      mover: movers.get(el),
      last: -1,
      next: 0,
    })),
  );

  let slots: Slot[] = [];
  let vh = window.innerHeight;
  let vw = document.documentElement.clientWidth;
  let maxScroll = 0;

  const layoutTop = (el: HTMLElement) => {
    let y = 0;
    for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) y += node.offsetTop;
    return y;
  };

  const survey = () => {
    vh = window.innerHeight;
    vw = document.documentElement.clientWidth;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    for (const m of movers.values()) {
      for (const part of m.parts) {
        // A drawing fills its `.scene`; measure that, which carries no transform.
        const box = part.kind === 'drawing' ? part.el.parentElement : part.el;
        part.size = (box as HTMLElement | null)?.offsetHeight ?? 0;
      }
      m.sp = -1;
    }
    slots = reveals.map((el) => ({
      el,
      top: layoutTop(el),
      // A staggered row rises as a cascade: later tiles start further down.
      rise: (3.5 + (Number(el.dataset.delay ?? 0) / 80) * 2.5) * rem,
      last: -1,
    }));
  };

  /** A drawing's own animations run only while it can be seen.

      Its entrances play as the browser plays them. Its endless loops (a sway,
      a drift, slow rays) do not: one moving shape makes the browser repaint
      the whole drawing, and at 60 times a second that alone was most of a
      frame's budget (12 ms for the home page's sun, 8 ms stepped). So the
      loops are kept paused and stepped from here, all in the same frame: 30
      times a second, fewer for the slow ones (rays that take two minutes to
      turn do not need sixty pictures a second, and they are the biggest
      shapes in the drawing), and not at all while the page is scrolling, when
      the scroll is the motion. Pausing through the animations themselves costs nothing;
      pausing from CSS, by a class on the tile, re-styles the whole drawing
      each time (7–9 ms, measured). */
  let scrolling = false;
  /** While the opening screen is up, entrances wait behind it. */
  let holding = document.documentElement.classList.contains('intro-hold');
  /** Steps a loop sits out, by how long one turn of it takes: every tick,
      every second, or every fourth. All on the same ticks, so the drawing is
      repainted 30 times a second and never in between. */
  const pace = (a: Animation) => {
    const d = Number(a.effect?.getComputedTiming().duration ?? 0);
    return d >= 60000 ? 4 : d >= 8000 ? 2 : 1;
  };
  const sync = (m: Mover) => {
    if (!m.anims) {
      const all = m.el
        .getAnimations({ subtree: true })
        .filter((a) => ((a.effect as KeyframeEffect | null)?.target as Element | null)?.closest('.scene'));
      const endless = all.filter((a) => a.effect?.getComputedTiming().iterations === Infinity);
      m.anims = all.filter((a) => !endless.includes(a));
      m.loops = endless.map((a) => ({ a, every: pace(a), last: 0 }));
      for (const a of endless) a.pause();
    }
    const run = m.live === true && !holding;
    for (const a of m.anims) {
      if (run && a.playState === 'paused') a.play();
      else if (!run && a.playState === 'running') a.pause();
    }
  };

  const TICK = 33; // ms
  let stepping = false;
  let tick = 0;
  let lastTick = 0;
  const step = (now: number) => {
    stepping = false;
    if (scrolling || holding) return;
    const due = now - lastTick >= TICK - 4;
    if (due) {
      lastTick = now;
      tick++;
    }
    let any = false;
    for (const m of live) {
      if (m.live !== true || !m.loops.length) continue;
      any = true;
      if (!due) continue;
      for (const l of m.loops) {
        if (tick % l.every) continue;
        // After a pause (off screen, a scroll) pick up where it stopped.
        l.a.currentTime = Number(l.a.currentTime ?? 0) + Math.min(now - l.last, TICK * l.every * 2);
        l.last = now;
      }
    }
    if (any) startStepping();
  };
  const startStepping = () => {
    if (stepping) return;
    stepping = true;
    requestAnimationFrame(step);
  };

  const setLive = (m: Mover) => {
    if (!m.scene) return;
    const on = m.onScreen && !m.covered;
    if (on === m.live) return;
    m.live = on;
    m.el.classList.toggle('is-live', on);
    sync(m);
    if (on) startStepping();
  };

  /* Always `transform`, in px: that is the one change the browser can hand
     straight to the compositor without laying the element out again. */
  const pose = (part: Part, sp: number) => {
    const style = part.el.style;
    switch (part.kind) {
      case 'drawing':
        style.transform = `translate3d(0,${(((sp - 0.5) * part.depth) / 100 * part.size).toFixed(1)}px,0) scale(${part.zoom})`;
        break;
      case 'product':
        style.transform = `translate3d(0,${((0.5 - sp) * 0.1 * part.size).toFixed(1)}px,0) rotate(${((sp - 0.5) * -5 * dir).toFixed(2)}deg)`;
        break;
      case 'shot':
        style.transform = `translate3d(0,${((sp - 0.5) * 0.08 * part.size).toFixed(1)}px,0) scale(1.14)`;
        break;
      case 'turn':
        style.transform = `rotate(${(sp * 200 - 100).toFixed(1)}deg)`;
        break;
      case 'glyph':
        style.transform = `rotate(${(sp * 540).toFixed(1)}deg)`;
        break;
    }
  };

  const live = new Set<Mover>();
  let queued = false;
  let lastY = window.scrollY;
  let lastT = performance.now();
  let vel = 0;
  let lastPage = -1;
  let settling = 0;

  const frame = (now: number) => {
    queued = false;
    const y = window.scrollY;

    /* ---- measure ---- */

    for (const m of live) {
      const r = m.el.getBoundingClientRect();
      m.next = Math.round(clamp((vh - r.top) / (vh + r.height)) * 1000) / 1000;
    }
    for (const cards of stacks) {
      if (!cards.length) continue;
      const rects = cards.map((card) => card.el.getBoundingClientRect());
      cards.forEach((card, i) => {
        const next = rects[i + 1];
        const cover = next ? clamp(1 - (next.top - rects[i].top) / Math.max(1, rects[i].height)) : 0;
        card.next = Math.round(cover * 1000) / 1000;
      });
    }

    /* ---- write ---- */

    // How far each reveal has risen. It finishes when its top is 60% up the
    // viewport — or, near the foot of the page, as far up as it can ever get.
    for (const slot of slots) {
      const fromFold = vh - (slot.top - y);
      let e: number;
      if (fromFold < -200) e = 0;
      else if (fromFold > vh * 1.2) e = 1;
      else {
        const reach = Math.max(60, Math.min(vh * 0.4, vh - (slot.top - maxScroll)));
        e = Math.round(clamp(fromFold / reach) * 1000) / 1000;
      }
      if (e === slot.last) continue;
      slot.last = e;
      slot.el.style.transform =
        e === 1 ? '' : `translate3d(0,${((1 - e) * slot.rise).toFixed(1)}px,0) scale(${(1 - (1 - e) * 0.045).toFixed(4)})`;
      // Jumped straight past (End key, an anchor): it has still arrived.
      if (fromFold > vh * 1.2) slot.el.classList.add('is-in');
    }

    for (const m of live) {
      if (m.next !== m.sp) {
        m.sp = m.next;
        for (const part of m.parts) pose(part, m.sp);
      }
      if (m.inner.length) {
        // 1/125 of the way: under half a pixel on the deepest layer of any scene.
        const p = (Math.round(m.next * 125) / 125).toFixed(3);
        if (p !== m.p) {
          m.p = p;
          for (const el of m.inner) el.style.setProperty('--p', p);
        }
      }
    }

    for (const cards of stacks) {
      for (const card of cards) {
        if (card.next === card.last) continue;
        card.last = card.next;
        if (card.sink) card.sink.style.transform = card.next ? `scale(${(1 - card.next * 0.055).toFixed(4)})` : '';
        if (card.shade) card.shade.style.opacity = (card.next * 0.32).toFixed(3);
        // Under the next card there is nothing left to see moving.
        if (card.mover && card.mover.covered !== card.next > 0.9) {
          card.mover.covered = card.next > 0.9;
          setLive(card.mover);
        }
      }
    }

    // Velocity, eased, so the bands lean into a fast scroll and stand up after it.
    const dt = Math.max(1, now - lastT);
    const raw = Math.max(-1, Math.min(1, (y - lastY) / dt / 3));
    vel += (raw - vel) * 0.18;
    lastY = y;
    lastT = now;
    if (rows.length) {
      const v = Math.abs(vel) < 0.004 ? 0 : vel;
      const lean = (v * -9).toFixed(1);
      for (const row of rows) {
        if (!row.owner.onScreen) continue;
        const slide = (((row.owner.next - 0.5) * row.travel * dir) / 100 * vw).toFixed(1);
        const to = `translate3d(${slide}px,0,0) skewX(${lean}deg)`;
        if (to === row.last) continue;
        row.last = to;
        row.el.style.transform = to;
      }
      // Keep ticking until the lean has eased back to rest.
      if (v !== 0 && settling < 90) {
        settling++;
        queue();
      } else if (v === 0) settling = 0;
    }

    if (meter) {
      const page = Math.round(clamp(y / maxScroll) * 2000) / 2000;
      if (page !== lastPage) {
        lastPage = page;
        meter.style.transform = `scaleX(${page})`;
      }
    }
  };

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  };

  const so = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const m = movers.get(entry.target as HTMLElement);
        if (!m) continue;
        m.onScreen = entry.isIntersecting;
        setLive(m);
        if (m.onScreen) live.add(m);
        else live.delete(m);
      }
      queue();
    },
    { rootMargin: '10% 0px 10% 0px' },
  );
  sceneEls.forEach((el) => so.observe(el));

  survey();
  queue();
  let rest = 0;
  const moving = (state: boolean) => {
    scrolling = state;
    if (!state) startStepping();
  };
  // The opening screen has gone: let the entrances play, from their start.
  document.addEventListener(
    'intro:done',
    () => {
      holding = false;
      for (const m of live) {
        if (!m.scene) continue;
        for (const a of m.anims ?? []) a.currentTime = 0;
        sync(m);
      }
      startStepping();
    },
    { once: true },
  );
  window.addEventListener(
    'scroll',
    () => {
      settling = 0;
      queue();
      if (!scrolling) moving(true);
      clearTimeout(rest);
      rest = window.setTimeout(moving, 140, false);
    },
    { passive: true },
  );
  window.addEventListener('resize', () => { survey(); queue(); }, { passive: true });
  // Images and fonts arriving, a filter narrowing the catalogue: anything that
  // changes the page's height moves the reveals.
  if ('ResizeObserver' in window) {
    let h = document.documentElement.scrollHeight;
    new ResizeObserver(() => {
      const next = document.documentElement.scrollHeight;
      if (next === h) return;
      h = next;
      survey();
      queue();
    }).observe(document.body);
  }
  window.addEventListener('load', () => { survey(); queue(); });

  if (finePointer) {
    for (const el of document.querySelectorAll<HTMLElement>('[data-pointer]')) {
      const targets = matching(el, usesPointer);
      if (!targets.length) continue;
      let mx = '0';
      let my = '0';
      let waiting = false;
      const flush = () => {
        waiting = false;
        for (const target of targets) {
          target.style.setProperty('--mx', mx);
          target.style.setProperty('--my', my);
        }
      };
      const set = (x: string, y: string) => {
        if (x === mx && y === my) return;
        mx = x;
        my = y;
        if (waiting) return;
        waiting = true;
        requestAnimationFrame(flush);
      };
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        set((((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2), (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(2));
      });
      el.addEventListener('pointerleave', () => set('0', '0'));
    }
  }
}

/* --- count up ----------------------------------------------------------------
   Counts the figure rather than fading it in: the number is the content. */

const counters = document.querySelectorAll<HTMLElement>('[data-count]');

if (counters.length) {
  const render = (el: HTMLElement, value: number) => {
    el.textContent = `${Math.round(value)}${el.dataset.suffix ?? ''}`;
  };

  if (reduced || !canObserve) {
    counters.forEach((el) => render(el, Number(el.dataset.count)));
  } else {
    counters.forEach((el) => render(el, 0));
    const co = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          co.unobserve(el);

          const target = Number(el.dataset.count);
          const duration = 1100;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            // easeOutExpo — fast off the mark, settles gently on the value.
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            render(el, target * eased);
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 },
    );
    counters.forEach((el) => co.observe(el));
  }
}
