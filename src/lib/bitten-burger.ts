import interior from "@/assets/page-404/interieur.webp";

/**
 * Un burger qu'on croque, dessiné à partir de sa photo.
 *
 * Unités : la photo fait 1000 de large et 821 de haut, posée sur la ligne GROUND.
 * L'intérieur (mie, steaks et cheddar en coupe) est une seconde image, calée sur la
 * photo à partir de INTERIOR_X : les deux se remplacent ensemble.
 */
const WIDTH = 1000;
const HEIGHT = 821;
const GROUND = 797;
const INTERIOR_X = 540;

/** Bouchées : centre, rayon, et seconde à laquelle on croque. Toutes du même côté. */
const BITES = [
  { x: 1000, y: 290, r: 235, at: 1.3 },
  { x: 1000, y: 572, r: 228, at: 2.25 },
  { x: 800, y: 280, r: 196, at: 3.2 },
  { x: 803, y: 572, r: 188, at: 4.05 },
];
/** Le burger reste entamé, puis quelqu'un l'emporte et un autre arrive. */
const LEAVES_AT = BITES[BITES.length - 1].at + 6.5;

/** Épaisseur de l'intérieur visible, en trois passes pour un bord lisse */
const WALL = [38, 20, 10];
const REFLECTION = 190;
const GRAVITY = 3400;
const STEP = 1 / 120;
const TURN = 2 * Math.PI;

type Crumb = {
  sprite: HTMLCanvasElement;
  scale: number;
  size: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  floor: number;
  opacity: number;
  settled: boolean;
  swept: boolean;
};

export type BurgerAnimation = { play(): void; pause(): void; stop(): void };

type Options = {
  canvas: HTMLCanvasElement;
  photo: HTMLImageElement;
  /** Chiffres secoués à chaque bouchée */
  digits: Iterable<Element>;
  /** Animations réduites : burger déjà entamé, immobile */
  still: boolean;
};

/** Hasard répétable : les bouchées gardent la même forme à chaque visite. */
function createRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createLayer(width: number, height: number) {
  const layer = document.createElement("canvas");
  layer.width = Math.max(1, Math.round(width));
  layer.height = Math.max(1, Math.round(height));
  return [layer, layer.getContext("2d")!] as const;
}

