/* Shaders du lion (WebGL 2), repris à l'identique de la maquette 8-lion v5. */

export const VS_PLATE =
  "#version 300 es\n" +
  "precision highp float;\n" +
  "in vec2 aUv;\n" +
  "uniform sampler2D uDepth; uniform mat4 uMVP; uniform vec4 uP; uniform vec2 uEye;\n" +
  "out vec2 vUv; out vec3 vPos; out float vD;\n" +
  "void main(){ vUv = aUv; float d = textureLod(uDepth, aUv, 0.0).r; vD = d;\n" +
  " vec3 p = vec3((aUv.x - uEye.x) * uP.x, (uEye.y - aUv.y) * uP.x, (d - uP.z) * uP.y); vPos = p;\n" +
  " gl_Position = uMVP * vec4(p, 1.0); }\n";

export const FS_PLATE =
  "#version 300 es\n" +
  "precision highp float;\n" +
  "in vec2 vUv; in vec3 vPos; in float vD;\n" +
  "uniform sampler2D uSat, uGro, uDepth;\n" +
  "uniform vec4 uGroR, uFace, uFade; uniform float uMood, uReveal, uWarm, uBlend, uOn, uLensR, uTime, uHov, uTint, uLight;\n" +
  "uniform vec3 uL, uC0, uC1, uBg, uInk;\n" +
  "out vec4 o;\n" +
  "float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }\n" +
  "float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), f.x), f.y); }\n" +
  "float lshadow(vec3 C){ float hgt = max(C.z - vPos.z, 0.0); vec2 sc = C.xy - uL.xy / max(uL.z, .35) * hgt * .55; float d = length(vPos.xy - sc);\n" +
  "  float bl = .05 + .22 * hgt; return (1.0 - smoothstep(uLensR - bl, uLensR + bl * 1.4, d)) * clamp(1.15 - hgt * .55, 0.0, 1.0); }\n" +
  "float ring(vec3 C){ float d = length(vPos.xy - C.xy); return exp(-pow((d - uLensR * 1.12) / .07, 2.0)); }\n" +
  "void main(){\n" +
  " vec3 sat = texture(uSat, vUv, -0.6).rgb;\n" +
  " vec2 gu = (vUv - uGroR.xy) / uGroR.zw; vec3 gro = texture(uGro, clamp(gu, 0.0, 1.0), -0.6).rgb;\n" +
  " vec2 e = (vUv - uFace.xy) / uFace.zw; float el = length(e);\n" +
  " float m = 1.0 - smoothstep(.74, 1.0, el);\n" +
  " float w;\n" +
  // au repos : masque doux linéaire ; pendant le changement d'humeur : fondu par dissolution
  " if (uBlend > .5) { w = m * (1.0 - uMood); } else { float n = .62 * vn(vUv * 64.0) + .38 * vn(vUv * 190.0 + 7.3); w = m * smoothstep(n - .045, n + .045, (1.0 - uMood) * 1.2 - .1); }\n" +
  " vec3 col = mix(sat, gro, w);\n" +
  " float lum = dot(col, vec3(.299, .587, .114));\n" +
  // teinte : bichromie fond vers encre par la luminance
  " col = mix(col, mix(uBg, uInk, clamp((lum - .072) * 1.2376, 0.0, 1.0)), uTint);\n" +
  // relief à partir de la carte de profondeur floutée
  " vec2 tx = vec2(1.0 / 512.0, 0.0);\n" +
  " float dx = texture(uDepth, vUv + tx.xy).r - texture(uDepth, vUv - tx.xy).r;\n" +
  " float dy = texture(uDepth, vUv + tx.yx).r - texture(uDepth, vUv - tx.yx).r;\n" +
  " vec3 n = normalize(vec3(-dx * 22.0, dy * 22.0, 1.0));\n" +
  " col *= 1.02 + mix(.16, .05, uLight) * (dot(n, normalize(uL)) - .62);\n" +
  " col = mix(col, vec3(lum) * vec3(.95, 1.0, .95), .22 * (1.0 - uTint));\n" +
  // humeur : lumière chaude sur le visage quand il est satisfait
  " float fl = exp(-dot(e, e) * .55);\n" +
  " col *= mix(vec3(.93, .965, 1.0), vec3(1.0), uMood * .8 + .2 * (1.0 - fl) + uLight);\n" +
  " col *= 1.0 + uWarm * .12 * fl * (1.0 - uLight);\n" +
  " col = mix(col, col * vec3(1.06, 1.0, .9), uWarm * fl * .6);\n" +
  // ombre portée et occlusion de contact des lunettes
  " float sh = max(lshadow(uC0), lshadow(uC1));\n" +
  " float ao = max(ring(uC0), ring(uC1)) * uOn;\n" +
  " col *= 1.0 - .5 * sh - .38 * ao;\n" +
  // découpe : silhouette par profondeur + traits clairs, bords fondus
  " float bgL = .072;\n" +
  " float cov = max(smoothstep(.06, .24, vD), smoothstep(.035, .15, dot(sat, vec3(.299, .587, .114)) - bgL));\n" +
  " float edge = smoothstep(0.0, .07, vUv.x) * smoothstep(1.0, .93, vUv.x) * smoothstep(0.0, .05, vUv.y) * smoothstep(1.0, .86, vUv.y);\n" +
  " vec2 fe = (vUv - uFade.xy) / uFade.zw; float a = cov * edge * (1.0 - smoothstep(.68, 1.0, length(fe)));\n" +
  // gravure qui s'encre : les traits clairs d'abord
  " float ink = clamp(uReveal * 1.8 - (1.0 - lum * 1.5) * .8, 0.0, 1.0);\n" +
  " a *= ink;\n" +
  " o = vec4(col * a, a);\n" +
  "}\n";

