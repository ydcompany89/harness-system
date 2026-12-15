// RHARA SHOE 브랜드 소개서 — 르무통 헤리티지 톤(사람·손·현장, 어두운 시네마 톤) · 2026-12-15
const pptxgen = require("pptxgenjs");
const I = __dirname + "/img/";
const C = { ink: "0D1B14", card: "14281D", lime: "C6F432", paper: "F3F1EC", paper2: "EAE7E0", white: "FFFFFF", gray: "6B746E", line: "D9D5CC", mute: "CFCBC1", sub: "C9CFC8" };
const F = "맑은 고딕", W = 13.33, H = 7.5, M = 0.75;
const p = new pptxgen(); p.layout = "LAYOUT_WIDE"; p.title = "RHARA SHOE 브랜드 소개서";
const t = (s, x, y, w, h, txt, o) => s.addText(txt, Object.assign({ x, y, w, h, fontFace: F, color: C.ink, margin: 0, valign: "top" }, o));
const cover = (s, n, x, y, w, h) => s.addImage({ path: I + n, x, y, w, h, sizing: { type: "cover", w, h } });
const dim = (s, x, y, w, h, tr) => s.addShape(p.ShapeType.rect, { x, y, w, h, fill: { color: C.ink, transparency: tr }, line: { type: "none" } });
const bar = (s, y, dark) => { s.addShape(p.ShapeType.rect, { x: M, y, w: W - 2 * M, h: 0.02, fill: { color: dark ? "33453A" : C.line }, line: { type: "none" } });
  s.addShape(p.ShapeType.rect, { x: M, y, w: (W - 2 * M) * 0.45, h: 0.02, fill: { color: dark ? C.white : C.ink }, line: { type: "none" } }); };
const head = (s, txt, y, color) => t(s, 0, y, W, 1.2, txt, { align: "center", fontSize: 26, color: color || C.ink, lineSpacingMultiple: 1.3 });

// 01 히어로
let s = p.addSlide(); s.background = { color: C.ink };
cover(s, "press.jpg", 0, 0, W, H); dim(s, 0, 0, W, H, 45);
t(s, 0, 2.55, W, 1.6, "서서 일하는 발을 위해\n바닥부터 다시 만듭니다", { align: "center", fontSize: 36, bold: true, color: C.white, lineSpacingMultiple: 1.25 });
t(s, 0, 4.35, W, 0.8, "그리고, 깎고, 찍어 내고, 손으로 맞춥니다.\n라라슈는 공장의 바닥에서 시작합니다.", { align: "center", fontSize: 14, color: C.sub, lineSpacingMultiple: 1.6 });
s.addImage({ path: I + "logo.png", x: W / 2 - 0.3, y: 6.5, w: 0.6, h: 0.5 });

// 02 사람들
s = p.addSlide(); s.background = { color: C.paper };
t(s, 0, 0.35, W, 0.7, "MADE for STANDING  ·  RHARA SHOE  ·  MADE for STANDING", { align: "center", fontSize: 26, bold: true, color: C.mute });
head(s, "라라슈가 당신에게\n소개하고 싶은 사람들이 있습니다", 1.2);
[["last-hold.jpg", "편하지 않으면 내놓지 않습니다", "○○○ · 기획", "서서 일하는 하루를 떠올리며\n신골부터 다시 고릅니다."],
 ["sketch.jpg", "발등이 닿는 높이부터 그립니다", "디자인", "시제품 위에 직접 선을 긋고,\n맞을 때까지 다시 그립니다."],
 ["mold-edit.jpg", "결 하나까지 금형에 새깁니다", "금형", "밑창의 결과 그립 자리를\n금형에 새기고 손으로 다듬습니다."],
 ["size-check.jpg", "그날 만든 신발은 그날 잽니다", "품질", "치수를 재고, 불량은 종류별로\n적어 다음 생산에 반영합니다."]].forEach((r, i) => {
  const w = 2.79, g = 0.18, x = M + i * (w + g), y = 2.75;
  cover(s, r[0], x, y, w, 2.3);
  s.addShape(p.ShapeType.rect, { x, y: y + 2.3, w, h: 1.85, fill: { color: C.white }, line: { type: "none" } });
  t(s, x + 0.22, y + 2.48, w - 0.4, 0.3, "“" + r[1] + "”", { fontSize: 9.5, color: C.gray });
  t(s, x + 0.22, y + 2.88, w - 0.4, 0.35, r[2], { fontSize: 14, bold: true });
  t(s, x + 0.22, y + 3.28, w - 0.4, 0.7, r[3], { fontSize: 10, color: C.gray, lineSpacingMultiple: 1.4 }); });