/** Contour d'une bouchée : un creux par dent, jamais tout à fait régulier. */
function createBite({ x, y, r }: (typeof BITES)[number], n: number) {
  const random = createRandom(n * 97 + 5);
  const teeth = Math.round((TURN * r) / 84);
  const phase = random() * 3;
  const path = new Path2D();
  for (let i = 0; i <= 240; i++) {
    const a = (i / 240) * TURN;
    const tooth =
      Math.abs(Math.sin((a * teeth) / 2 + phase + 0.55 * Math.sin(a * 2 + n))) ** 0.8;
    const depth = 0.055 + 0.03 * Math.sin(a * 5 + n * 3);
    const wobble =
      0.02 * Math.sin(a * 3 + n) +
      0.012 * Math.sin(a * 11 + n * 2) +
      0.012 * (random() - 0.5);
    const d = r * (0.94 + depth * tooth + wobble);
    path.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  path.closePath();
  return path;
}

export async function createBurger({
  canvas,
  photo,
  digits,
  still,
}: Options): Promise<BurgerAnimation> {
  const inside = new Image();
  inside.src = interior.src;
  await Promise.all([photo.decode(), inside.decode()]);

  const stage = canvas.offsetParent as HTMLElement;
  const ctx = canvas.getContext("2d")!;
  const random = createRandom(7);
  const bites = BITES.map(createBite);

  // Position du burger sur la toile, en pixels de l'écran
  let k = 1;
  let left = 0;
  let top = 0;

  let body: HTMLCanvasElement;
  let reflection: HTMLCanvasElement;
  let crumbs: Crumb[] = [];
  let eaten = 0;
  let phase: "served" | "leaving" | "falling" = "served";
  let time = 0;
  let nextCrumb = 0;
  // Position, inclinaison et écrasement du burger, rappelés par des ressorts
  const pose = { x: 0, y: 0, tilt: 0, squash: 0, vx: 0, vy: 0, vTilt: 0, vSquash: 0 };

  // Copie minuscule de la photo, pour savoir où il y a quelque chose à croquer
  const [probe, probeCtx] = createLayer(50, 41);
  probeCtx.drawImage(photo, 0, 0, probe.width, probe.height);
  const matter = probeCtx.getImageData(0, 0, probe.width, probe.height).data;
  const hasMatter = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) return false;
    const cell = Math.floor((y / HEIGHT) * 41) * 50 + Math.floor((x / WIDTH) * 50);
    if (matter[cell * 4 + 3] < 200) return false;
    return BITES.slice(0, eaten).every((b) => Math.hypot(x - b.x, y - b.y) > b.r * 0.94);
  };

  function drawInside(layer: CanvasRenderingContext2D, x = 0, y = 0) {
    const width = (WIDTH - INTERIOR_X) * k;
    layer.drawImage(inside, (INTERIOR_X - x) * k, -y * k, width, HEIGHT * k);
  }

  /** La photo moins les bouchées, avec l'intérieur au bord, son ombre, et le reflet. */
  function carve() {
    const w = WIDTH * k;
    const h = HEIGHT * k;
    const [front, frontCtx] = createLayer(w, h);
    frontCtx.drawImage(photo, 0, 0, w, h);
    frontCtx.globalCompositeOperation = "destination-out";
    frontCtx.setTransform(k, 0, 0, k, 0, 0);
    bites.slice(0, eaten).forEach((bite) => frontCtx.fill(bite));

    const [layer, b] = createLayer(w, h);
    if (eaten) {
      // Ce qui reste, élargi trois fois : l'intérieur suit ainsi toujours le bord croqué
      const walls = [front];
      for (const depth of WALL) {
        const [wider, g] = createLayer(w / 2, h / 2);
        const previous = walls[walls.length - 1];
        g.drawImage(previous, 0, 0, w / 2, h / 2);
        for (let i = 0; i < 14; i++) {
          const a = (i / 14 + depth / 90) * TURN;
          const d = (depth * k) / 2;
          g.drawImage(previous, Math.cos(a) * d, Math.sin(a) * d, w / 2, h / 2);
        }
        walls.push(wider);
      }
      // Bord libre un peu plus sombre, pour l'arrondi
      drawInside(b);
      b.globalCompositeOperation = "multiply";
      b.fillStyle = "rgb(222 178 136)";
      b.fillRect(0, 0, w, h);
      b.globalCompositeOperation = "destination-in";
      b.drawImage(walls[3], 0, 0, w, h);
      drawInside(b); // la teinte a débordé autour du burger, on la retire
      b.globalCompositeOperation = "source-atop";
      for (const [wall, alpha] of [[walls[2], 0.6], [walls[1], 0.75]] as const) {
        const [lit, g] = createLayer(w, h);
        g.drawImage(wall, 0, 0, w, h);
        g.globalCompositeOperation = "source-in";
        drawInside(g);
        b.globalAlpha = alpha;
        b.drawImage(lit, 0, 0);
      }
      b.globalAlpha = 1;
      // Ombre de la croûte sur la mie
      b.shadowColor = "rgb(24 8 0 / 0.7)";
      for (const blur of [26, 8]) {
        b.shadowBlur = blur * k;
        b.drawImage(front, 0, 0);
      }
      b.shadowColor = "transparent";
      b.globalCompositeOperation = "source-over";
    }
    b.drawImage(front, 0, 0);
    body = layer;

    // Le bas du burger retourné, en tout petit : agrandi, il devient flou
    const z = 1 / 8;
    const [mirror, m] = createLayer(w * z, REFLECTION * k * z);
    m.setTransform(z, 0, 0, -z, 0, (GROUND + 30) * k * z);
    m.drawImage(body, 0, 0);
    m.setTransform(1, 0, 0, 1, 0, 0);
    m.globalCompositeOperation = "destination-in";
    const fade = m.createLinearGradient(0, 0, 0, mirror.height);
    fade.addColorStop(0, "rgb(0 0 0 / 0.36)");
    fade.addColorStop(0.5, "rgb(0 0 0 / 0.12)");
    fade.addColorStop(1, "transparent");
    m.fillStyle = fade;
    m.fillRect(0, 0, mirror.width, mirror.height);
    reflection = mirror;
  }

  /** La toile va du haut de la page jusqu'un peu sous le burger. */
  function measure() {
    const area = stage.getBoundingClientRect();
    const box = photo.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const height = box.bottom - area.top + box.width * 0.15;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(area.width * ratio);
    canvas.height = Math.round(height * ratio);
    k = (box.width / WIDTH) * ratio;
    left = (box.left - area.left) * ratio;
    top = (box.top - area.top) * ratio;
    carve();
  }

  /** Une miette est un vrai petit morceau du burger, découpé là où l'on croque. */
  function dropCrumb(x: number, y: number, size: number, vx: number, vy: number) {
    const s = size * k * 1.7;
    const [sprite, g] = createLayer(s + 2, s + 2);
    g.translate(s / 2 + 1, s / 2 + 1);
    g.beginPath();
    const lumps = 2 + Math.floor(random() * 3);
    for (let lump = 0; lump < lumps; lump++) {
      const side = random() * TURN;
      const away = lump ? s * (0.1 + random() * 0.13) : 0;
      const radius = s * (lump ? 0.14 + random() * 0.12 : 0.2 + random() * 0.1);
      for (let i = 0; i < 9; i++) {
        const a = side + (i / 9) * TURN;
        const d = radius * (0.72 + random() * 0.45);
        const px = Math.cos(side) * away + Math.cos(a) * d;
        const py = (Math.sin(side) * away + Math.sin(a) * d) * 0.85;
        if (i) g.lineTo(px, py);
        else g.moveTo(px, py);
      }
      g.closePath();
    }
    g.clip();
    if (random() < 0.5) drawInside(g, x, y);
    else g.drawImage(photo, -x * k, -y * k, WIDTH * k, HEIGHT * k);
    const light = g.createLinearGradient(-s * 0.2, -s * 0.4, s * 0.15, s * 0.4);
    light.addColorStop(0, "rgb(255 232 190 / 0.2)");
    light.addColorStop(0.45, "rgb(120 50 0 / 0)");
    light.addColorStop(1, "rgb(28 8 0 / 0.6)");
    g.fillStyle = light;
    g.fillRect(-s, -s, 2 * s, 2 * s);

    crumbs.push({
      sprite,
      scale: k,
      size,
      x,
      y,
      vx,
      vy,
      angle: random() * TURN,
      spin: (random() - 0.5) * 16,
      floor: GROUND + 2 + random() * 46 - size * 0.35,
      opacity: 1,
      settled: false,
      swept: false,
    });
  }

  function shake(force: number, side: number) {
    let lean = -1;
    for (const digit of digits) {
      const moved = `translate(${side * force * 5}px, ${force * 7}px) rotate(${lean * force * 0.9}deg)`;
      digit.animate(
        [{ transform: "none" }, { transform: moved, offset: 0.25 }, { transform: "none" }],
        { duration: 340, easing: "ease-out" },
      );
      lean = 1;
    }
  }

  function bite() {
    const { x, y, r } = BITES[eaten];
    for (let tries = 0, made = 0; tries < 160 && made < 19; tries++) {
      const a = random() * TURN;
      const d = Math.sqrt(random()) * r;
      const cx = x + Math.cos(a) * d;
      const cy = y + Math.sin(a) * d;
      if (!hasMatter(cx, cy)) continue;
      made++;
      const vx = 60 + random() * 520 + (random() - 0.5) * 420;
      dropCrumb(cx, cy, 5 + 24 * random() ** 2.6, vx, -260 - random() * 860);
    }
    eaten++;
    carve();
  }

  function advance(dt: number) {
    time += dt;

    if (phase === "served") {
      if (eaten < BITES.length) {
        if (time >= BITES[eaten].at) {
          bite();
          pose.vx += 190;
          pose.vTilt += 0.95;
          pose.vSquash -= 1.5;
          shake(0.35 + eaten * 0.03, 1);
        }
      } else if (time >= LEAVES_AT) {
        phase = "leaving";
        pose.vy = 260;
      } else if (time >= nextCrumb) {
        // Une miette se détache encore de temps en temps
        nextCrumb = time + 0.5 + random() * 1.1;
        const { x, y, r } = BITES[2 + Math.floor(random() * 2)];
        const a = Math.PI * (0.8 + random() * 0.4);
        const edge = r + 6;
        dropCrumb(
          x + Math.cos(a) * edge,
          y + Math.sin(a) * edge,
          6 + random() * 8,
          20 + random() * 60,
          0,
        );
      }
    } else if (phase === "leaving") {
      pose.vy -= 5200 * dt;
      pose.y += pose.vy * dt;
      pose.vTilt += 14 * dt;
      if (pose.y < -(top / k + HEIGHT + 60)) {
        eaten = 0;
        carve();
        phase = "falling";
        Object.assign(pose, { x: 0, tilt: 0, squash: 0, vx: 0, vTilt: 0, vSquash: 0 });
        pose.vy = 300;
      }
    } else {
      pose.vy += GRAVITY * dt;
      pose.y += pose.vy * dt;
      if (pose.y >= 0) {
        const speed = pose.vy;
        pose.y = 0;
        pose.vy = -speed * 0.2;
        if (speed > 700) {
          // Le nouveau burger atterrit : les vieilles miettes s'envolent
          shake(1, 0);
          pose.vSquash = -speed / 420;
          for (const crumb of crumbs) {
            crumb.settled = false;
            crumb.swept = true;
            crumb.vx = (crumb.x - WIDTH / 2) * (0.7 + random());
            crumb.vy = -300 - random() * 800;
          }
        } else if (speed < 260) {
          phase = "served";
          time = nextCrumb = pose.vy = 0;
        }
      }
    }

    pose.vx += (-420 * pose.x - 15 * pose.vx) * dt;
    pose.x += pose.vx * dt;
    pose.vTilt += (-380 * pose.tilt - 13 * pose.vTilt) * dt;
    pose.tilt += pose.vTilt * dt;
    pose.vSquash += (-620 * pose.squash - 17 * pose.vSquash) * dt;
    pose.squash += pose.vSquash * dt;

    for (const crumb of crumbs) {
      if (crumb.swept) crumb.opacity -= dt * 2.1;
      if (crumb.settled) continue;
      crumb.vy += GRAVITY * dt;
      crumb.x += crumb.vx * dt;
      crumb.y += crumb.vy * dt;
      crumb.angle += crumb.spin * dt;
      if (crumb.y > crumb.floor && crumb.vy > 0) {
        crumb.y = crumb.floor;
        crumb.settled = crumb.vy < 210;
        crumb.vy *= -0.3;
        crumb.vx *= 0.55;
        crumb.spin *= 0.5;
      }
    }
    crumbs = crumbs.filter((crumb) => crumb.opacity > 0);
  }

  function drawCrumb(crumb: Crumb, y: number, flip: 1 | -1, opacity: number) {
    const { width, height } = crumb.sprite;
    const zoom = k / crumb.scale;
    ctx.globalAlpha = opacity;
    ctx.setTransform(zoom, 0, 0, zoom * flip, left + crumb.x * k, top + y * k);
    ctx.rotate(crumb.angle);
    ctx.drawImage(crumb.sprite, -width / 2, -height / 2);
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const middle = left + (WIDTH / 2 + pose.x) * k;
    const floor = top + GROUND * k;
    ctx.globalAlpha = Math.max(0, 1 + pose.y / 500);
    ctx.drawImage(
      reflection,
      middle - (WIDTH / 2) * k,
      floor - (30 + pose.y * 0.3) * k,
      WIDTH * k,
      REFLECTION * k,
    );
    ctx.globalAlpha = 1;
    ctx.translate(middle, floor + pose.y * k);
    ctx.rotate(pose.tilt * 0.12);
    ctx.scale(1 - pose.squash * 0.6, 1 + pose.squash);
    ctx.drawImage(body, (-WIDTH / 2) * k, -GROUND * k);

    for (const crumb of crumbs) {
      const height = crumb.floor - crumb.y;
      if (height < 60) {
        const mirrored = crumb.floor + crumb.size * 0.7 + height;
        drawCrumb(crumb, mirrored, -1, 0.2 * crumb.opacity * (1 - height / 60));
      }
      drawCrumb(crumb, crumb.y, 1, crumb.opacity);
    }
    ctx.globalAlpha = 1;
  }

  let request = 0;
  let last = 0;
  let late = 0;
  function frame(now: number) {
    late += Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    for (; late >= STEP; late -= STEP) advance(STEP);
    draw();
    request = requestAnimationFrame(frame);
  }
  const pause = () => {
    cancelAnimationFrame(request);
    request = 0;
  };

  measure();
  if (still) {
    while (eaten < BITES.length) bite();
    for (const crumb of crumbs) {
      crumb.x += crumb.vx * 0.35;
      crumb.y = crumb.floor;
    }
  }
  draw();
  const observer = new ResizeObserver(() => {
    measure();
    draw();
  });
  observer.observe(stage);

  return {
    play() {
      if (request) return;
      last = performance.now();
      request = requestAnimationFrame(frame);
    },
    pause,
    stop() {
      pause();
      observer.disconnect();
    },
  };
}
