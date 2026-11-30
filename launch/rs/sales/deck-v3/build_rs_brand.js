// 알앤디메이커스 회사·상품 소개서 v3 — 자사몰 디자인(RS 차콜그린+라임 / re.feeel 라임+잉크, 둥근 카드·알약 버튼) 일관 적용
const pptxgen = require("pptxgenjs");
const D = __dirname + "/", CARD = D + "cards/", R = "/home/user/harness-system/launch/rs/";
const LOGO = { rf: R + "design/fair-print/assets/refeeel-logo.png", rs: R + "design/fair-print/assets/rs-logo-lime.png" };
const C = { ink: "0B0F0C", forest: "0D1B14", card: "14281D", line: "2C4A37", lime: "C6F432", white: "FFFFFF", paper: "F6F7F4", sub: "9FB3A6", gray: "5F6B64", mute: "3A4A40" };
const F = "맑은 고딕", W = 13.33, H = 7.5, M = 0.7;
const p = new pptxgen(); p.layout = "LAYOUT_WIDE"; p.title = "RHARA SHOE 라라슈 브랜드 소개서";
const t = (s, x, y, w, h, txt, o) => s.addText(txt, Object.assign({ x, y, w, h, fontFace: F, color: C.white, margin: 0, valign: "top" }, o));
const eyebrow = (s, x, y, txt, color) => t(s, x, y, 6, 0.3, txt, { fontSize: 10, bold: true, color, charSpacing: 3 });
const pill = (s, x, y, w, txt, fill, color) => { s.addShape(p.ShapeType.roundRect, { x, y, w, h: 0.36, rectRadius: 0.18, fill: { color: fill }, line: { color: fill, width: 0 } }); t(s, x, y + 0.06, w, 0.26, txt, { fontSize: 10.5, bold: true, color, align: "center" }); };
const btn = (s, x, y, w, txt, dark) => { s.addShape(p.ShapeType.roundRect, { x, y, w, h: 0.5, rectRadius: 0.25, fill: { color: dark ? C.ink : C.lime }, line: { color: dark ? C.ink : C.lime, width: 0 } });
  t(s, x + 0.25, y + 0.13, w - 0.8, 0.3, txt, { fontSize: 12, bold: true, color: dark ? C.lime : C.ink });
  s.addShape(p.ShapeType.ellipse, { x: x + w - 0.45, y: y + 0.07, w: 0.36, h: 0.36, fill: { color: dark ? C.lime : C.ink }, line: { width: 0, color: dark ? C.lime : C.ink } });
  t(s, x + w - 0.45, y + 0.1, 0.36, 0.3, "→", { fontSize: 12, bold: true, color: dark ? C.ink : C.lime, align: "center" }); };
const bullets = (s, x, y, w, items, color, dot) => items.forEach((b, i) => { s.addShape(p.ShapeType.ellipse, { x, y: y + i * 0.34 + 0.1, w: 0.09, h: 0.09, fill: { color: dot }, line: { width: 0, color: dot } }); t(s, x + 0.22, y + i * 0.34, w - 0.22, 0.3, b, { fontSize: 11.5, color }); });
const foot = (s, n, dark) => t(s, M, 7.08, 8, 0.25, `RHARA SHOE · 브랜드 소개서 2026   ${String(n).padStart(2, "0")}`, { fontSize: 8.5, color: dark ? C.sub : C.gray, charSpacing: 1 });
const bg = (s, color) => (s.background = { color });
const rfMark = (s, x, y, size) => t(s, x, y, 3, size / 50, "refeeel.", { fontSize: size, bold: true, color: C.ink, fontFace: "Arial Rounded MT Bold", charSpacing: -1 });

// 01 표지
s = p.addSlide(); bg(s, C.forest);
s.addImage({ path: LOGO.rs, x: M, y: 0.45, w: 0.72, h: 0.6 });
eyebrow(s, W - 3.0, 0.6, "SHOES & INSOLE", C.sub);
s.addImage({ path: CARD + "rs_onfoot.png", x: 7.4, y: 0.85, w: 4.9, h: 5.65 });
eyebrow(s, M, 2.55, "라라슈 · 서서 일하는 하루", C.lime);
t(s, M, 2.9, 7, 1.0, "Made for", { fontSize: 60, bold: true }); t(s, M, 3.85, 7, 1.0, "Standing.", { fontSize: 60, bold: true, color: C.lime });
t(s, M, 5.15, 6, 1.0, "당신의 서 있는 하루를 응원합니다.\n매장·병원·카페에서 오래 서는 분들을 위한 신발과 인솔", { fontSize: 14, color: C.sub, lineSpacingMultiple: 1.3 });


