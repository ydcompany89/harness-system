// 쿼드그립 아치가득 인솔 — B2B 상품소개서 v2 (2026-12-08, 새 촬영 사진 기반 · 한 장 한 메시지)
const pptxgen = require("pptxgenjs");
const D = __dirname + "/", I = D + "cards/";
const C = { ink: "1A1D1A", forest: "26382B", deep: "1C2A20", lime: "C6F432", paper: "F3F1EB", white: "FFFFFF", gray: "6B726C", line: "DCD8CE", sub: "A9B8AC" };
const F = "맑은 고딕", W = 13.33, H = 7.5, M = 0.75;
const p = new pptxgen(); p.layout = "LAYOUT_WIDE"; p.title = "RHARA SHOE 쿼드그립 아치가득 인솔 상품소개서";
const t = (s, x, y, w, h, txt, o) => s.addText(txt, Object.assign({ x, y, w, h, fontFace: F, color: C.ink, margin: 0, valign: "top" }, o));
const eb = (s, x, y, txt, color) => t(s, x, y, 8, 0.3, txt, { fontSize: 10, bold: true, color: color || C.gray, charSpacing: 4 });
const img = (s, n, x, y, w, h, o) => s.addImage(Object.assign({ path: I + n, x, y, w, h }, o));
const cover = (s, n, x, y, w, h, iw, ih) => img(s, n, x, y, w, h, { sizing: { type: "cover", w, h } });
let n = 0;
const page = (bg, dark) => { const s = p.addSlide(); s.background = { color: bg }; n++;
  t(s, M, H - 0.45, 8, 0.25, `RHARA SHOE · 쿼드그립 아치가득 인솔   ${String(n).padStart(2, "0")}`, { fontSize: 8, color: dark ? C.sub : C.gray, charSpacing: 1 }); return s; };

// 01 표지
let s = page("000000", true);
img(s, "logo.png", M, 0.6, 0.6, 0.5);
img(s, "cover.jpg", 6.6, 0.55, 6.1, 6.43);
eb(s, M, 2.35, "QUAD GRIP FULL ARCH SUPPORT INSOLES", C.lime);
t(s, M, 2.8, 6, 1.9, "신던 신발 그대로,\n바닥만 바꿉니다.", { fontSize: 42, bold: true, color: C.white, lineSpacingMultiple: 1.12 });
t(s, M, 4.75, 5.6, 0.5, "쓰던 깔창 밑에 한 장 까는 반굽 인솔", { fontSize: 16, color: C.sub });
t(s, M, 5.55, 5.6, 0.3, "정형외과 전문의 설계 자문  ·  디자인 등록  ·  MADE IN KOREA", { fontSize: 11, bold: true, color: C.lime });

// 02 문제
s = page(C.deep, true);
cover(s, "desk.jpg", 6.2, 0, 7.13, H);
eb(s, M, 1.3, "WHY", C.lime);
t(s, M, 1.75, 5.2, 1.8, "하루를 버틴 발은\n아침의 발이 아닙니다.", { fontSize: 34, bold: true, color: C.white, lineSpacingMultiple: 1.15 });
t(s, M, 3.75, 5.0, 1.2, "오래 서고 오래 걷는 사람은\n퇴근 무렵 책상 밑에서 신발부터 벗습니다.", { fontSize: 15, color: C.sub, lineSpacingMultiple: 1.45 });
cover(s, "slipper.jpg", M, 5.05, 3.2, 1.5);

