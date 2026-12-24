import { NAME, NUMBER } from "./print";

/** The picture's edges in metres, from the high point of the shoulders. Matches public/hero/still.webp. */
export const FRAME = { x0: -0.42, x1: 0.42, y0: -0.86, y1: 0.12 };
/** Points across and down in public/hero/shape.bin. */
export const GRID = { columns: 129, rows: 151 };
/** Where the camera stood when the cloth was rendered. */
const EYE = { y: -0.36, z: "4.6" };
/** The top of the hook, which the shirt swings from. */
const HOOK = 0.0814;
/** The brightest value in each of the four pictures in light.webp: key, rim, ambient and gloss. */
const LEVELS = [0.2474, 0.4121, 0.1633, 0.0577];
/** One repeat of the knit, in metres. */
const KNIT = 0.0504;

export const SHADE = { key: 1.42, rim: 0.85, ambient: 1, gloss: 0.85 };

/**
 * The cloth is lit ahead of time. The vertex shader swings it from the hook. The fragment shader
 * adds up the lights, weaves the knit and lays the print over the folds.
 *
 * uSwing: turn, tilt, how far the hem trails behind, wind.
 * uLetter: where the letter being pressed on starts and ends, how far it is, how hot it still is.
 * uBlank: how much of the name is on, and 1 if it reads from the right.
 */
export const CLOTH = {
  vertex: `#version 300 es
layout(location = 0) in vec2 place;
layout(location = 1) in vec3 shape;
uniform vec4 uFrame, uSwing;
uniform vec2 uSize, uPeg;
uniform float uMetre, uTime;
out vec2 vPicture, vCloth;

void main() {
  vec3 eye = vec3(0., ${EYE.y}, ${EYE.z});
  vec2 flat_ = vec2(mix(uFrame.x, uFrame.y, place.x), mix(uFrame.w, uFrame.z, place.y));
  vec3 point = eye + (vec3(flat_, 0.) - eye) * ((${EYE.z} - shape.z) / ${EYE.z});

  vec3 r = point - vec3(0., ${HOOK}, 0.);
  float drop = max(-r.y, 0.);
  float low = smoothstep(.12, .88, drop);
  r.z += uSwing.w * (sin(drop * 8.5 - uTime * 3.1 + r.x * 2.) * .018 + sin(drop * 15. - uTime * 4.3 - r.x * 5.) * .006) * low * low;
  float turn = uSwing.x + uSwing.z * low;
  r = vec3(cos(turn) * r.x + sin(turn) * r.z, r.y, -sin(turn) * r.x + cos(turn) * r.z);
  float tilt = uSwing.y;
  r = vec3(cos(tilt) * r.x - sin(tilt) * r.y, sin(tilt) * r.x + cos(tilt) * r.y, r.z);
  point = r + vec3(0., ${HOOK}, 0.);

  vec2 seen = eye.xy + (point.xy - eye.xy) * (${EYE.z} / (${EYE.z} - point.z));
  vec2 pixel = uPeg + vec2(seen.x, -seen.y) * uMetre;
  vPicture = place;
  vCloth = shape.xy + flat_;
  gl_Position = vec4(pixel / uSize * vec2(2., -2.) + vec2(-1., 1.), -point.z * .5, 1.);
}`,

  fragment: `#version 300 es
precision highp float;
in vec2 vPicture, vCloth;
out vec4 colour;
uniform sampler2D tLight, tCloth, tName, tNumber, tKnit;
uniform vec4 uLight, uLetter;
uniform vec2 uBlank;

float light(vec2 tile, float level) {
  float v = texture(tLight, (tile + clamp(vPicture, .002, .998)) * .5).r;
  return v * v * level;
}
vec3 linear(vec3 c) { return pow(c, vec3(2.2)); }
float inside(vec2 q) {
  vec2 a = step(vec2(0.), q) * step(q, vec2(1.));
  return a.x * a.y;
}
vec2 onName(vec2 u) { return vec2((u.x - (${NAME.x})) / ${NAME.w}, 1. - (u.y - (${NAME.y})) / ${NAME.h}); }
vec2 onNumber(vec2 u) { return vec2((u.x - (${NUMBER.x})) / ${NUMBER.w}, 1. - (u.y - (${NUMBER.y})) / ${NUMBER.h}); }

vec4 film(vec2 u, float blur) {
  vec2 k = onNumber(u);
  vec4 c = texture(tNumber, k, blur) * inside(k);
  vec2 n = onName(u);
  if (inside(n) > 0.) {
    float pressed = uLetter.z;
    float current = step(uLetter.x, n.x) * step(n.x, uLetter.y);
    if (current > 0. && pressed < 1.) {
      vec2 middle = vec2((uLetter.x + uLetter.y) * .5, .55);
      n = (n - middle) / (1. + .34 * pow(1. - pressed, 2.)) + middle;
    }
    vec4 a = texture(tName, n, blur);
    if (current > 0.) a *= smoothstep(0., .35, pressed);
    float along = uBlank.y > .5 ? 1. - n.x : n.x;
    a *= 1. - smoothstep(uBlank.x, uBlank.x + .004, along);
    c = c * (1. - a.a) + a;
  }
  return c;
}

void main() {
  vec4 base = texture(tCloth, vPicture);
  if (base.a < .004) discard;
  float y = mix(${FRAME.y1}, ${FRAME.y0}, vPicture.y);

  float key = light(vec2(0., 0.), ${LEVELS[0]});
  key = .16 * pow(key / .16, 1.5) * mix(1.12, .58, smoothstep(.55, 1.75, (1. - vPicture.x) * .75 + vPicture.y));
  float rim = light(vec2(1., 0.), ${LEVELS[1]});
  float air = light(vec2(0., 1.), ${LEVELS[2]});
  float gloss = light(vec2(1., 1.), ${LEVELS[3]});

  vec3 dye = linear(base.rgb);
  float red = smoothstep(.10, .2, dye.r) * (1. - smoothstep(.05, .2, dye.g));
  float cloth = step(y, -.022);
  vec3 lit = vec3(1., .965, .93) * (key * uLight.x) + vec3(1., .95, .95) * (rim * uLight.y);
  // The red section below throws red light up at the hem.
  vec3 ambient = mix(vec3(.95, .97, 1.), vec3(1., .16, .18), smoothstep(-.30, -.80, y)) * air * uLight.z;

  // Real eyelets, filtered by mip levels, so they calm down before they can shimmer.
  float knit = texture(tKnit, vCloth / ${KNIT}, -.75).r * 2. - 1.;
  float weave = 1. + knit * (red * .92 + (1. - red) * .5) * cloth;

  // One flat matt film for name and number. It takes the light of the folds and a trace of the knit.
  vec4 p = film(vCloth, 0.);
  vec3 printed = linear(p.a > .001 ? p.rgb / p.a : vec3(1.)) * 1.02 * (1. + .13 * knit);
  p.a = smoothstep(.12, .88, p.a);
  float lip = 1. - .16 * film(vCloth + vec2(.0006, .0005), 1.).a * (1. - p.a);

  // Red cloth lights itself in the folds, and its nap adds a thin dry veil.
  vec3 shade = dye * weave * vec3(.64, .84, .95) * (lit + ambient);
  shade.gb *= mix(.5, 1., smoothstep(0., .2, key * uLight.x + rim * uLight.y));
  shade += vec3(1., .50, .46) * (lit.r * .012 * weave * red);
  vec3 c = mix(shade * lip, printed * (lit + ambient * .8), p.a);

  float metal = smoothstep(-.012, 0., y) * (1. - red);
  c += mix(vec3(1., .62, .58), vec3(1.), max(p.a, 1. - red)) * gloss * uLight.w
    * mix(weave, 1., max(p.a, metal)) * mix(mix(.55, .35, p.a), 1., metal);
  vec2 n = onName(vCloth);
  c += vec3(1., .9, .86) * p.a * uLetter.w * step(uLetter.x, n.x) * step(n.x, uLetter.y) * inside(n) * key * 1.2;

  // Film curve, gamma, and a little noise against banding.
  c *= 4.1;
  c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14);
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .22);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 170.;
  colour = vec4(c * base.a, base.a);
}`,
};

