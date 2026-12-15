// 브랜드 소개서 추가분 — 앞선 7장에 빠졌던 사진 2장(품질 보드·안창) 활용 · 2026-12-15
const pptxgen = require("pptxgenjs");
const I = __dirname + "/img/";
const C = { ink: "0D1B14", paper: "F3F1EC", paper2: "EAE7E0", white: "FFFFFF", gray: "6B746E", line: "D9D5CC", sub: "C9CFC8" };
const F = "맑은 고딕", W = 13.33, H = 7.5, M = 0.75;
const p = new pptxgen(); p.layout = "LAYOUT_WIDE"; p.title = "RHARA SHOE 브랜드 소개서 추가분";
const t = (s, x, y, w, h, txt, o) => s.addText(txt, Object.assign({ x, y, w, h, fontFace: F, color: C.ink, margin: 0, valign: "top" }, o));
const cover = (s, n, x, y, w, h) => s.addImage({ path: I + n, x, y, w, h, sizing: { type: "cover", w, h } });

// A. 품질 보드 (사람 카드 '품질' 다음에 넣는 장)
let s = p.addSlide(); s.background = { color: C.ink };
cover(s, "qc-board.jpg", 5.4, 0, W - 5.4, H);
t(s, M, 1.5, 4.3, 0.4, "QUALITY", { fontSize: 10, bold: true, color: C.sub, charSpacing: 4 });
t(s, M, 2.0, 4.4, 1.6, "“그날의 숫자는\n그날 보드에 적습니다”", { fontSize: 28, bold: true, color: C.white, lineSpacingMultiple: 1.25 });
t(s, M, 3.75, 4.3, 1.0, "목표, 생산, 검사, 합격, 불량까지.\n불량은 종류별로 나눠 적고\n다음 생산에서 줄입니다.", { fontSize: 13, color: C.sub, lineSpacingMultiple: 1.6 });
[["872족", "검사"], ["846족", "합격"], ["97%", "합격률"]].forEach((r, i) => {
  t(s, M + i * 1.5, 5.35, 1.45, 0.55, r[0], { fontSize: 22, bold: true, color: C.white });
  t(s, M + i * 1.5, 5.9, 1.45, 0.3, r[1], { fontSize: 10, color: C.sub }); });
t(s, M, 6.45, 4.3, 0.3, "워킹화 품질관리 보드 · 어느 하루의 기록", { fontSize: 9, color: C.sub });

// B. 안창 (그립 장면 다음에 넣는 장)
s = p.addSlide(); s.background = { color: C.paper };
cover(s, "insole-fit.jpg", 0, 0, 7.6, H);
t(s, 8.3, 2.2, 4.4, 0.4, "FINISHING", { fontSize: 10, bold: true, color: C.gray, charSpacing: 4 });
t(s, 8.3, 2.7, 4.4, 1.6, "안창까지 넣어야\n한 켤레가 됩니다", { fontSize: 28, bold: true, lineSpacingMultiple: 1.25 });
t(s, 8.3, 4.5, 4.4, 1.2, "RS 안창을 넣고,\n뒤꿈치 끝까지 맞는지\n손으로 한 번 더 확인합니다.", { fontSize: 13, color: C.gray, lineSpacingMultiple: 1.6 });

p.writeFile({ fileName: __dirname + "/RHARA_SHOE_브랜드소개서_추가분.pptx" }).then(f => console.log("ok", f));
