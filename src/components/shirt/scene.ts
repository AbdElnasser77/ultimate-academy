import { KNIT_SIZE, NAME, drawKnit, drawName, drawNumber, nameFont } from "./print";
import type { Fonts, Printed } from "./print";
import { CLOTH, FRAME, GRID, SHADE, SHADOW } from "./shaders";

/**
 * The moving shirt. The cloth, its folds and its light were rendered ahead of time; this swings
 * that picture from its hanger, turns the light with it, and prints a name on top.
 * It starts in the same pose as the still image, so one can replace the other unnoticed.
 */
export interface Shirt {
  /** `write` puts the whole name on letter by letter, `type` presses on the last letter. */
  setName(name: string, how: "write" | "type"): void;
  destroy(): void;
}

interface Options {
  canvas: HTMLCanvasElement;
  /** The still image's box. The canvas lines the shirt up with it. */
  frame: HTMLElement;
  hero: HTMLElement;
  /** Hangs next to the shirt and swings in the same air. */
  controller: HTMLElement | null;
  rtl: boolean;
  fonts: Fonts;
  name: string;
  signal: AbortSignal;
  /** The device can't keep up, or lost the graphics context. */
  onFail: () => void;
}

interface Program {
  program: WebGLProgram;
  at: Record<string, WebGLUniformLocation | null>;
}

/** A damped spring: value, speed. */
type Spring = [number, number];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const clamp = (x: number, limit: number) => Math.max(-limit, Math.min(limit, x));

async function get(src: string, signal: AbortSignal): Promise<Response> {
  const once = async () => {
    const response = await fetch(src, { signal });
    if (!response.ok) throw new Error(`${response.status} ${src}`);
    return response;
  };
  try {
    return await once();
  } catch (error) {
    if (signal.aborted) throw error;
    await wait(600);
    return once();
  }
}

const picture = async (src: string, signal: AbortSignal) =>
  createImageBitmap(await (await get(src, signal)).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });

function compile(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return program;
}

function locate(gl: WebGL2RenderingContext, program: WebGLProgram): Program {
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "Shader error");
  const at: Program["at"] = {};
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(program, i)!;
    at[name] = gl.getUniformLocation(program, name);
  }
  return { program, at };
}

/** The cloth's shape: three planes of steps between neighbours, one byte each, in units of 0.15 mm. */
function readShape(buffer: ArrayBuffer) {
  const steps = new Int8Array(buffer);
  const { columns, rows } = GRID;
  const points = new Float32Array(columns * rows * 5);
  let k = 0;
  for (let plane = 0; plane < 3; plane++) {
    let rowStart = 0;
    for (let y = 0; y < rows; y++) {
      let value = rowStart;
      for (let x = 0; x < columns; x++) {
        value += steps[k++] * 0.00015;
        if (!x) rowStart = value;
        const i = (y * columns + x) * 5;
        points[i] = x / (columns - 1);
        points[i + 1] = y / (rows - 1);
        points[i + 2 + plane] = value;
      }
    }
  }
  const triangles = new Uint16Array((columns - 1) * (rows - 1) * 6);
  k = 0;
  for (let y = 0; y < rows - 1; y++) {
    for (let x = 0; x < columns - 1; x++) {
      const a = y * columns + x;
      triangles.set([a, a + 1, a + columns, a + 1, a + columns + 1, a + columns], k);
      k += 6;
    }
  }
  return { points, triangles };
}

