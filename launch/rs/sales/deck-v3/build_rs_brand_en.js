// 알앤디메이커스 회사·상품 소개서 v3 — 자사몰 디자인(RS 차콜그린+라임 / re.feeel 라임+잉크, 둥근 카드·알약 버튼) 일관 적용
const pptxgen = require("pptxgenjs");
const D = __dirname + "/", CARD = D + "cards/", R = "/home/user/harness-system/launch/rs/";
const LOGO = { rf: R + "design/fair-print/assets/refeeel-logo.png", rs: R + "design/fair-print/assets/rs-logo-lime.png" };
const C = { ink: "0B0F0C", forest: "0D1B14", card: "14281D", line: "2C4A37", lime: "C6F432", white: "FFFFFF", paper: "F6F7F4", sub: "9FB3A6", gray: "5F6B64", mute: "3A4A40" };
const F = "Arial", W = 13.33, H = 7.5, M = 0.7;
const p = new pptxgen(); p.layout = "LAYOUT_WIDE"; p.title = "RHARA SHOE Brand Introduction";
const t = (s, x, y, w, h, txt, o) => s.addText(txt, Object.assign({ x, y, w, h, fontFace: F, color: C.white, margin: 0, valign: "top" }, o));
const eyebrow = (s, x, y, txt, color) => t(s, x, y, 6, 0.3, txt, { fontSize: 10, bold: true, color, charSpacing: 3 });
const pill = (s, x, y, w, txt, fill, color) => { s.addShape(p.ShapeType.roundRect, { x, y, w, h: 0.36, rectRadius: 0.18, fill: { color: fill }, line: { color: fill, width: 0 } }); t(s, x, y + 0.06, w, 0.26, txt, { fontSize: 10.5, bold: true, color, align: "center" }); };
const btn = (s, x, y, w, txt, dark) => { s.addShape(p.ShapeType.roundRect, { x, y, w, h: 0.5, rectRadius: 0.25, fill: { color: dark ? C.ink : C.lime }, line: { color: dark ? C.ink : C.lime, width: 0 } });
  t(s, x + 0.25, y + 0.13, w - 0.8, 0.3, txt, { fontSize: 12, bold: true, color: dark ? C.lime : C.ink });
  s.addShape(p.ShapeType.ellipse, { x: x + w - 0.45, y: y + 0.07, w: 0.36, h: 0.36, fill: { color: dark ? C.lime : C.ink }, line: { width: 0, color: dark ? C.lime : C.ink } });
  t(s, x + w - 0.45, y + 0.1, 0.36, 0.3, "→", { fontSize: 12, bold: true, color: dark ? C.ink : C.lime, align: "center" }); };
const bullets = (s, x, y, w, items, color, dot) => items.forEach((b, i) => { s.addShape(p.ShapeType.ellipse, { x, y: y + i * 0.34 + 0.1, w: 0.09, h: 0.09, fill: { color: dot }, line: { width: 0, color: dot } }); t(s, x + 0.22, y + i * 0.34, w - 0.22, 0.3, b, { fontSize: 11.5, color }); });
const foot = (s, n, dark) => t(s, M, 7.08, 8, 0.25, `RHARA SHOE · Brand Introduction 2026   ${String(n).padStart(2, "0")}`, { fontSize: 8.5, color: dark ? C.sub : C.gray, charSpacing: 1 });
const bg = (s, color) => (s.background = { color });
const rfMark = (s, x, y, size) => t(s, x, y, 3, size / 50, "refeeel.", { fontSize: size, bold: true, color: C.ink, fontFace: "Arial Rounded MT Bold", charSpacing: -1 });

// 01 표지
s = p.addSlide(); bg(s, C.forest);
s.addImage({ path: LOGO.rs, x: M, y: 0.45, w: 0.72, h: 0.6 });
eyebrow(s, W - 3.0, 0.6, "SHOES & INSOLE", C.sub);
s.addImage({ path: CARD + "rs_onfoot.png", x: 7.4, y: 0.85, w: 4.9, h: 5.65 });
eyebrow(s, M, 2.55, "RHARA SHOE · FOR PEOPLE WHO STAND ALL DAY", C.lime);
t(s, M, 2.9, 7, 1.0, "Made for", { fontSize: 60, bold: true }); t(s, M, 3.85, 7, 1.0, "Standing.", { fontSize: 60, bold: true, color: C.lime });
t(s, M, 5.15, 6, 1.0, "We cheer on your standing day.\nShoes and insoles for people who stand all day at work.", { fontSize: 14, color: C.sub, lineSpacingMultiple: 1.3 });