export const VS_FULL =
  "#version 300 es\n" +
  "out vec2 vUv;\n" +
  "void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); vUv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }\n";

export function fsGoggles(LX: number, RR: number, RT: number, STEPS: number): string {
  return (
    "#version 300 es\n" +
    "precision highp float;\n" +
    "uniform mat4 uInvVP, uVP, uGinv; uniform vec3 uGsc; uniform vec3 uA[2]; uniform vec3 uT[2]; uniform vec3 uR[2];\n" +
    "uniform vec2 uHW; uniform vec4 uBound; uniform vec2 uRes; uniform sampler2D uEnv, uPD;\n" +
    "uniform float uTime, uLens, uSweep, uPix, uMood; uniform vec3 uL, uAcc, uGlw;\n" +
    "out vec4 o;\n" +
    "const float PI = 3.14159265; const float LX = " + LX.toFixed(3) + "; const float RR = " + RR.toFixed(3) + "; const float RT = " + RT.toFixed(3) + ";\n" +
    "const float GR = .22; const float CR = .244;\n" +
    "float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }\n" +
    "float sdTorus(vec3 p){ vec2 q = vec2(length(p.xy) - RR, p.z); return length(q) - RT; }\n" +
    "float sdCup(vec3 p){ p.z += .095; vec2 d = vec2(length(p.xy) - CR + .026, abs(p.z) - .066 + .026); return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - .026; }\n" +
    "float sdGlass(vec3 p){ vec3 r = vec3(GR, GR, .036); float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }\n" +
    "float sdCaps(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }\n" +
    "float sdRib(vec3 p, vec3 a, vec3 b, float hw){ vec3 ba = b - a; float L = max(length(ba), 1e-4); vec3 t = ba / L; float h = clamp(dot(p - a, t), 0.0, L);\n" +
    "  vec3 q = p - (a + t * h); vec3 w = normalize(vec3(0.0, 1.0, 0.0) - t * t.y); vec3 n = cross(t, w);\n" +
    "  vec3 c = abs(vec3(dot(q, w), dot(q, n), dot(q, t))) - vec3(hw, .012, 0.0); return length(max(c, 0.0)) + min(max(c.x, c.y), 0.0) - .005; }\n" +
    "vec3 toL(vec3 p){ return (uGinv * vec4(p, 1.0)).xyz / uGsc; }\n" +
    "vec2 mapG(vec3 q){ vec3 l = vec3(abs(q.x) - LX, q.y, q.z);\n" +
    "  float dRim = sdTorus(l); float dGl = sdGlass(l); float dCup = sdCup(l);\n" +
    "  float dBr = sdCaps(vec3(abs(q.x), q.y, q.z), vec3(0.0, .06, -.02), vec3(LX - RR + .02, .045, -.01), .028);\n" +
    "  float a = atan(l.y, l.x); float ac = (floor(a / (PI * .5)) + .5) * PI * .5;\n" +
    "  float dRv = length(l - vec3(cos(ac) * RR, sin(ac) * RR, RT * .82)) - .019;\n" +
    "  vec2 r = vec2(min(min(dRim, dBr), dRv), 1.0);\n" +
    "  if (dGl < r.x) r = vec2(dGl, 2.0); if (dCup < r.x) r = vec2(dCup, 3.0); return r; }\n" +
    "vec2 map(vec3 p){ vec2 r = mapG(toL(p)); r.x *= min(uGsc.x, min(uGsc.y, uGsc.z));\n" +
    "  for (int s = 0; s < 2; s++){ float d0 = sdRib(p, uA[s], uT[s], uHW.x); if (d0 < r.x) r = vec2(d0, 4.0);\n" +
    "    float d1 = sdRib(p, uT[s], uR[s], uHW.y); if (d1 < r.x) r = vec2(d1, 5.0); }\n" +
    "  return r; }\n" +
    "vec3 nrm(vec3 p, float e){ const vec2 k = vec2(1.0, -1.0);\n" +
    "  return normalize(k.xyy * map(p + k.xyy * e).x + k.yyx * map(p + k.yyx * e).x + k.yxy * map(p + k.yxy * e).x + k.xxx * map(p + k.xxx * e).x); }\n" +
    "vec3 env(vec3 d, float b){ vec2 uv = vec2(atan(d.x, d.z) / (2.0 * PI) + .5, acos(clamp(d.y, -1.0, 1.0)) / PI); vec3 c = texture(uEnv, uv, b).rgb; return c * c * 2.4; }\n" +
    "float mark(float k, vec2 p){ vec2 d = abs(p - 2.0); float mx = max(d.x, d.y);\n" +
    "  if (k < .5) return float(mx > 1.5); if (k < 1.5) return float(min(d.x, d.y) < .5); if (k < 2.5) return float(mx < 1.5); return float(mx < .5 || d.x + d.y > 3.5); }\n" +
    "vec3 lensPat(vec2 q, float side){\n" +
    "  vec2 g = q * vec2(7.0, 5.0) + vec2(uTime * .7 + side * 5.0, 0.0); vec2 c = floor(g); vec2 f = fract(g); vec2 px = floor(f * vec2(4.0, 6.0));\n" +
    "  float bit = step(.48, h12(c * 7.13 + px * 1.7 + floor(uTime * 2.0 + h12(c) * 10.0) * .37));\n" +
    "  float inG = step(px.x, 2.5) * step(px.y, 4.5) * step(.25, h12(vec2(c.y, 3.0)));\n" +
    "  vec3 a = vec3(.93, .89, .8) * .13 * bit * inG;\n" +
    "  vec2 g2 = q * 4.2 + vec2(uTime * .3 + side * 3.0, 0.0); vec2 c2 = floor(g2); vec2 p2 = floor(fract(g2) * 7.0) - 1.0;\n" +
    "  float inM = step(0.0, p2.x) * step(p2.x, 4.0) * step(0.0, p2.y) * step(p2.y, 4.0) * step(.38, h12(c2 + 9.0));\n" +
    "  float on = mark(floor(h12(c2 * 3.7) * 4.0), p2);\n" +
    "  vec3 b = mix(uAcc, uGlw, h12(c2)) * .6 * on * inM;\n" +
    "  return mix(a, b, uLens); }\n" +
    "void main(){\n" +
    "  vec2 ndc = gl_FragCoord.xy / uRes * 2.0 - 1.0;\n" +
    "  vec4 pn = uInvVP * vec4(ndc, -1.0, 1.0); pn /= pn.w; vec4 pf = uInvVP * vec4(ndc, 1.0, 1.0); pf /= pf.w;\n" +
    "  vec3 ro = pn.xyz, rd = normalize(pf.xyz - pn.xyz);\n" +
    "  vec3 oc = ro - uBound.xyz; float b = dot(oc, rd); float c = dot(oc, oc) - uBound.w * uBound.w; float h = b * b - c;\n" +
    "  if (h < 0.0) { o = vec4(0.0); return; }\n" +
    "  h = sqrt(h); float t = max(-b - h, 0.0), tmax = -b + h;\n" +
    "  float dmin = 1e9, tmin = t; vec2 res = vec2(0.0); bool hit = false;\n" +
    "  for (int i = 0; i < " + STEPS + "; i++){ vec2 m = map(ro + rd * t);\n" +
    "    if (m.x < dmin) { dmin = m.x; tmin = t; }\n" +
    "    if (m.x < uPix * .28) { hit = true; res = m; break; }\n" +
    "    t += m.x * .9; if (t > tmax) break; }\n" +
    "  float cov = 1.0;\n" +
    "  if (!hit) { cov = 1.0 - smoothstep(0.0, uPix * 1.1, dmin); if (cov <= .002) { o = vec4(0.0); return; } t = tmin; res = map(ro + rd * t); if (res.y > 1.5 && res.y < 2.5) res.y = 1.0; }\n" +
    "  vec3 p = ro + rd * t; float id = res.y;\n" +
    "  if (id > 3.5) { vec4 cp = uVP * vec4(p, 1.0); float z = cp.z / cp.w * .5 + .5; float pz = texture(uPD, gl_FragCoord.xy / uRes).r;\n" +
    "    float bias = id < 4.5 ? .0012 : .0002; cov *= 1.0 - smoothstep(bias - .0004, bias + .0006, z - pz); if (cov <= .002) { o = vec4(0.0); return; } }\n" +
    "  vec3 N = nrm(p, max(uPix * .5, .0012)); vec3 V = -rd; float NoV = clamp(dot(N, V), 0.0, 1.0);\n" +
    "  vec3 R = reflect(rd, N); vec3 L = normalize(uL); vec3 H = normalize(L + V);\n" +
    "  float NoL = max(dot(N, L), 0.0), NoH = max(dot(N, H), 0.0);\n" +
    "  vec3 E = env(R, id < 1.5 ? 1.6 : (id < 2.5 ? .4 : 2.0)); vec3 q = toL(p); vec3 l = vec3(abs(q.x) - LX, q.y, q.z); float side = sign(q.x);\n" +
    "  vec3 col;\n" +
    "  if (id < 1.5) {\n" +
    "    vec3 F0 = vec3(.98, .8, .5); float rr = length(l.xy);\n" +
    "    float brush = mix(1.0, .84 + .16 * sin(rr * 900.0), clamp(1.0 - uPix * 160.0, 0.0, 1.0));\n" +
    "    vec3 F = F0 + (1.0 - F0) * pow(1.0 - NoV, 5.0);\n" +
    "    col = E * F * brush * 1.1 + F0 * pow(NoH, 60.0) * 1.6 + F0 * .16 * NoL + F0 * .06 + vec3(.06, .04, .01) * (1.0 - NoV);\n" +
    "    col += vec3(1.0, .97, .9) * pow(NoH, 140.0) * 1.1;\n" +
    "  } else if (id < 2.5) {\n" +
    "    vec2 lp = l.xy / GR; float d2 = dot(lp, lp); float r = sqrt(d2);\n" +
    "    float mir = .5 + .5 * pow(1.0 - NoV, 5.0);\n" +
    "    vec3 irid = .5 + .5 * cos(6.2831 * (vec3(0.0, .33, .67) + 1.6 * NoV + .35 * r));\n" +
    "    vec3 refl = E * mix(vec3(1.0), irid, .16 * (1.0 - smoothstep(.75, .95, r)));\n" +
    "    vec2 mq = lp / (1.0 + .45 * (1.0 - d2));\n" +
    "    vec3 inside = lensPat(mq, side) * (1.0 - smoothstep(.72, .9, r)) + vec3(.004, .01, .012);\n" +
    "    col = inside * (1.0 - mir) + refl * mir * .62;\n" +
    "    col *= mix(1.0, .55, smoothstep(-.3, 1.0, lp.y));\n" +
    "    col += vec3(1.0) * pow(NoH, 110.0) * 1.6;\n" +
    "    float sw = (uSweep > 0.0 && uSweep < 1.0) ? exp(-pow((dot(lp, normalize(vec2(1.0, .75))) - (uSweep * 3.6 - 1.8)) * 3.2, 2.0)) : 0.0;\n" +
    "    col += sw * vec3(.75, .97, 1.0) * .9;\n" +
    "  } else if (id < 3.5) {\n" +
    "    float gr = h12(floor(l.xy * 900.0));\n" +
    "    col = vec3(.075, .052, .04) * (.35 + .65 * NoL) * (.82 + .36 * gr) + E * .05 + vec3(1.0, .9, .8) * pow(NoH, 26.0) * .14;\n" +
    "  } else {\n" +
    "    int s = p.x < 0.0 ? 0 : 1; vec3 a0 = id < 4.5 ? uA[s] : uT[s]; vec3 b0 = id < 4.5 ? uT[s] : uR[s];\n" +
    "    vec3 tt = normalize(b0 - a0); float al = dot(p - a0, tt); vec3 w = normalize(vec3(0.0, 1.0, 0.0) - tt * tt.y);\n" +
    "    float across = abs(dot(p - a0 - tt * al, w)) / (id < 4.5 ? uHW.x : uHW.y);\n" +
    "    float gr = h12(floor(vec2(al * 520.0, across * 14.0)));\n" +
    "    vec3 base = vec3(.11, .074, .052) * (.82 + .32 * gr);\n" +
    "    base *= mix(1.0, .55, smoothstep(.84, 1.0, across));\n" +
    "    col = base * (.34 + .66 * NoL) + E * .07 + vec3(1.0, .9, .78) * pow(NoH, 22.0) * .2;\n" +
    "    float stitch = smoothstep(.52, .58, across) * (1.0 - smoothstep(.74, .8, across)) * step(.36, fract(al * 26.0));\n" +
    "    col = mix(col, uAcc * 1.25, stitch);\n" +
    "    float sl = length(b0 - a0);\n" +
    "    if (id < 4.5) cov *= smoothstep(0.0, .16, sl - al); else { col *= .7; cov *= smoothstep(.22, .02, al); }\n" +
    "  }\n" +
    "  o = vec4(col * cov, cov);\n" +
    "}\n"
  );
}