// 02 브랜드 스토리 + 정형외과 전문의 설계 자문 (실제 사연: 노량진 국밥집 친구 · 의정부 아파트 단지 김밥집 후배)
s = p.addSlide(); bg(s, C.paper);
eyebrow(s, M, 0.6, "BRAND STORY", C.gray);
t(s, M, 0.95, 6.6, 1.2, "\"깔창이 자꾸 딸려 나와요.\"", { fontSize: 30, bold: true, color: C.ink });
t(s, M, 1.7, 6.6, 3.0, "육전국밥 노량진점을 하는 친구,\n의정부 아파트 단지에서 토마토김밥을 하는 후배.\n하루 종일 서서 일하는 두 사람이 똑같이 한 말이었습니다.\n\n그래서 바닥에 닿는 곳부터 다시 만들었습니다.\n걸을 때 발이 닿는 순서를 따라 그립 패드 4곳을 놓고,\n그 위치 하나하나를 정형외과 전문의의 설계 자문을 받아 다듬었습니다.\n지금은 대전 성채숯불구이 신탄진본점 주방에서도 신고 일합니다.", { fontSize: 13, color: C.mute, lineSpacingMultiple: 1.35 });
s.addImage({ path: D + "src/yukjeon_owner.jpg", x: M, y: 4.7, w: 3.2, h: 1.8 });
s.addImage({ path: D + "src/seongchae_feet.jpg", x: M + 3.35, y: 4.7, w: 3.2, h: 1.8 });
t(s, M, 6.52, 3.2, 0.22, "육전국밥 노량진점", { fontSize: 9, color: C.gray });
t(s, M + 3.35, 6.52, 3.2, 0.22, "성채숯불구이 신탄진본점", { fontSize: 9, color: C.gray });
s.addShape(p.ShapeType.roundRect, { x: 7.6, y: 0.95, w: 5.03, h: 5.6, rectRadius: 0.3, fill: { color: C.forest }, line: { width: 0, color: C.forest } });
s.addImage({ path: CARD + "doctor.png", x: 8.0, y: 1.35, w: 1.5, h: 1.5 });
t(s, 9.75, 1.6, 2.8, 0.45, "이문홍 원장", { fontSize: 22, bold: true });
t(s, 9.75, 2.12, 2.8, 0.4, "정형외과 전문의 · 설계 자문", { fontSize: 12.5, bold: true, color: C.lime });
[["01", "보행 경로 검토", "발이 바닥에 닿는 순서 살피기"], ["02", "패드 위치 조정", "닿는 순서를 따라 4곳 배치"], ["03", "인솔 형태 검토", "아치 아래 빈 곳을 채우는 반굽"]].forEach((q, i) => { const y = 3.25 + i * 0.95;
  t(s, 8.0, y, 0.6, 0.4, q[0], { fontSize: 16, bold: true, color: C.lime }); t(s, 8.6, y - 0.02, 3.8, 0.4, q[1], { fontSize: 14, bold: true }); t(s, 8.6, y + 0.38, 3.8, 0.35, q[2], { fontSize: 11, color: C.sub }); });
t(s, 7.6, 6.62, 5.1, 0.25, "※ 이문홍 원장은 제품 설계 자문에 참여하고 자문료를 받았습니다.", { fontSize: 9, color: C.gray });
foot(s, 2);

