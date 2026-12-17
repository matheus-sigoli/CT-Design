// Gera as animações Lottie do site (transparentes, 30 fps).
import { writeFileSync } from "node:fs";

const EASE_OUT = { o: { x: [0.2], y: [0.7] }, i: { x: [0.1], y: [1] } };
const EASE_OUT_2 = { o: { x: [0.2, 0.2], y: [0.7, 0.7] }, i: { x: [0.1, 0.1], y: [1, 1] } };
const k1 = (t, s, e2 = EASE_OUT) => ({ t, s: [s], ...e2 });
const k2 = (t, s) => ({ t, s, ...EASE_OUT_2 });
const est = (v) => ({ a: 0, k: v });
const ani = (k) => ({ a: 1, k });
const branco = [1, 1, 1, 1];

function camada(nome, ind, shapes, ks, op) {
  return {
    ddd: 0, ind, ty: 4, nm: nome, sr: 1, ip: 0, op, st: 0, bm: 0,
    ks: {
      o: ks.o ?? est(100), r: est(0),
      p: ks.p ?? est([0, 0, 0]), a: ks.a ?? est([0, 0, 0]), s: ks.s ?? est([100, 100, 100]),
    },
    shapes,
  };
}
const grupo = (nm, it) => ({ ty: "gr", nm, it: [...it, { ty: "tr", p: est([0, 0]), a: est([0, 0]), s: est([100, 100]), r: est(0), o: est(100), sk: est(0), sa: est(0) }] });
const cor = (sid) => ({ a: 0, k: branco, sid });

// ---------- Monograma CT se desenhando (640×640, viewBox da logo deslocado em 300) ----------
const OP = 72;
const logo = {
  v: "5.12.0", fr: 30, ip: 0, op: OP, w: 640, h: 640, nm: "ct-monograma", ddd: 0, assets: [],
  slots: { tinta: { p: { a: 0, k: branco } } },
  layers: [
    camada("haste do T", 1, [grupo("haste", [
      { ty: "rc", nm: "r", d: 1, p: est([406, 406]), s: est([72, 292]), r: est(0) },
      { ty: "fl", nm: "f", c: cor("tinta"), o: est(100), r: 1 },
    ])], { a: est([406, 260, 0]), p: est([406, 260, 0]), s: ani([k2(24, [100, 0, 100]), k2(42, [100, 100, 100])]) }, OP),
    camada("barra do T", 2, [grupo("barra", [
      { ty: "rc", nm: "r", d: 1, p: est([433.5, 260]), s: est([377, 74]), r: est(0) },
      { ty: "fl", nm: "f", c: cor("tinta"), o: est(100), r: 1 },
    ])], { a: est([245, 260, 0]), p: est([245, 260, 0]), s: ani([k2(14, [0, 100, 100]), k2(32, [100, 100, 100])]) }, OP),
    camada("círculo", 3, [grupo("anel", [
      { ty: "el", nm: "e", d: 1, p: est([318, 323]), s: est([537, 537]) },
      { ty: "st", nm: "s", c: cor("tinta"), o: est(100), w: est(73), lc: 1, lj: 1, ml: 4 },
      { ty: "tm", nm: "t", s: est(0), e: ani([k1(0, 0), k1(26, 83.75)]), o: est(117.5), m: 1 },
    ])], {}, OP),
  ],
};

// ---------- Confirmação (verde + check preto, 200×200) ----------
const OP2 = 40;
const check = {
  v: "5.12.0", fr: 30, ip: 0, op: OP2, w: 200, h: 200, nm: "ct-check", ddd: 0, assets: [],
  slots: { fundo: { p: { a: 0, k: [0.239, 1, 0.478, 1] } } },
  layers: [
    camada("check", 1, [grupo("risco", [
      { ty: "sh", nm: "p", d: 1, ks: est({ c: false, v: [[58, 102], [88, 130], [144, 72]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]] }) },
      { ty: "st", nm: "s", c: est([0, 0, 0, 1]), o: est(100), w: est(18), lc: 2, lj: 2 },
      { ty: "tm", nm: "t", s: est(0), e: ani([k1(10, 0), k1(26, 100)]), o: est(0), m: 1 },
    ])], {}, OP2),
    camada("disco", 2, [grupo("disco", [
      { ty: "el", nm: "e", d: 1, p: est([100, 100]), s: est([188, 188]) },
      { ty: "fl", nm: "f", c: { a: 0, k: [0.239, 1, 0.478, 1], sid: "fundo" }, o: est(100), r: 1 },
    ])], {
      a: est([100, 100, 0]), p: est([100, 100, 0]),
      s: ani([k2(0, [0, 0, 100]), k2(10, [112, 112, 100]), k2(18, [100, 100, 100])]),
    }, OP2),
  ],
};

writeFileSync("public/lottie/ct-monograma.json", JSON.stringify(logo));
writeFileSync("public/lottie/ct-check.json", JSON.stringify(check));
writeFileSync("public/lottie/controls.json", JSON.stringify({
  "ct-monograma": { tinta: { label: "Cor do monograma", type: "color" } },
  "ct-check": { fundo: { label: "Cor do disco", type: "color" } },
}, null, 2));
console.log("ok");
