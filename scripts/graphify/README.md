# 그래피파이(graphify) — 하네스 폴더 지도

하네스 폴더 전체를 지식 그래프(지도)로 만들어 두고, 파일을 하나씩 열지 않고 지도에서 필요한 곳만 찾아 읽는다. (토큰 절약, 대표 지시 2026-12-15)

## 쓰는 법 (어느 세션이든)
- 지도: `graphify-out/graph.json` · 요약: `graphify-out/GRAPH_REPORT.md` · 화면: `graphify-out/graph.html`
- 질문: `graphify query "인솔 가격은 어디에 적혀 있나"` / 두 개념 연결: `graphify path "캔두코리아" "인솔"` / 설명: `graphify explain "DESIGN.md"`
- 설치(새 환경): `python3 -m pip install "graphifyy[gemini]"` (0.9.130에서 확인)

## 지도 다시 만들기 (클라우드)
문서 읽기는 Claude가 아니라 **제미나이**가 한다(Claude 토큰 절약). 클라우드 환경은 제미나이 키를 프록시가 `x-goog-api-key` 헤더로 붙이는데,
그래피파이는 OpenAI 호환 방식(Authorization 헤더)으로 부르기 때문에 `gemini_bridge.py`가 중간에서 형식만 바꿔 준다. 코드에 키는 없다.

```bash
python3 scripts/graphify/gemini_bridge.py &   # 127.0.0.1:8765
GEMINI_BASE_URL=http://127.0.0.1:8765/v1/ GEMINI_API_KEY=dummy NO_PROXY=127.0.0.1 \
  graphify extract . --backend gemini --max-concurrency 4
```
- 바뀐 코드만 반영: `graphify update .` (LLM 없음, 무료)
- 지도에서 뺄 것: 루트의 `.graphifyignore` (이미지·영상·PDF·PPT·엑셀 등)
- PC에서는 `GEMINI_API_KEY`를 직접 넣으면 중계기 없이 된다.

## 주의
- 문서 본문이 대표 제미나이 계정(Google)으로 보내져 처리된다. 개인정보가 담긴 폴더를 새로 만들면 `.graphifyignore`에 먼저 넣는다.