// 03 숫자
s = p.addSlide(); bg(s, C.forest);
eyebrow(s, M, 0.6, "RHARA SHOE IN NUMBERS", C.lime);
t(s, M, 0.95, 12, 0.8, "숫자로 보는 라라슈", { fontSize: 32, bold: true });
[["2회", "박람회 체험존 운영", "메가쇼 · 서울디자인페스티벌 2026.11"], ["257g", "워킹화 한쪽 무게", "270mm 기준"], ["4점", "바닥에 닿는 곳만 그립 패드", "쿼드그립"], ["4건", "지식재산권", "디자인 등록 1 · 특허 출원 2 · 상표 출원 1"], ["3건", "제품 시험 완료", "미끄럼 저항 · 유해물질 · 소재 물성"], ["368명", "와디즈 펀딩 알림 신청", "아치가득 인솔 · 12.05 오픈"]].forEach((n, i) => { const x = M + (i % 3) * 4.05, y = 2.0 + Math.floor(i / 3) * 2.45;
  s.addShape(p.ShapeType.roundRect, { x, y, w: 3.85, h: 2.25, rectRadius: 0.25, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  t(s, x + 0.35, y + 0.3, 3.3, 0.8, n[0], { fontSize: 36, bold: true, color: C.lime }); t(s, x + 0.35, y + 1.2, 3.3, 0.4, n[1], { fontSize: 14, bold: true }); t(s, x + 0.35, y + 1.6, 3.3, 0.35, n[2], { fontSize: 11, color: C.sub }); });
foot(s, 3, true);

// 04 RS 상품 카드 (자사몰 상품 카드 그대로)
s = p.addSlide(); bg(s, C.forest);
eyebrow(s, M, 0.55, "RHARA SHOE · PRODUCTS", C.lime);
t(s, M, 0.85, 12, 0.7, "바닥부터 다시 만든 두 가지", { fontSize: 28, bold: true });
const rsP = [["p_insole", "12.05 와디즈 펀딩", "쿼드그립 아치가득 인솔", "21,500원", ["아치 라인을 따라 빈 곳을 채운 형태", "가운데를 비운 링 컵이 뒤꿈치를 감쌈", "쓰던 깔창 밑에 한 장 — 자르지 않는 반굽"], "M 15cm(신발 220~255) · L 17cm(260~290) · 그레이 · 모카무스 · 대한민국 제조"],
 ["p_walk", "자사몰 판매", "쿼드그립 종일편한 워킹화", "42,500원", ["바닥에 닿는 길을 따라 그립 패드 4곳 배치", "깔창 없는 일체형 안창 — 따로 빠지는 깔창 없음", "도톰한 발목 입구 테두리 · 슬립온 클로그"], "230~280mm(10mm 단위) · 차콜 · 그레이 · 민트화이트 · 한쪽 257g(270mm) · 대한민국 제조"]];
rsP.forEach((q, i) => { const x = M + i * 6.05, y = 1.75, w = 5.85;
  s.addShape(p.ShapeType.roundRect, { x, y, w, h: 5.15, rectRadius: 0.3, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  s.addImage({ path: CARD + q[0] + ".png", x, y, w, h: 2.25 });
  pill(s, x + 0.35, y + 2.45, 1.75, q[1], C.lime, C.ink);
  t(s, x + 0.35, y + 2.95, w - 0.7, 0.4, q[2], { fontSize: 17, bold: true }); t(s, x + 0.35, y + 3.38, 3, 0.4, q[3], { fontSize: 16, bold: true });
  bullets(s, x + 0.35, y + 3.85, w - 0.7, q[4], C.white, C.lime);
  t(s, x + 0.35, y + 4.85, w - 0.7, 0.25, q[5], { fontSize: 8.5, color: C.sub }); });
t(s, M, 7.0, 6, 0.25, "가격은 권장 소비자가 · 행사 판매가와 수수료는 협의", { fontSize: 9, color: C.sub, align: "left" });

// 06 쿼드그립 구조
s = p.addSlide(); bg(s, C.forest);
s.addImage({ path: CARD + "rs_sole.png", x: 0.35, y: 0.75, w: 6.0, h: 6.0 });
eyebrow(s, 7.0, 0.95, "QUAD GRIP · 쿼드그립", C.lime);
t(s, 7.0, 1.3, 5.8, 1.5, "바닥에 닿는 4곳만,\n따로 만들었습니다.", { fontSize: 32, bold: true });
const q4 = [["01", "뒤꿈치 중앙", "처음 닿는 곳"], ["02", "후족부 바깥", "이어서 닿는 곳"], ["03", "앞꿈치 바깥", "앞으로 구르는 곳"], ["04", "엄지 볼", "마지막에 밀어내는 곳"]];
q4.forEach((q, i) => { const x = 7.0 + (i % 2) * 2.95, y = 3.05 + Math.floor(i / 2) * 1.2;
  s.addShape(p.ShapeType.roundRect, { x, y, w: 2.8, h: 1.05, rectRadius: 0.2, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  t(s, x + 0.25, y + 0.2, 0.6, 0.4, q[0], { fontSize: 16, bold: true, color: C.lime }); t(s, x + 0.85, y + 0.18, 1.9, 0.35, q[1], { fontSize: 14, bold: true }); t(s, x + 0.85, y + 0.58, 1.9, 0.3, q[2], { fontSize: 10.5, color: C.sub }); });
t(s, 7.0, 5.65, 5.8, 0.8, "패드 = 폐타이어 재생고무 + 공장 자투리 실크벽지 PVC 배합\n특허 출원 · 디자인 등록", { fontSize: 12.5, color: C.sub, lineSpacingMultiple: 1.3 });
foot(s, 5, true);

// 06 시험·검증
s = p.addSlide(); bg(s, C.paper);
eyebrow(s, M, 0.6, "TESTED", C.gray);
t(s, M, 0.95, 12, 0.8, "시험기관에서 3가지를 확인했습니다", { fontSize: 30, bold: true, color: C.ink });
[["미끄럼 저항", "KS M ISO 13287", "세제·글리세린 바닥에서 측정"], ["유해물질", "프탈레이트 3종 · 납 · 카드뮴 · PAHs", "모두 불검출"], ["소재 물성", "반발 탄성 · 압축 영구 줄음률", "KS M 6518 · KS M ISO 8307"]].forEach((q, i) => { const x = M + i * 4.05;
  s.addShape(p.ShapeType.roundRect, { x, y: 2.2, w: 3.85, h: 3.2, rectRadius: 0.3, fill: { color: C.white }, line: { color: "DADFD9", width: 0.75 } });
  t(s, x + 0.4, y = 2.6, 3.1, 0.5, q[0], { fontSize: 20, bold: true, color: C.forest }); t(s, x + 0.4, 3.35, 3.1, 0.9, q[1], { fontSize: 13, color: C.ink, lineSpacingMultiple: 1.3 }); t(s, x + 0.4, 4.45, 3.1, 0.6, q[2], { fontSize: 12, bold: true, color: C.gray }); });
t(s, M, 5.85, 12, 0.6, "시험기관 한국소재융합연구원 · 시험성적서 3건 (시료 기준 결과) · 성적서는 요청 시 제공", { fontSize: 11, color: C.gray });
foot(s, 6);

// 07 백화점 행사 운영 제안
s = p.addSlide(); bg(s, C.forest);
eyebrow(s, M, 0.6, "POP-UP PROPOSAL", C.lime);
t(s, M, 0.95, 7.2, 1.5, "신어 보고 걸어 보는\n체험존으로 엽니다", { fontSize: 32, bold: true });
s.addImage({ path: D + "src/sdf_zone.jpg", x: 7.75, y: 0.6, w: 2.55, h: 3.4, sizing: { type: "cover", w: 2.55, h: 3.4 } });
s.addImage({ path: D + "src/sdf_booth.jpg", x: 10.4, y: 0.6, w: 2.55, h: 3.4, sizing: { type: "cover", w: 2.55, h: 3.4 } });
t(s, 7.75, 4.1, 5.2, 0.3, "서울디자인페스티벌 2026 라라슈 부스 (코엑스, 11.26~29)", { fontSize: 9.5, color: C.sub });
const zone = [["01", "발자국 동선", "그립 포인트 4곳이 찍힌 발자국을 따라 걸어 보기"], ["02", "착화 공간", "스툴·거울·사이즈 상담, 신던 운동화에 인솔 바로 넣어 보기"], ["03", "참여 이벤트", "인스타 팔로우 사은품 · 사진 인증 룰렛 (백화점 운영 기준에 맞춰 조정)"]];
zone.forEach((q, i) => { const y = 2.6 + i * 1.05;
  s.addShape(p.ShapeType.roundRect, { x: M, y, w: 6.6, h: 0.9, rectRadius: 0.2, fill: { color: C.card }, line: { color: C.line, width: 0.75 } });
  t(s, M + 0.3, y + 0.25, 0.6, 0.4, q[0], { fontSize: 16, bold: true, color: C.lime }); t(s, M + 0.95, y + 0.14, 5.5, 0.35, q[1], { fontSize: 14, bold: true }); t(s, M + 0.95, y + 0.5, 5.5, 0.3, q[2], { fontSize: 10.5, color: C.sub }); });
const terms = [["행사 상품", "쿼드그립 워킹화 3컬러 · 아치가득 인솔 2컬러 · 행사 기획 구성 협의"], ["운영", "7일 행사 · 판매 인력과 체험 집기 자체 준비"], ["조건", "수수료 구조 · 행사 판매가 협의"]];
terms.forEach((r, i) => { const y = 5.05 + i * 0.45; t(s, 7.75, y, 1.4, 0.4, r[0], { fontSize: 12, bold: true, color: C.lime }); t(s, 9.15, y, 3.9, 0.45, r[1], { fontSize: 11 }); });
t(s, M, 6.72, 12, 0.3, "알앤디메이커스 주식회사 · 신동규 대표이사 · rndceo@rndmakers.kr · 0507-1317-2516 · rharashoe.com", { fontSize: 12, bold: true, color: C.lime });
foot(s, 7, true);

p.writeFile({ fileName: D + "RHARA_SHOE_라라슈_브랜드소개서_2026-12.pptx" }).then(f => console.log("saved", f));