/** The shadow on the wall, and the part of it that falls on the section below the hero. */
export const SHADOW = {
  vertex: `#version 300 es
layout(location = 0) in vec2 place;
uniform vec4 uSwing;
uniform vec2 uSize, uPeg;
uniform float uMetre;
out vec2 vPicture;

void main() {
  vec2 p = vec2(mix(-.9, .75, place.x), mix(.24, -.98, place.y));
  float drop = max(.08 - p.y, 0.);
  p.x += (-uSwing.x * .05 - uSwing.z * .03) * smoothstep(0., .8, drop) + uSwing.y * drop;
  vec2 pixel = uPeg + vec2(p.x, -p.y) * uMetre;
  vPicture = place;
  gl_Position = vec4(pixel / uSize * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}`,

  fragment: `#version 300 es
precision mediump float;
in vec2 vPicture;
out vec4 colour;
uniform sampler2D tWall, tFloor;
uniform float uBelow;

void main() {
  vec2 v = vPicture;
  // How far below the edge of the hero this pixel is.
  float under = uBelow - gl_FragCoord.y;
  float a = under < 0.
    ? texture(tWall, v).r
    : texture(tFloor, v).r * .62 * smoothstep(uBelow, uBelow * .1, under) * smoothstep(.12, .42, v.x);
  a *= smoothstep(0., .05, v.x) * smoothstep(1., .95, v.x) * smoothstep(0., .04, v.y);
  colour = vec4(0., 0., 0., a * .96);
}`,
};