// 03 제품 네 가지 포인트
s = page(C.paper);
eb(s, M, 0.7, "PRODUCT");
t(s, M, 1.05, 6, 1.4, "작은 한 장에\n네 가지를 담았습니다.", { fontSize: 32, bold: true, lineSpacingMultiple: 1.12 });
img(s, "float.jpg", M + 0.2, 2.75, 3.45, 4.15);
[["01", "아치 쿠션", "아치 라인을 따라 빈 곳을 채움"], ["02", "논슬립 패턴", "윗면·아랫면 모두 적용"], ["03", "통기 구멍", "뒤꿈치를 뚫은 구조"], ["04", "뒤꿈치 링 컵", "가운데를 비운 링이 뒤꿈치를 감쌈"]].forEach((r, i) => {
  const x = 5.6 + (i % 2) * 3.55, y = 2.0 + Math.floor(i / 2) * 2.45;
  s.addShape(p.ShapeType.roundRect, { x, y, w: 3.35, h: 2.2, rectRadius: 0.18, fill: { color: C.white }, line: { color: C.line, width: 0.75 } });
  t(s, x + 0.35, y + 0.35, 1, 0.4, r[0], { fontSize: 14, bold: true, color: "7BA30F" });
  t(s, x + 0.35, y + 0.85, 2.8, 0.45, r[1], { fontSize: 20, bold: true });
  t(s, x + 0.35, y + 1.4, 2.8, 0.6, r[2], { fontSize: 12, color: C.gray });
});

// 04 소재
s = page(C.white);
eb(s, M, 0.7, "MATERIAL");
t(s, M, 1.05, 5.5, 1.4, "사 오지 않고\n직접 배합했습니다.", { fontSize: 32, bold: true, lineSpacingMultiple: 1.12 });
t(s, M, 2.65, 5, 1.0, "E-실리폴리렌™에 목공소 자투리 우드칩을\n배합한 자체 소재입니다.", { fontSize: 14, color: C.gray, lineSpacingMultiple: 1.45 });
img(s, "process.jpg", M, 3.85, 4.8, 1.6);
t(s, M, 5.8, 5.5, 0.35, "환경부 새활용 산업 육성 지원사업 수행 기업", { fontSize: 12, bold: true, color: C.forest });
cover(s, "material.jpg", 6.55, 0.6, 6.05, 5.65);

// 05 사용법
s = page(C.paper);
eb(s, M, 0.7, "HOW TO USE");
t(s, M, 1.05, 6, 1.4, "쓰던 깔창 밑에\n한 장 더.", { fontSize: 32, bold: true, lineSpacingMultiple: 1.12 });
t(s, M, 2.65, 5.2, 1.0, "깔창을 들고, 뒤꿈치에 맞춰 깔고, 다시 덮으면 끝.\n자를 필요가 없습니다.", { fontSize: 14, color: C.gray, lineSpacingMultiple: 1.45 });
cover(s, "howto.jpg", M, 3.9, 5.3, 2.53);
cover(s, "hold.jpg", 6.55, 0.6, 6.05, 5.85);

// 06 근거
s = page(C.white);
eb(s, M, 0.7, "EVIDENCE");
t(s, M, 1.05, 6, 1.4, "깔기 전과 후,\n발바닥이 닿는 자리.", { fontSize: 32, bold: true, lineSpacingMultiple: 1.12 });
img(s, "ba.jpg", M, 2.75, 5.4, 3.07);
t(s, M, 5.9, 2.7, 0.3, "일반 인솔", { fontSize: 11, color: C.gray, align: "center" });
t(s, M + 2.7, 5.9, 2.7, 0.3, "아치가득 인솔", { fontSize: 11, bold: true, color: C.forest, align: "center" });
img(s, "pressure.jpg", 6.75, 0.95, 5.85, 5.48);
t(s, 6.75, 6.5, 5.85, 0.3, "※ 특정 보행 1회의 족저압 분포 측정 결과이며, 발 모양·걸음걸이·신발에 따라 다를 수 있습니다.", { fontSize: 8.5, color: C.gray });

