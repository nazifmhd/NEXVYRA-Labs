/**
 * Generates the social-profile images (LinkedIn banner, Facebook cover,
 * Instagram intro post) in the same visual language as the share images.
 *
 *   node scripts/social-images.mjs   → brand-assets/social/*.png
 *
 * Content stays within site rules: no location, no invented claims.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const root = process.cwd();
const nm = (p) => readFile(path.join(root, "node_modules", p));
const [display, body, mono, markJpg] = await Promise.all([
  nm("@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff"),
  nm("@fontsource/inter/files/inter-latin-400-normal.woff"),
  nm("@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff"),
  readFile(path.join(root, "public/brand/nexvyra-mark.jpg")),
]);
const mark = `data:image/jpeg;base64,${markJpg.toString("base64")}`;
const fonts = [
  { name: "Space Grotesk", data: display, weight: 600, style: "normal" },
  { name: "Inter", data: body, weight: 400, style: "normal" },
  { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
];

const C = { bg: "#0A1C2F", sky: "#A8D8FF", action: "#368CEB" };
const SERVICES = ["AI Engineering", "Software Engineering", "Intelligent Automation", "Digital Innovation"];
const TAGLINE = "Engineering Intelligence. Building Tomorrow.";
const HOST = "www.nexvyralabs.com";

/** Absolutely positioned box. */
const abs = (style, ...kids) => h("div", { style: { position: "absolute", display: "flex", ...style } }, ...kids);

function backdrop(W, H, cell, glow) {
  return [
    ...Array.from({ length: Math.ceil(W / cell) + 1 }, (_, i) => abs({ left: i * cell, top: 0, width: 1, height: H, background: "rgba(168,216,255,0.07)" })),
    ...Array.from({ length: Math.ceil(H / cell) + 1 }, (_, i) => abs({ top: i * cell, left: 0, height: 1, width: W, background: "rgba(168,216,255,0.07)" })),
    abs({
      left: glow.x - glow.r, top: glow.y - glow.r, width: glow.r * 2, height: glow.r * 2, borderRadius: 9999,
      backgroundImage: "radial-gradient(circle at center, rgba(54,140,235,0.32) 0%, rgba(54,140,235,0.12) 38%, rgba(10,28,47,0) 70%)",
    }),
  ];
}

/** The Intelligence Core mark from the site hero / share images. */
function core(size, style) {
  const s = (d, o = {}) => h("path", { d, fill: "none", stroke: "rgba(168,216,255,0.45)", strokeWidth: 1.2, ...o });
  return h(
    "svg",
    { width: size, height: size, viewBox: "0 0 400 400", style: { position: "absolute", ...style } },
    h("ellipse", { cx: 200, cy: 200, rx: 185, ry: 54, fill: "none", stroke: "rgba(168,216,255,0.25)", transform: "rotate(-18 200 200)" }),
    h("polygon", { points: "200,70 312.6,135 312.6,265 200,330 87.4,265 87.4,135", fill: "rgba(217,238,255,0.10)", stroke: "rgba(168,216,255,0.7)", strokeWidth: 1.5 }),
    h("polygon", { points: "200,135 256.3,232.5 143.7,232.5", fill: "rgba(255,255,255,0.18)", stroke: "rgba(168,216,255,0.7)", strokeWidth: 1.5 }),
    s("M200 135 L200 70 M200 135 L312.6 135 M200 135 L87.4 135 M256.3 232.5 L312.6 135 M256.3 232.5 L312.6 265 M256.3 232.5 L200 330 M143.7 232.5 L87.4 135 M143.7 232.5 L87.4 265 M143.7 232.5 L200 330"),
    h("circle", { cx: 200, cy: 200, r: 34, fill: "rgba(54,140,235,0.45)" }),
    h("circle", { cx: 200, cy: 200, r: 11, fill: "#FFFFFF" }),
    h("circle", { cx: 372, cy: 150, r: 6, fill: C.action }),
  );
}

const text = (style, t) => h("div", { style: { display: "flex", ...style } }, t);
const label = (size, t) =>
  h("div", { style: { display: "flex", alignItems: "center", gap: size * 0.8, fontFamily: "JetBrains Mono", fontSize: size, letterSpacing: size * 0.18, color: C.action, textTransform: "uppercase" } },
    h("div", { style: { width: size * 2.2, height: 2, background: C.action } }), t);
const services = (size, gap) =>
  h("div", { style: { display: "flex", flexWrap: "wrap", gap, fontFamily: "JetBrains Mono", fontSize: size, letterSpacing: size * 0.12, color: "rgba(168,216,255,0.85)", textTransform: "uppercase" } },
    ...SERVICES.map((s, i) => h("div", { style: { display: "flex", alignItems: "center", gap } }, i > 0 ? h("div", { style: { width: 6, height: 6, borderRadius: 9999, background: C.action } }) : null, s)));