export async function hangShirt(options: Options): Promise<Shirt> {
  const { canvas, frame, hero, controller, rtl, fonts, signal, onFail } = options;
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) throw new Error("No WebGL");

  // The small pictures are sharp enough until the shirt is about 1150 device pixels wide.
  const size = frame.offsetWidth * Math.min(devicePixelRatio, 2) > 1150 ? "" : "-small";
  const clothProgram = compile(gl, CLOTH.vertex, CLOTH.fragment);
  const shadowProgram = compile(gl, SHADOW.vertex, SHADOW.fragment);
  const [light, cloth, shadow, floor, shape] = await Promise.all([
    picture(`/hero/light${size}.webp`, signal),
    picture(`/hero/cloth${size}.webp`, signal),
    picture(`/hero/shadow-${rtl ? "rtl" : "ltr"}.webp`, signal),
    picture("/hero/shadow-floor.webp", signal),
    get("/hero/shape.bin", signal).then((response) => response.arrayBuffer()),
    document.fonts.load(nameFont(options.name, fonts), options.name).catch(() => []),
  ]);

  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  if (parallel) {
    while (![clothProgram, shadowProgram].every((p) => gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR))) await wait(12);
  }
  signal.throwIfAborted();
  const A = locate(gl, clothProgram);
  const B = locate(gl, shadowProgram);

  const texture = (unit: number, source: TexImageSource | Uint8Array, { mip = false, film = false, grey = false } = {}) => {
    const made = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, made);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, film);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    const tile = source instanceof Uint8Array;
    if (tile) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, KNIT_SIZE, KNIT_SIZE, 0, gl.RED, gl.UNSIGNED_BYTE, source);
    else gl.texImage2D(gl.TEXTURE_2D, 0, grey ? gl.R8 : gl.RGBA, grey ? gl.RED : gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, tile ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, tile ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    return made;
  };
  const nameCanvas = document.createElement("canvas");
  nameCanvas.width = NAME.W;
  nameCanvas.height = NAME.H;
  let printed: Printed = drawName(nameCanvas, options.name, fonts);
  const textures = [
    texture(0, light, { grey: true }),
    texture(1, cloth, { mip: true }),
    texture(2, nameCanvas, { mip: true, film: true }),
    texture(3, drawNumber(), { mip: true, film: true }),
    texture(4, shadow, { grey: true }),
    texture(5, drawKnit(), { mip: true }),
    texture(6, floor, { grey: true }),
  ];
  [light, cloth, shadow, floor].forEach((bitmap) => bitmap.close());

  const { points, triangles } = readShape(shape);
  const buffer = (target: number, data: Float32Array | Uint16Array) => {
    const made = gl.createBuffer();
    gl.bindBuffer(target, made);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return made;
  };
  const clothShape = gl.createVertexArray();
  gl.bindVertexArray(clothShape);
  const buffers = [buffer(gl.ARRAY_BUFFER, points)];
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 20, 8);
  buffers.push(buffer(gl.ELEMENT_ARRAY_BUFFER, triangles));

  const strip = 34;
  const shadowShape = gl.createVertexArray();
  gl.bindVertexArray(shadowShape);
  buffers.push(buffer(gl.ARRAY_BUFFER, new Float32Array(Array.from({ length: strip }, (_, i) => [i & 1, (i >> 1) / 16]).flat())));
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  let yaw: Spring = [0, -0.5];
  let roll: Spring = [0, 0.09];
  let lag: Spring = [0, 0];
  let hang: Spring = [0, 0.16];
  let turnTo = 0;
  let lightTo = 0;
  let lightAt = 0;
  let wind = 0;
  let nudge = 1;

  let width = 0;
  let height = 0;
  let scale = 1;
  let metre = 0;
  let peg: [number, number] = [0, 0];

  const started = performance.now();
  let writtenAt = -1e5;
  let typedAt = -1e5;
  let visible = true;
  let running = false;
  let previous = 0;
  let measured = 0;
  let spent = 0;
  let gone = false;

  const draw = (now: number) => {
    const { program: shadowPass, at: b } = B;
    const { program: clothPass, at: a } = A;
    const swing = [yaw[0], roll[0], lag[0], wind * 0.9];

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const below = (height - hero.clientHeight) * scale;
    gl.useProgram(shadowPass);
    gl.uniform2f(b.uSize, width, height);
    gl.uniform2f(b.uPeg, ...peg);
    gl.uniform1f(b.uMetre, metre);
    gl.uniform4fv(b.uSwing, swing);
    gl.uniform1i(b.tWall, 4);
    gl.uniform1i(b.tFloor, 6);
    gl.uniform1f(b.uBelow, below);
    gl.bindVertexArray(shadowShape);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, strip);

    gl.useProgram(clothPass);
    gl.uniform1i(a.tLight, 0);
    gl.uniform1i(a.tCloth, 1);
    gl.uniform1i(a.tName, 2);
    gl.uniform1i(a.tNumber, 3);
    gl.uniform1i(a.tKnit, 5);
    gl.uniform2f(a.uSize, width, height);
    gl.uniform2f(a.uPeg, ...peg);
    gl.uniform1f(a.uMetre, metre);
    gl.uniform1f(a.uTime, (now - started) / 1000);
    gl.uniform4fv(a.uSwing, swing);
    gl.uniform4f(a.uFrame, FRAME.x0, FRAME.x1, FRAME.y0, FRAME.y1);
    const { key, rim, ambient, gloss } = SHADE;
    gl.uniform4f(a.uLight, key * (1 + 0.26 * lightAt), rim * (1 - 0.5 * lightAt), ambient, gloss);

    // Which letter is being pressed on, how far it is, and what is still blank after it.
    let [from, to] = printed.last;
    let pressed = Math.min(1, (now - typedAt) / 260);
    let blankAfter = 2;
    const letters = printed.ends.length - 1;
    const letter = (now - writtenAt) / Math.min(110, 500 / letters);
    if (letter < letters) {
      const i = Math.max(-1, Math.floor(letter));
      const end = printed.ends[i + 1];
      const start = printed.ends[Math.max(0, i)];
      blankAfter = i < 0 ? -1 : (printed.rtl ? 1 - end : end) + 0.006;
      from = Math.min(start, end) - 0.006;
      to = Math.max(start, end) + 0.006;
      pressed = Math.max(0, Math.min(1, (letter - i) * 1.15));
    }
    gl.uniform4f(a.uLetter, from, to, pressed, (1 - pressed) ** 2);
    gl.uniform2f(a.uBlank, blankAfter, printed.rtl ? 1 : 0);

    gl.enable(gl.DEPTH_TEST);
    gl.bindVertexArray(clothShape);
    gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);
    gl.disable(gl.DEPTH_TEST);

    if (controller) controller.style.rotate = `${hang[0].toFixed(4)}rad`;
  };

  const measure = () => {
    const box = canvas.getBoundingClientRect();
    const still = frame.getBoundingClientRect();
    width = box.width;
    height = box.height;
    scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5e6 / (width * height)));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    metre = still.width / (FRAME.x1 - FRAME.x0);
    peg = [still.left - box.left - FRAME.x0 * metre, still.top - box.top + FRAME.y1 * metre];
    draw(performance.now());
  };

  const spring = ([x, v]: Spring, to: number, pull: number, drag: number, dt: number): Spring => {
    const speed = v + ((to - x) * pull - v * drag) * dt;
    return [x + speed * dt, speed];
  };

  const tick = (now: number) => {
    if (gone || !visible) {
      running = false;
      return;
    }
    const took = now - previous;
    previous = now;
    // The first second and a half decides whether this device gets the moving shirt or the still.
    if (measured < 45 && took < 400) {
      measured += 1;
      spent += took;
      if (measured === 45 && spent / measured > 40) {
        onFail();
        return;
      }
    }
    const dt = Math.min(0.033, took / 1000 || 0.016);
    yaw = spring(yaw, turnTo, 26, 3.4, dt);
    roll = spring(roll, 0, 34, 2.6, dt);
    lag = spring(lag, -yaw[1] * 0.1, 60, 7, dt);
    hang = spring(hang, 0, 16, 0.9, dt);
    lightAt += (lightTo - lightAt) * Math.min(1, dt * 5);
    wind += (Math.min(1, Math.abs(yaw[1]) * 1.6 + Math.abs(roll[1]) * 5) - wind) * Math.min(1, dt * 1.3);
    draw(now);

    const settled =
      now - Math.max(writtenAt, typedAt) > 900 &&
      wind < 0.006 &&
      Math.abs(yaw[1]) + Math.abs(roll[1]) * 4 + Math.abs(lag[1]) + Math.abs(hang[1]) < 0.003 &&
      Math.abs(yaw[0] - turnTo) + Math.abs(lightTo - lightAt) * 0.2 < 0.0016;
    if (settled) running = false;
    else requestAnimationFrame(tick);
  };

  const wake = () => {
    if (running || gone || !visible) return;
    running = true;
    previous = performance.now();
    requestAnimationFrame(tick);
  };

  const print = (name: string) => {
    printed = drawName(nameCanvas, name, fonts);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, textures[2]);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, nameCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);
  };

  const resize = new ResizeObserver(measure);
  resize.observe(hero);
  const seen = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    wake();
  });
  seen.observe(canvas);

  const listeners = new AbortController();
  const passive = { passive: true, signal: listeners.signal };
  addEventListener(
    "pointermove",
    ({ pointerType, clientX, clientY }) => {
      const box = hero.getBoundingClientRect();
      if (pointerType === "touch" || clientY > box.bottom) return;
      const across = clamp((clientX - box.left - peg[0]) / Math.max(box.width / 2, 1), 1);
      turnTo = across * 0.17;
      lightTo = across;
      wake();
    },
    passive,
  );
  document.documentElement.addEventListener("pointerleave", () => {
    turnTo = 0;
    lightTo = 0;
    wake();
  }, passive);
  let scrolled = scrollY;
  addEventListener(
    "scroll",
    () => {
      const by = (scrollY - scrolled) * (rtl ? -1 : 1);
      scrolled = scrollY;
      roll[1] += clamp(by * 0.00035, 0.05);
      hang[1] += clamp(by * 0.0009, 0.09);
      yaw[1] += clamp(by * 0.0012, 0.12);
      wake();
    },
    passive,
  );
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    onFail();
  }, { signal: listeners.signal });

  let current = options.name;
  measure();
  wake();

  return {
    setName(name, how) {
      if (name === current || gone) return;
      const longer = name.length > current.length;
      current = name;
      const apply = () => {
        if (gone || current !== name) return;
        print(name);
        wake();
      };
      const letters = document.fonts.load(nameFont(name, fonts), name).catch(() => []);
      if (how === "write") {
        letters.then(() => {
          writtenAt = performance.now();
          yaw[1] += 0.12 * (nudge = -nudge);
          apply();
        });
        return;
      }
      // Typing shows at once, and again when the letters' own font has arrived.
      writtenAt = -1e5;
      if (longer) typedAt = performance.now();
      yaw[1] += (longer ? 0.16 : -0.1) * (nudge = -nudge);
      roll[1] += 0.01 * nudge;
      apply();
      letters.then(apply);
    },
    destroy() {
      gone = true;
      listeners.abort();
      resize.disconnect();
      seen.disconnect();
      textures.forEach((made) => gl.deleteTexture(made));
      buffers.forEach((made) => gl.deleteBuffer(made));
      [clothShape, shadowShape].forEach((made) => gl.deleteVertexArray(made));
      [clothProgram, shadowProgram].forEach((made) => gl.deleteProgram(made));
      if (controller) controller.style.rotate = "";
    },
  };
}