export const FS_BRIGHT =
  "#version 300 es\n" +
  "precision highp float; in vec2 vUv; uniform sampler2D uT; uniform vec2 uTx; out vec4 o;\n" +
  "vec3 b(vec2 uv){ vec4 c = texture(uT, uv); return max(c.rgb - .62, 0.0) * 1.7; }\n" +
  "void main(){ vec3 s = b(vUv + uTx * vec2(-1.0, -1.0)) + b(vUv + uTx * vec2(1.0, -1.0)) + b(vUv + uTx * vec2(-1.0, 1.0)) + b(vUv + uTx); o = vec4(s * .25, 1.0); }\n";

export const FS_BLUR =
  "#version 300 es\n" +
  "precision highp float; in vec2 vUv; uniform sampler2D uT; uniform vec2 uDir; out vec4 o;\n" +
  "void main(){ vec3 c = texture(uT, vUv).rgb * .227;\n" +
  " c += (texture(uT, vUv + uDir * 1.385).rgb + texture(uT, vUv - uDir * 1.385).rgb) * .316;\n" +
  " c += (texture(uT, vUv + uDir * 3.231).rgb + texture(uT, vUv - uDir * 3.231).rgb) * .07;\n" +
  " o = vec4(c, 1.0); }\n";

export const FS_COMP =
  "#version 300 es\n" +
  "precision highp float; in vec2 vUv;\n" +
  "uniform sampler2D uPlate, uGog, uBloom; uniform vec2 uImp, uRes; uniform float uAge, uAb, uRays, uTime, uAsp, uSpk, uExpo, uBloomK, uVig, uLight; uniform vec3 uRing, uGlw;\n" +
  "out vec4 o;\n" +
  "float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }\n" +
  "vec4 S(vec2 uv){ vec4 g = texture(uGog, uv); vec4 p = texture(uPlate, uv); return g + p * (1.0 - g.a); }\n" +
  "void main(){\n" +
  "  vec2 uv = vUv; float ring = 0.0;\n" +
  "  if (uAge >= 0.0 && uAge < 1.6) {\n" +
  "    vec2 d = (uv - uImp) * vec2(uAsp, 1.0); float r = length(d);\n" +
  "    float w = .03 + .06 * uAge; float r1 = exp(-pow((r - uAge * 1.3) / w, 2.0)) * exp(-2.6 * uAge);\n" +
  "    float r2 = exp(-pow((r - uAge * .78) / (w * .7), 2.0)) * exp(-3.6 * uAge) * .5;\n" +
  "    vec2 dir = r > 1e-4 ? d / r : vec2(0.0); uv -= dir / vec2(uAsp, 1.0) * (r1 + r2) * .028; ring = r1 + r2; }\n" +
  "  vec4 c;\n" +
  "  if (uAb > .002) { vec2 k = (uv - uImp) * uAb * .014; vec4 cr = S(uv + k), cg = S(uv), cb = S(uv - k); c = vec4(cr.r, cg.g, cb.b, max(cg.a, max(cr.a, cb.a))); }\n" +
  "  else c = S(uv);\n" +
  "  vec3 glow = texture(uBloom, uv).rgb * uBloomK;\n" +
  "  if (uRays > .01) { vec3 acc = vec3(0.0); vec2 st = (uImp - uv) / 18.0; vec2 sp = uv; float dec = 1.0;\n" +
  "    for (int i = 0; i < 18; i++) { sp += st; acc += texture(uBloom, sp).rgb * dec; dec *= .925; }\n" +
  "    glow += acc * uRays * .16; }\n" +
  "  glow += uRing * ring * .32;\n" +
  "  if (uSpk > .001) { vec2 d = (vUv - uImp) * vec2(uAsp, 1.0); float r = length(d); float an = atan(d.y, d.x);\n" +
  "    float k = floor(an / 6.2831 * 22.0); float ra = h12(vec2(k, 7.0)); float head = .085 + (1.0 - uSpk) * (.16 + .2 * ra);\n" +
  "    float ang = abs(fract(an / 6.2831 * 22.0) - .5);\n" +
  "    float sp = smoothstep(.045, 0.0, ang) * smoothstep(head - .035, head, r) * smoothstep(head + .01, head, r) * step(.35, ra);\n" +
  "    glow += mix(uGlw, vec3(1.0, .96, .88), ra) * sp * uSpk * 1.6; }\n" +
  "  vec2 vg = (vUv - .5) * vec2(uAsp, 1.0); c.rgb *= 1.0 - .25 * uVig * pow(length(vg) * 1.1, 2.4);\n" +
  "  c.rgb *= uExpo;\n" +
  "  c.rgb += (h12(gl_FragCoord.xy + fract(uTime) * 97.0) - .5) * .035 * c.a;\n" +
  "  if (uLight > .5) { float k = clamp(dot(glow, vec3(.3333)) * .6, 0.0, .7); o = vec4(c.rgb * (1.0 - k) + uRing * k, c.a + k * (1.0 - c.a)); }\n" +
  "  else o = vec4(c.rgb + glow, c.a);\n" +
  "}\n";