const wordmark = (size) =>
  h("div", { style: { display: "flex", alignItems: "center", gap: size * 0.6 } },
    h("img", { src: mark, width: size * 1.9, height: size * 1.9, style: { borderRadius: size * 0.45 } }),
    h("div", { style: { display: "flex", flexDirection: "column" } },
      text({ fontFamily: "Space Grotesk", fontSize: size, letterSpacing: size * 0.2 }, "NEXVYRA"),
      text({ fontFamily: "JetBrains Mono", fontSize: size * 0.47, letterSpacing: size * 0.3, color: C.sky }, "LABS")));

const frame = (W, H, kids) => h("div", { style: { width: W, height: H, display: "flex", position: "relative", background: C.bg, fontFamily: "Inter", color: "#FFFFFF", overflow: "hidden" } }, ...kids);

/* ── 1. LinkedIn company banner — 1128×191 shown, rendered at 2×. The logo
      overlaps the lower-left on mobile, so content sits centre-right. ── */
function linkedin() {
  const W = 2256, H = 382;
  return {
    W, H, el: frame(W, H, [
      ...backdrop(W, H, 48, { x: 1900, y: 120, r: 520 }),
      core(340, { right: 50, top: 21 }),
      abs({ left: 560, top: 0, height: H, flexDirection: "column", justifyContent: "center", gap: 26 },
        label(22, "AI engineering & software technology"),
        text({ fontFamily: "Space Grotesk", fontSize: 60, letterSpacing: -1.2, lineHeight: 1 }, TAGLINE),
        services(18, 16)),
    ]),
  };
}

/* ── 2. Facebook cover — 851×315 on desktop, sides cropped on mobile, so
      everything important stays in the centre. Rendered at 2×. ── */
function facebook() {
  const W = 1702, H = 630;
  return {
    W, H, el: frame(W, H, [
      ...backdrop(W, H, 56, { x: W / 2, y: H / 2, r: 620 }),
      core(520, { left: (W - 520) / 2, top: (H - 520) / 2, opacity: 0.35 }),
      abs({ left: 0, top: 0, width: W, height: H, flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 },
        label(22, "AI engineering & software technology"),
        text({ fontFamily: "Space Grotesk", fontSize: 80, letterSpacing: -1.5, lineHeight: 1.05, textAlign: "center", maxWidth: 1100, justifyContent: "center" }, TAGLINE),
        services(16, 14),
        text({ marginTop: 8, fontFamily: "JetBrains Mono", fontSize: 20, letterSpacing: 4, color: "rgba(168,216,255,0.6)" }, HOST.toUpperCase())),
    ]),
  };
}

/* ── 3. Instagram / LinkedIn first post — 1080×1080 introduction. ── */
function intro() {
  const W = 1080, H = 1080;
  return {
    W, H, el: frame(W, H, [
      ...backdrop(W, H, 54, { x: 860, y: 260, r: 560 }),
      core(440, { right: -70, top: 40 }),
      abs({ left: 0, top: 0, width: W, height: H, flexDirection: "column", justifyContent: "space-between", padding: "84px 84px" },
        wordmark(34),
        h("div", { style: { display: "flex", flexDirection: "column", gap: 30 } },
          label(22, "Introducing NEXVYRA Labs"),
          text({ fontFamily: "Space Grotesk", fontSize: 84, letterSpacing: -2, lineHeight: 1.02, maxWidth: 880 }, TAGLINE),
          text({ fontSize: 30, lineHeight: 1.45, color: "rgba(168,216,255,0.85)", maxWidth: 820 },
            "We engineer intelligent systems and dependable software that help businesses solve complex problems, operate smarter and build what’s next."),
          h("div", { style: { display: "flex", flexDirection: "column", gap: 14, marginTop: 8 } },
            ...SERVICES.map((s) =>
              h("div", { style: { display: "flex", alignItems: "center", gap: 16, fontFamily: "JetBrains Mono", fontSize: 22, letterSpacing: 2.5, textTransform: "uppercase", color: "#FFFFFF" } },
                h("div", { style: { width: 10, height: 10, borderRadius: 9999, background: C.action } }), s)))),
        h("div", { style: { display: "flex", justifyContent: "space-between", fontFamily: "JetBrains Mono", fontSize: 20, letterSpacing: 3, color: "rgba(168,216,255,0.65)", textTransform: "uppercase" } },
          h("span", null, "Remote-first · Worldwide"), h("span", null, HOST))),
    ]),
  };
}

const out = path.join(root, "brand-assets", "social");
await mkdir(out, { recursive: true });
for (const [name, make] of [["linkedin-banner", linkedin], ["facebook-cover", facebook], ["intro-post", intro]]) {
  const { W, H, el } = make();
  const png = Buffer.from(await new ImageResponse(el, { width: W, height: H, fonts }).arrayBuffer());
  await writeFile(path.join(out, `${name}.png`), png);
  console.log(`${name}.png  ${W}×${H}`);
}
