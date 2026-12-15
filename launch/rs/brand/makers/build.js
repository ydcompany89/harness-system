// RHARA SHOE 브랜드 소개서 — "라라슈는 이렇게 만듭니다" (2026-12-15, 제조 현장 사진 11장)
const pptxgen = require("pptxgenjs");
const I = __dirname + "/img/";
const C = { ink: "0D1B14", card: "14281D", lime: "C6F432", paper: "F3F1EC", paper2: "EAE7E0", white: "FFFFFF", gray: "6B746E", line: "D9D5CC", sub: "A9B8AC" };
const F = "맑은 고딕", W = 13.33, H = 7.5, M = 0.75;
const p = new pptxgen(); p.layout = "LAYOUT_WIDE"; p.title = "RHARA SHOE 브랜드 소개서";
const t = (s, x, y, w, h, txt, o) => s.addText(txt, Object.assign({ x, y, w, h, fontFace: F, color: C.ink, margin: 0, valign: "top" }, o));
const eb = (s, x, y, txt, color) => t(s, x, y, 8, 0.3, txt, { fontSize: 10, bold: true, color: color || C.gray, charSpacing: 4 });
const cover = (s, n, x, y, w, h) => s.addImage({ path: I + n, x, y, w, h, sizing: { type: "cover", w, h } });
let n = 0;
const page = (bg, dark) => { const s = p.addSlide(); s.background = { color: bg }; n++;
  t(s, M, H - 0.45, 8, 0.25, `RHARA SHOE · 라라슈는 이렇게 만듭니다   ${String(n).padStart(2, "0")}`, { fontSize: 8, color: dark ? C.sub : C.gray, charSpacing: 1 }); return s; };

// 01 표지
let s = page(C.ink, true);
s.addImage({ path: I + "logo.png", x: M, y: 0.6, w: 0.6, h: 0.5 });
cover(s, "grip-pad.jpg", 6.4, 0, 6.93, H);
eb(s, M, 2.4, "MADE for STANDING", C.lime);
t(s, M, 2.85, 5.4, 1.9, "라라슈는\n이렇게 만듭니다.", { fontSize: 42, bold: true, color: C.white, lineSpacingMultiple: 1.12 });
t(s, M, 4.85, 5.2, 0.5, "그리는 손부터 검사하는 손까지", { fontSize: 16, color: C.sub });

// 02 일곱 단계
s = page(C.paper);
eb(s, M, 0.7, "PROCESS");
t(s, M, 1.05, 7, 1.4, "한 켤레가 나오기까지\n일곱 단계를 거칩니다.", { fontSize: 32, bold: true, lineSpacingMultiple: 1.12 });
const steps = [["디자인", "sketch.jpg"], ["신골", "lasts.jpg"], ["금형", "mold.jpg"], ["사출", "press.jpg"], ["그립 패드", "grip-pad.jpg"], ["안창", "insole-fit.jpg"], ["검사", "size-check.jpg"]];
steps.forEach((r, i) => { const w = 1.6, g = 0.115, x = M + i * (w + g), y = 3.0;
  cover(s, r[1], x, y, w, 2.1);
  t(s, x, y + 2.25, w, 0.3, String(i + 1).padStart(2, "0"), { fontSize: 11, bold: true, color: C.gray });
  t(s, x, y + 2.55, w, 0.4, r[0], { fontSize: 16, bold: true }); });

// 03~09 단계별
const one = (no, en, title, body, a, b, dark) => {
  const s = page(dark ? C.card : (no % 2 ? C.white : C.paper), dark);
  eb(s, M, 0.7, `STEP ${String(no).padStart(2, "0")} · ${en}`, dark ? C.sub : C.gray);
  t(s, M, 1.05, 5.3, 1.5, title, { fontSize: 30, bold: true, color: dark ? C.white : C.ink, lineSpacingMultiple: 1.15 });
  t(s, M, 2.8, 4.9, 1.4, body, { fontSize: 14, color: dark ? C.sub : C.gray, lineSpacingMultiple: 1.5 });
  if (b) { cover(s, a, 6.3, 0.6, 3.6, 6.2); cover(s, b, 10.05, 0.6, 2.55, 6.2); }
  else cover(s, a, 6.3, 0.6, 6.3, 6.2);
  return s; };
one(1, "DESIGN", "연필로\n먼저 그립니다.", "시제품 위에 직접 선을 긋고,\n발등이 닿는 높이를 다시 잡습니다.", "sketch.jpg");
one(2, "LAST", "발 모양 틀,\n신골에서 시작합니다.", "사이즈마다 신골을 따로 두고,\n신발이 그 모양을 그대로 따르게 합니다.", "last-hold.jpg", "lasts.jpg");
one(3, "MOLD", "금형은\n손으로 다듬습니다.", "밑창의 결 하나까지 금형에 새기고,\n맞지 않는 곳은 직접 깎아 고칩니다.", "mold-edit.jpg", "mold.jpg");
one(4, "PRESS", "프레스에서\n밑창을 찍어 냅니다.", "바닥의 둥근 자리 네 곳은\n쿼드그립 패드가 들어갈 자리입니다.", "press.jpg", null, true);
one(5, "QUAD GRIP", "패드는 하나씩\n눌러 끼웁니다.", "밑창 네 곳에 쿼드그립 패드를\n손으로 하나씩 눌러 끼웁니다.", "grip-pad.jpg");
one(6, "INSOLE", "안창까지 넣어야\n한 켤레입니다.", "RS 안창을 넣고,\n뒤꿈치까지 맞는지 손으로 확인합니다.", "insole-fit.jpg");
s = one(7, "CHECK", "그날 만든 신발은\n그날 검사합니다.", "치수를 재고,\n불량은 종류별로 보드에 적습니다.", "size-check.jpg", "qc-board.jpg");
t(s, M, 4.6, 5, 0.35, "어느 하루의 기록", { fontSize: 11, bold: true, color: C.gray });
[["872족", "생산·검사"], ["846족", "합격"], ["97%", "합격률"]].forEach((r, i) => {
  t(s, M + i * 1.75, 5.0, 1.7, 0.6, r[0], { fontSize: 26, bold: true, color: i === 2 ? "7FA30F" : C.ink });
  t(s, M + i * 1.75, 5.65, 1.7, 0.3, r[1], { fontSize: 11, color: C.gray }); });

// 10 마무리
s = page(C.ink, true);
cover(s, "lineup.jpg", 0, 0, W, H);
s.addShape(p.ShapeType.rect, { x: 0, y: 0, w: 6.2, h: H, fill: { color: C.ink, transparency: 12 }, line: { type: "none" } });
eb(s, M, 2.3, "MADE for STANDING", C.lime);
t(s, M, 2.75, 5, 1.8, "비교하고, 고치고,\n다시 만듭니다.", { fontSize: 36, bold: true, color: C.white, lineSpacingMultiple: 1.15 });
t(s, M, 4.6, 5, 0.8, "서서 일하는 하루를 위한 신발,\n라라슈(RHARA SHOE)", { fontSize: 15, color: C.sub, lineSpacingMultiple: 1.45 });
t(s, M, 5.75, 5, 0.3, "rharashoe.com", { fontSize: 12, bold: true, color: C.white });

p.writeFile({ fileName: __dirname + "/RHARA_SHOE_브랜드소개서_만드는사람들.pptx" }).then(f => console.log("ok", f));