// 02 브랜드 스토리 + 정형외과 전문의 설계 자문 (실제 사연: 노량진 국밥집 친구 · 의정부 아파트 단지 김밥집 후배)
s = p.addSlide(); bg(s, C.paper);
eyebrow(s, M, 0.6, "BRAND STORY", C.gray);
t(s, M, 0.95, 6.6, 1.2, "\"My back hurts, but my feet hurt even more.\"", { fontSize: 24, bold: true, color: C.ink });
t(s, M, 1.7, 6.6, 3.0, "A friend who runs Yukjeon Gukbap in Noryangjin, Seoul,\nand a junior who runs Tomato Gimbap in Uijeongbu.\nBoth stand all day at work, and both told us the same thing.\n\nSo we rebuilt the shoe from the ground up.\nWe placed grip pads at the 4 points where the foot touches the ground,\nfollowing the order of each step, and designed the insole and outsole.\nEvery detail was refined with design advice from an orthopedic surgeon.", { fontSize: 13, color: C.mute, lineSpacingMultiple: 1.35 });
s.addImage({ path: D + "src/yukjeon_owner.jpg", x: M, y: 4.7, w: 3.2, h: 1.8 });
s.addImage({ path: D + "src/seongchae_feet.jpg", x: M + 3.35, y: 4.7, w: 3.2, h: 1.8 });
t(s, M, 6.52, 3.2, 0.22, "Yukjeon Gukbap, Noryangjin", { fontSize: 9, color: C.gray });
t(s, M + 3.35, 6.52, 3.2, 0.22, "Seongchae BBQ, Sintanjin (Daejeon)", { fontSize: 9, color: C.gray });
s.addShape(p.ShapeType.roundRect, { x: 7.6, y: 0.95, w: 5.03, h: 5.6, rectRadius: 0.3, fill: { color: C.forest }, line: { width: 0, color: C.forest } });
s.addImage({ path: CARD + "doctor.png", x: 8.0, y: 1.35, w: 1.5, h: 1.5 });
t(s, 9.75, 1.6, 2.8, 0.45, "Dr. Moonhong Lee", { fontSize: 22, bold: true });
t(s, 9.75, 2.12, 2.8, 0.4, "Orthopedic surgeon · Design advisor", { fontSize: 11, bold: true, color: C.lime });
[["01", "Gait path review", "How the foot meets the ground, step by step"], ["02", "Pad placement", "4 pads placed along that order"], ["03", "Insole shape review", "A half insole that fills the gap under the arch"]].forEach((q, i) => { const y = 3.25 + i * 0.95;
  t(s, 8.0, y, 0.6, 0.4, q[0], { fontSize: 16, bold: true, color: C.lime }); t(s, 8.6, y - 0.02, 3.8, 0.4, q[1], { fontSize: 14, bold: true }); t(s, 8.6, y + 0.38, 3.8, 0.35, q[2], { fontSize: 11, color: C.sub }); });
t(s, 7.6, 6.62, 5.1, 0.25, "* Dr. Moonhong Lee took part in product design as a paid advisor.", { fontSize: 9, color: C.gray });
foot(s, 2);

// 04 RS 상품 카드 (자사몰 상품 카드 그대로)
s = p.addSlide(); bg(s, C.forest);
eyebrow(s, M, 0.55, "RHARA SHOE · PRODUCTS", C.lime);
t(s, M, 0.85, 12, 0.7, "Two products, rebuilt from the ground up", { fontSize: 28, bold: true });
const rsP = [["p_insole", "On Wadiz (KR)", "Quad Grip Arch-full Insole", "KRW 21,500", ["Fills the empty space along the arch line", "Open ring cup holds the heel", "Slides under your existing insole, no cutting"], "M 15cm (shoe 220~255mm) · L 17cm (260~290mm) · Gray · Mocha Mousse · Made in Korea"],
 ["p_walk", "Official store", "Quad Grip All-day Walking Shoe", "KRW 45,000", ["4 grip pads along the walking path", "One-piece footbed, no loose insole to slip out", "Padded collar · Slip-on clog"], "230~280mm (10mm steps) · Charcoal · Gray · Mint White · 257g per shoe (270mm) · Made in Korea"]];
