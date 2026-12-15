// 전시회 참여 결과보고서 2종 (A4 1장씩) — 2026 메가쇼 시즌2 · 서울디자인페스티벌 2026
// 실행: NODE_PATH=/opt/node22/lib/node_modules node build_fair_reports.js
const fs = require('fs'), path = require('path');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType, ImageRun, VerticalAlign } = require('docx');
const F = '맑은 고딕', RED = 'C00000', W = 9920;
const R = '/home/user/harness-system/launch/rs/';
const r = (t, o = {}) => new TextRun({ text: t, font: F, size: o.size || 18, bold: o.bold, color: o.color });
const P = (kids, o = {}) => new Paragraph({ children: Array.isArray(kids) ? kids : [r(kids, o)], alignment: o.align || AlignmentType.LEFT, spacing: { after: o.after ?? 20, line: 260 } });
const TODO = t => r(` [확인: ${t}]`, { color: RED, size: 16 });
const bd = { style: BorderStyle.SINGLE, size: 4, color: '808080' };
const borders = { top: bd, bottom: bd, left: bd, right: bd };
const C = (kids, w, o = {}) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders, columnSpan: o.span, verticalAlign: VerticalAlign.CENTER,
  shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined, margins: { top: 50, bottom: 50, left: 90, right: 90 },
  children: (Array.isArray(kids) ? kids : [kids]).map(k => (k instanceof Paragraph || k instanceof Table) ? k : P(k, o)) });
const H = (t, w) => C(P([r(t, { bold: true })], { align: AlignmentType.CENTER }), w, { fill: 'E7EEE9' });
const L = 1700, V = W - L;
const row = (label, kids) => new TableRow({ children: [H(label, L), C(kids, V)] });
const bullets = arr => arr.map(x => P(Array.isArray(x) ? [r('• '), ...x] : [r('• ' + x)]));
const img = (p, w, h) => new ImageRun({ type: 'jpg', data: fs.readFileSync(p), transformation: { width: w, height: h } });

function report({ title, overview, purpose, activities, results, next, cost, photos }) {
  const kids = [];
  kids.push(P([r('전시회 참여 결과보고서', { size: 30, bold: true })], { align: AlignmentType.CENTER, after: 40 }));
  kids.push(P([r(title, { size: 22, bold: true })], { align: AlignmentType.CENTER, after: 100 }));
  kids.push(P([r('작성: 알앤디메이커스(주) 대표이사 신동규 · 작성일 2026.12.01', { size: 16 })], { align: AlignmentType.RIGHT, after: 60 }));
  const ow = [1700, 3260, 1700, 3260];
  kids.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: ow, rows: overview.map(rw => new TableRow({ children: rw.length === 2
    ? [H(rw[0], ow[0]), C(P(rw[1]), ow[1] + ow[2] + ow[3], { span: 3 })]
    : [H(rw[0], ow[0]), C(P(rw[1]), ow[1]), H(rw[2], ow[2]), C(P(rw[3]), ow[3])] })) }));
  kids.push(P('', { after: 60 }));
  const pw = Math.floor(V / photos.length);
  kids.push(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [L, V], rows: [
    row('참가 목적', bullets(purpose)),
    row('주요 활동', bullets(activities)),
    row('성과', bullets(results)),
    new TableRow({ children: [H('현장 사진', L), C(new Table({ width: { size: pw * photos.length, type: WidthType.DXA }, columnWidths: photos.map(() => pw),
      rows: [new TableRow({ children: photos.map(([f, w, h, c]) => new TableCell({ width: { size: pw, type: WidthType.DXA },
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
        children: [new Paragraph({ children: [img(f, w, h)], alignment: AlignmentType.CENTER }), P(c, { align: AlignmentType.CENTER, size: 14 })] })) })] }), V)] }),
    row('소요 비용', bullets(cost)),
    row('향후 조치', bullets(next)),
  ] }));
  return kids;
}