// 03 한 사람 — 기획
s = p.addSlide(); s.background = { color: C.ink };
cover(s, "last-hold.jpg", 0, 0, 7.6, H);
t(s, 8.3, 2.2, 4.4, 0.4, "PLANNING", { fontSize: 10, bold: true, color: C.sub, charSpacing: 4 });
t(s, 8.3, 2.7, 4.4, 1.6, "“편하지 않으면\n내놓지 않습니다”", { fontSize: 28, bold: true, color: C.white, lineSpacingMultiple: 1.25 });
t(s, 8.3, 4.5, 4.4, 1.2, "한 손에는 신발, 한 손에는 신골.\n발이 닿는 모양이 맞을 때까지\n신골부터 다시 고릅니다.", { fontSize: 13, color: C.sub, lineSpacingMultiple: 1.6 });
t(s, 8.3, 6.2, 4.4, 0.3, "○○○ · 기획", { fontSize: 12, bold: true, color: C.white });

// 04 일곱 번의 손길
s = p.addSlide(); s.background = { color: C.paper2 };
head(s, "편안함이 당신의 두 발에 닿기까지,\n라라슈의 일곱 번의 손길", 0.55);
["mold.jpg", "grip-pad.jpg", "lasts.jpg"].forEach((n, i) => { const w = 3.88, x = M + i * (w + 0.06); cover(s, n, x, 1.95, w, 4.6); });
bar(s, 6.85);

// 05 그립 — 한 장면
s = p.addSlide(); s.background = { color: C.ink };
cover(s, "grip-pad.jpg", 0, 0, W, H); dim(s, 0, 0, W, H, 40);
t(s, 0, 2.7, W, 1.4, "네 곳의 그립,\n하나씩 손으로 끼웁니다", { align: "center", fontSize: 34, bold: true, color: C.white, lineSpacingMultiple: 1.25 });
t(s, 0, 4.35, W, 0.5, "밑창 네 곳에 쿼드그립 패드를 눌러 끼우고, 다시 손으로 확인합니다.", { align: "center", fontSize: 14, color: C.sub });

// 06 숫자
s = p.addSlide(); s.background = { color: C.paper };
head(s, "숫자로 보는 라라슈", 1.0);
[["160%", "첫 와디즈 펀딩 달성률"], ["63", "박람회 현장에서\n신어 보고 산 켤레"], ["4", "밑창 쿼드그립 패드"], ["97%", "어느 하루의\n검사 합격률"]].forEach((r, i) => {
  const w = 2.79, x = M + i * (w + 0.18), y = 2.4;
  s.addShape(p.ShapeType.rect, { x, y, w, h: 2.6, fill: { color: C.white }, line: { type: "none" } });
  t(s, x, y + 0.55, w, 0.9, r[0], { align: "center", fontSize: 40, bold: true, color: i === 0 ? "7FA30F" : C.ink });
  t(s, x, y + 1.6, w, 0.7, r[1], { align: "center", fontSize: 11, color: C.gray, lineSpacingMultiple: 1.4 }); });
t(s, 0, 5.75, W, 0.4, "숫자는 2026년 12월 기준입니다.", { align: "center", fontSize: 9, color: C.gray });

// 07 마무리
s = p.addSlide(); s.background = { color: C.ink };
cover(s, "lineup.jpg", 0, 0, W, H); dim(s, 0, 0, W, H, 35);
t(s, 0, 2.6, W, 1.0, "서서 일하는 하루에 진심.", { align: "center", fontSize: 36, bold: true, color: C.white });
t(s, 0, 3.75, W, 0.9, "오래 서 있는 사람의 발이 퇴근길까지 편하도록,\n라라슈는 오늘도 바닥부터 다시 만듭니다.", { align: "center", fontSize: 14, color: C.sub, lineSpacingMultiple: 1.6 });
t(s, 0, 5.4, W, 0.4, "MADE for STANDING", { align: "center", fontSize: 12, bold: true, color: C.lime, charSpacing: 4 });
t(s, 0, 5.85, W, 0.4, "rharashoe.com", { align: "center", fontSize: 11, color: C.white });

p.writeFile({ fileName: __dirname + "/RHARA_SHOE_브랜드소개서_만드는사람들.pptx" }).then(f => console.log("ok", f));