// 07 설계 자문
s = page(C.paper);
eb(s, M, 0.7, "DESIGN ADVISORY");
t(s, M, 1.05, 6, 1.4, "만들기 전부터\n정형외과 전문의와 함께.", { fontSize: 32, bold: true, lineSpacingMultiple: 1.12 });
t(s, M, 2.75, 5.3, 1.6, "“아치 라인을 채우는 형태와 뒤꿈치 컵 깊이,\n기존 깔창 밑에 겹쳐 쓰는 방식을\n직접 착용해 보고 의견을 드렸습니다.”", { fontSize: 15, color: C.forest, lineSpacingMultiple: 1.5 });
t(s, M, 4.55, 5, 0.4, "이문홍 원장  ·  정형외과 전문의 · 설계 자문", { fontSize: 13, bold: true });
t(s, M, 6.55, 5.6, 0.3, "※ 이문홍 원장은 제품 설계 자문에 참여하고 자문료를 받았습니다.", { fontSize: 8.5, color: C.gray });
cover(s, "consult.jpg", 6.55, 0.6, 3.6, 4.9);
cover(s, "trio.jpg", 10.3, 0.6, 2.3, 2.9);
cover(s, "doc.jpg", 10.3, 3.65, 2.3, 2.8);

// 08 현장 반응
s = page(C.white);
eb(s, M, 0.7, "PROOF");
t(s, M, 1.05, 5.5, 1.4, "먼저 신어 본\n사람들의 반응.", { fontSize: 32, bold: true, lineSpacingMultiple: 1.12 });
[["63켤레", "킨텍스 메가쇼 4일 현장 판매"], ["160%", "와디즈 펀딩 달성 (12월 8일 기준)"]].forEach((q, i) => {
  const y = 2.8 + i * 1.35; t(s, M, y, 4, 0.7, q[0], { fontSize: 34, bold: true, color: C.forest }); t(s, M, y + 0.72, 5, 0.35, q[1], { fontSize: 12, color: C.gray }); });
t(s, M, 5.6, 5.3, 0.8, "“발 아치 부분을 받쳐 주는 구조가 마음에 듭니다.”  사전 체험단", { fontSize: 12.5, color: C.ink });
t(s, M, 6.55, 5.6, 0.3, "※ 사전 체험단 후기는 제품을 무상으로 받고 작성했습니다.", { fontSize: 8.5, color: C.gray });
img(s, "reviews.jpg", 6.75, 0.6, 5.85, 6.1);

// 09 사양·공급
s = page(C.deep, true);
img(s, "pack.jpg", 7.05, 0.6, 5.55, 4.16);
eb(s, M, 0.7, "SPEC · SUPPLY", C.lime);
t(s, M, 1.05, 6, 0.8, "제품 사양", { fontSize: 32, bold: true, color: C.white });
[["권장 소비자가", "23,900원 (부가세 포함 · 1켤레)"], ["사이즈", "M 15cm (신발 220~255mm) · L 17cm (260~290mm)"], ["컬러", "그레이 · 모카무스"], ["재질", "합성수지(E-실리폴리렌), 목분(우드칩)"], ["지식재산", "디자인 등록 30-1349157 · 특허 출원 10-2026087"], ["제조", "대한민국 · ㈜알앤디메이커스"], ["공급 조건", "공급가 · 최소 주문 · 납기는 채널별 협의"]].forEach((r, i) => {
  const y = 2.05 + i * 0.6; t(s, M, y, 1.7, 0.4, r[0], { fontSize: 12, bold: true, color: C.lime }); t(s, M + 1.75, y, 5.0, 0.5, r[1], { fontSize: 11.5, color: C.white });
  s.addShape(p.ShapeType.line, { x: M, y: y + 0.47, w: 6.0, h: 0, line: { color: "3A4E40", width: 0.5 } }); });
s.addShape(p.ShapeType.roundRect, { x: 7.05, y: 5.15, w: 5.55, h: 1.3, rectRadius: 0.18, fill: { color: C.forest }, line: { color: C.forest, width: 0 } });
t(s, 7.4, 5.38, 5, 0.4, "알앤디메이커스 주식회사 · 신동규 대표이사", { fontSize: 13, bold: true, color: C.white });
t(s, 7.4, 5.85, 5, 0.35, "rndceo@rndmakers.kr  ·  rndmakers.kr", { fontSize: 12, color: C.lime });

p.writeFile({ fileName: D + "RHARA_SHOE_아치가득인솔_상품소개서_v2.pptx" }).then(f => console.log("saved", f));