const mega = report({
  title: '2026 메가쇼 시즌2 (킨텍스) · RHARA SHOE 라라슈',
  overview: [['행사명', '2026 메가쇼 시즌2', '주최', '메가쇼 사무국'], ['기간', '2026.11.12.(목) ~ 11.15.(일), 4일', '장소', '경기 고양시 킨텍스'],
    ['부스', '부스 번호 R106 · 기본부스(3m×3m) 2칸', '참가 인원', [r('대표 포함 [ ]명', {}), TODO('인원')]],
    ['전시 품목', '쿼드그립 아치가득 인솔(첫 공개) · 쿼드그립 종일편한 워킹화 · re.feeel 생활용품']],
  purpose: ['새활용 도약 과제 결과물(아치가득 인솔·워킹화)을 처음 소비자에게 선보이고 반응 확인', '유통 바이어 상담으로 B2B·수출 판로 개척', '와디즈 펀딩(12.05 오픈) 알림 신청자와 SNS 팔로워 확보'],
  activities: ['체험 부스 운영: 신던 신발에 인솔을 직접 넣어 보고 걸어 보는 체험', '참여 이벤트: 와디즈 알림 신청 또는 인스타 팔로우 시 사은품(칫솔), 둘 다 하면 룰렛 1회',
    '구매·수출 상담회 참가(11.12) 및 부스 방문 바이어 상담', '홍보물 운영: 족자·X배너·리플렛·패키지 진열, 정형외과 전문의 설계 자문 안내'],
  results: [[r('바이어 상담 '), r('9건', { bold: true }), r(': 코레일유통 · 온채널 · 캔두코리아(일본 돈키호테·100엔숍) · 바로픽 · 이제너두 · 엔와이케이 · 이십구커머스 등')],
    [r('후속 진행: 캔두코리아 샘플 발송(11.26) 및 견적서 제출 → 일본 현지 상담 중 · 코레일유통 12월 재협의')],
    [r('홍보: 와디즈 펀딩 알림 신청 누적 368명, 인스타그램 팔로워 확보'), TODO('행사 기간 증가분')],
    [r('현장 체험 고객의 인솔 반응(컬러 선호: 그레이 > 모카무스)을 상품 구성과 광고 소재에 반영')]],
  photos: [[R + 'landing/img/megashow-booth.jpg', 230, 172, '라라슈 부스 전경 (R106)'], [R + 'gov/final-report-2026-11/img2/k1.jpg', 172, 172, '아치가득 인솔·패키지 진열']],
  cost: ['기본부스(3m×3m) 2칸 4,800,000원 · 부스 집기 임차료 2,059,000원 (새활용 도약 과제 행사 지원 경비, 부가세 별도)'],
  next: ['상담 업체 9곳 팔로업 메일 발송 완료(11.23) → 회신 업체 중심으로 샘플·견적 진행', '체험 부스 운영 방식(직접 넣어 보기)을 서울디자인페스티벌과 백화점 행사에 적용'],
});

const sdf = report({
  title: '서울디자인페스티벌 2026 (코엑스) · RHARA SHOE 라라슈',
  overview: [['행사명', '서울디자인페스티벌 2026', '주최', '(주)디자인하우스'], ['기간', '2026.11.26.(목) ~ 11.29.(일), 4일', '장소', '서울 코엑스'],
    ['부스', [r('부스 번호 [ ]'), TODO('부스 번호')], '참가 인원', [r('대표 포함 [ ]명'), TODO('인원')]],
    ['전시 품목', '쿼드그립 종일편한 워킹화(첫 공개) · 쿼드그립 아치가득 인솔']],
  purpose: ['쿼드그립 종일편한 워킹화 첫 공개 및 디자인·리테일 업계 반응 확인', '편집숍·백화점·온라인 플랫폼·해외 바이어 등 신규 판로 발굴', '공식 인스타그램(@rharashoe.official) 팔로워와 와디즈 펀딩 관심 고객 확보'],
  activities: ['체험존 운영: 그립 포인트 4곳이 찍힌 발자국 동선 → 잔디 매트·착화 스툴·거울에서 직접 신고 걸어 보기', '참여 이벤트: 인스타 팔로우 또는 와디즈 좋아요 시 사은품, 부스 사진 인스타 게시([협찬] 표기) 시 룰렛 1회',
    '부스 QR로 랜딩페이지 연결(현장 이벤트 안내·와디즈 펀딩)', '실제 착용 사례 소개: 육전국밥 노량진점 · 성채숯불구이 신탄진본점'],
  results: [[r('바이어·업계 명함 상담 '), r('6건', { bold: true }), r(': 쿠팡(임원급) · 세컨드 스튜디오(어니컴 유통사업팀, 편집숍) · 더진엠씨(폐쇄몰·복지몰 영업대행) · 아마존 일본 판로 개척사 · LA 한인 편의점(Korean Neighborhood Mart) · 지구인샵(제로웨이스트 편집숍)')],
    [r('행사 직후 현대백화점 패션사업부에서 카테고리형 행사 협업 제안 접수 (천호점 2027년 3월경 협의 중)'), TODO('서디페 연계 여부')],
    [r('신규 판로 유형 확대: 백화점 · 편집숍 · 폐쇄몰 · 미국·일본 수출')], [r('공식 인스타그램 팔로워 및 와디즈 펀딩 관심 고객 확보'), TODO('행사 기간 증가분')]],
  photos: [[R + 'sales/deck-v3/src/sdf_booth.jpg', 130, 173, '라라슈 부스 전경'], [R + 'sales/deck-v3/src/sdf_zone.jpg', 130, 173, '발자국 동선 체험존']],
  cost: ['부스 참가비 870,000원 · 부스 집기 임차료 2,000,000원 (새활용 도약 과제 행사 지원 경비, 부가세 별도)'],
  next: ['명함 상담 6곳 맞춤 팔로업 메일 발송(12.1~12.2) · 현대백화점 회신 및 조건 협의', '백화점 행사용 브랜드 소개서 최신판 제작 완료 · 체험존 운영 방식을 2027년 3월 행사에 적용'],
});

const mk = (kids, file) => Packer.toBuffer(new Document({ styles: { default: { document: { run: { font: F, size: 18 } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 850, bottom: 700, left: 993, right: 993 } } }, children: kids }] }))
  .then(b => { fs.writeFileSync(path.join(__dirname, file), b); console.log(file); });
mk(mega, '전시회결과보고서_2026메가쇼시즌2_킨텍스.docx');
mk(sdf, '전시회결과보고서_서울디자인페스티벌2026_코엑스.docx');