rsP.forEach((q, i) => { const x = M + i * 6.05, y = 1.75, w = 5.85;
  s.addShape(p.ShapeType.roundRect, { x, y, w, h: 5.15, rectRadius: 0.3, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  s.addImage({ path: CARD + q[0] + ".png", x, y, w, h: 2.25 });
  pill(s, x + 0.35, y + 2.45, 1.75, q[1], C.lime, C.ink);
  t(s, x + 0.35, y + 2.95, w - 0.7, 0.4, q[2], { fontSize: 17, bold: true }); t(s, x + 0.35, y + 3.38, 3, 0.4, q[3], { fontSize: 16, bold: true });
  bullets(s, x + 0.35, y + 3.85, w - 0.7, q[4], C.white, C.lime);
  t(s, x + 0.35, y + 4.85, w - 0.7, 0.25, q[5], { fontSize: 8.5, color: C.sub }); });
t(s, M, 7.0, 6, 0.25, "Prices are suggested retail (KRW, VAT incl.) · Supply terms negotiable", { fontSize: 9, color: C.sub, align: "left" });

// 06 쿼드그립 구조
s = p.addSlide(); bg(s, C.forest);
s.addImage({ path: CARD + "rs_sole.png", x: 0.35, y: 0.75, w: 6.0, h: 6.0 });
eyebrow(s, 7.0, 0.95, "QUAD GRIP", C.lime);
t(s, 7.0, 1.3, 5.8, 1.5, "Built only for the 4 points\nthat touch the ground.", { fontSize: 26, bold: true });
const q4 = [["01", "Heel center", "First contact"], ["02", "Outer rearfoot", "Next contact"], ["03", "Outer forefoot", "Where the foot rolls"], ["04", "Big-toe ball", "Final push-off"]];
q4.forEach((q, i) => { const x = 7.0 + (i % 2) * 2.95, y = 3.05 + Math.floor(i / 2) * 1.2;
  s.addShape(p.ShapeType.roundRect, { x, y, w: 2.8, h: 1.05, rectRadius: 0.2, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  t(s, x + 0.25, y + 0.2, 0.6, 0.4, q[0], { fontSize: 16, bold: true, color: C.lime }); t(s, x + 0.85, y + 0.18, 1.9, 0.35, q[1], { fontSize: 14, bold: true }); t(s, x + 0.85, y + 0.58, 1.9, 0.3, q[2], { fontSize: 10.5, color: C.sub }); });
t(s, 7.0, 5.65, 5.8, 0.8, "Pads = recycled tire rubber + factory-offcut silk wallpaper PVC\nPatent pending · Registered design (Korea)", { fontSize: 12.5, color: C.sub, lineSpacingMultiple: 1.3 });
foot(s, 4, true);

// 06 시험·검증
s = p.addSlide(); bg(s, C.paper);
eyebrow(s, M, 0.6, "TESTED", C.gray);
t(s, M, 0.95, 12, 0.8, "Three lab tests, completed", { fontSize: 30, bold: true, color: C.ink });
[["Slip resistance", "KS M ISO 13287", "Measured on detergent and glycerin floors"], ["Hazardous substances", "3 phthalates · Lead · Cadmium · PAHs", "None detected"], ["Material", "Rebound resilience · Compression set", "KS M 6518 · KS M ISO 8307"]].forEach((q, i) => { const x = M + i * 4.05;
  s.addShape(p.ShapeType.roundRect, { x, y: 2.2, w: 3.85, h: 3.2, rectRadius: 0.3, fill: { color: C.white }, line: { color: "DADFD9", width: 0.75 } });
  t(s, x + 0.4, y = 2.6, 3.1, 0.5, q[0], { fontSize: 20, bold: true, color: C.forest }); t(s, x + 0.4, 3.35, 3.1, 0.9, q[1], { fontSize: 13, color: C.ink, lineSpacingMultiple: 1.3 }); t(s, x + 0.4, 4.45, 3.1, 0.6, q[2], { fontSize: 12, bold: true, color: C.gray }); });
t(s, M, 5.85, 12, 0.6, "Tested by Korea Institute of Materials Convergence Technology · 3 test reports (sample results) · Reports available on request", { fontSize: 11, color: C.gray });
foot(s, 5);

// 03 숫자
s = p.addSlide(); bg(s, C.forest);
eyebrow(s, M, 0.6, "RHARA SHOE IN NUMBERS", C.lime);
t(s, M, 0.95, 12, 0.8, "RHARA SHOE in numbers", { fontSize: 32, bold: true });
[["2", "Trade-show try-on zones", "MEGA SHOW · Seoul Design Festival, Nov 2026"], ["257g", "Walking shoe weight", "Per shoe, size 270mm"], ["4", "Grip pads", "Only where the foot touches the ground"], ["4", "IP filings", "1 design reg. · 2 patent apps · 1 trademark app"], ["3", "Lab tests completed", "Slip resistance · Hazardous substances · Material"], ["368", "Wadiz sign-ups", "Arch-full Insole crowdfunding alerts"]].forEach((n, i) => { const x = M + (i % 3) * 4.05, y = 2.0 + Math.floor(i / 3) * 2.45;
  s.addShape(p.ShapeType.roundRect, { x, y, w: 3.85, h: 2.25, rectRadius: 0.25, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  t(s, x + 0.35, y + 0.3, 3.3, 0.8, n[0], { fontSize: 36, bold: true, color: C.lime }); t(s, x + 0.35, y + 1.2, 3.3, 0.4, n[1], { fontSize: 14, bold: true }); t(s, x + 0.35, y + 1.6, 3.3, 0.35, n[2], { fontSize: 11, color: C.sub }); });
foot(s, 6, true);

// 07 쿠팡 온라인 판매 — 반품 정책 수용 (사이즈 상품)
s = p.addSlide(); bg(s, C.forest);
eyebrow(s, M, 0.6, "SELLING ON COUPANG", C.lime);
t(s, M, 0.95, 7.0, 1.3, "Sized products sell online\nwhen returns are easy.", { fontSize: 30, bold: true });
t(s, M, 2.25, 6.8, 0.6, "\"What if it doesn't fit?\" stops many people from buying shoes online.\nWe want Coupang's return policy to answer that worry for them.", { fontSize: 11.5, color: C.sub });
const cp = [["01", "We accept Coupang's return policy", "Returns and size exchanges follow Coupang's policy. No extra conditions from us."],
 ["02", "A clear size guide on every page", "Sizes in mm, fit notes, and which insole size matches which shoe size."],
 ["03", "Returns become better data", "We track return reasons by size and update the size guide and stock mix."]];
cp.forEach((q, i) => { const y = 3.1 + i * 1.05;
  s.addShape(p.ShapeType.roundRect, { x: M, y, w: 6.6, h: 0.9, rectRadius: 0.2, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  t(s, M + 0.3, y + 0.25, 0.6, 0.4, q[0], { fontSize: 16, bold: true, color: C.lime }); t(s, M + 0.95, y + 0.14, 5.5, 0.35, q[1], { fontSize: 14, bold: true }); t(s, M + 0.95, y + 0.5, 5.5, 0.3, q[2], { fontSize: 10.5, color: C.sub }); });
// 오른쪽: 사이즈 가이드
const gx = 7.75, gw = 4.9;
s.addShape(p.ShapeType.roundRect, { x: gx, y: 0.6, w: gw, h: 3.75, rectRadius: 0.2, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
eyebrow(s, gx + 0.3, 0.85, "SIZE GUIDE", C.lime);
t(s, gx + 0.3, 1.2, 4.3, 0.35, "Quad Grip All-day Walking Shoe", { fontSize: 13, bold: true });
const sz = ["230", "240", "250", "260", "270", "280"]; const cw = (gw - 0.6 - 0.25) / 6;
sz.forEach((v, i) => { const x = gx + 0.3 + i * (cw + 0.05);
  s.addShape(p.ShapeType.roundRect, { x, y: 1.62, w: cw, h: 0.45, rectRadius: 0.08, fill: { color: C.forest }, line: { color: C.line, width: 0.75 } });
  t(s, x, 1.62, cw, 0.45, v, { fontSize: 12, bold: true, color: C.white, align: "center", valign: "middle" }); });
t(s, gx + 0.3, 2.1, 4.3, 0.3, "mm · 10mm steps · 3 colors", { fontSize: 9.5, color: C.sub });
t(s, gx + 0.3, 2.5, 4.3, 0.35, "Quad Grip Arch-full Insole", { fontSize: 13, bold: true });
[["M", "15cm", "for shoes 220~255mm"], ["L", "17cm", "for shoes 260~290mm"]].forEach((r, i) => { const y = 2.92 + i * 0.6;
  s.addShape(p.ShapeType.roundRect, { x: gx + 0.3, y, w: 0.55, h: 0.45, rectRadius: 0.08, fill: { color: C.lime }, line: { color: C.lime, width: 0.75 } });
  t(s, gx + 0.3, y, 0.55, 0.45, r[0], { fontSize: 14, bold: true, color: C.ink, align: "center", valign: "middle" });
  t(s, gx + 1.0, y, 0.9, 0.45, r[1], { fontSize: 12, bold: true, valign: "middle" });
  t(s, gx + 1.85, y, 2.8, 0.45, r[2], { fontSize: 11, color: C.sub, valign: "middle" }); });
const terms = [["Products", "Walking shoe 3 colors · Insole 2 colors · Sets"], ["Supply", "Made in Korea · Ships from Korea"], ["Returns", "Coupang's return & exchange policy accepted"], ["Terms", "Open to discuss with Coupang"]];
terms.forEach((r, i) => { const y = 4.6 + i * 0.45; t(s, gx, y, 1.3, 0.4, r[0], { fontSize: 12, bold: true, color: C.lime }); t(s, gx + 1.35, y, 3.6, 0.45, r[1], { fontSize: 11 }); });
t(s, M, 6.72, 12, 0.3, "RHARA SHOE Co., Ltd. · Dongkyu Shin, Director · sales@rharashoe.com · www.rharashoe.com", { fontSize: 12, bold: true, color: C.lime });
foot(s, 7, true);

p.writeFile({ fileName: D + "RHARA_SHOE_Brand_Introduction_EN_2026-12.pptx" }).then(f => console.log("saved", f));
