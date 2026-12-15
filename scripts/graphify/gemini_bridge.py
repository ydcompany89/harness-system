"""graphify(OpenAI 호환 호출) → 제미나이 네이티브 API 중계기.
클라우드 환경은 x-goog-api-key 헤더를 프록시가 자동으로 붙이지만, 제미나이의 OpenAI 호환 주소는
Authorization 헤더를 요구해서 그대로는 못 쓴다. 이 중계기가 형식만 바꿔 준다. 키는 코드에 없다.
실행: python3 scripts/graphify/gemini_bridge.py &  → GEMINI_BASE_URL=http://127.0.0.1:8765/v1/ GEMINI_API_KEY=dummy"""
import json, time, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
MODEL = 'gemini-3-flash-preview'
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_POST(self):
        req = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        text = '\n\n'.join(m['content'] if isinstance(m['content'], str) else ''.join(p.get('text', '') for p in m['content']) for m in req['messages'])
        mt = req.get('max_completion_tokens') or req.get('max_tokens') or 16384
        body = json.dumps({'contents': [{'role': 'user', 'parts': [{'text': text}]}],
                           'generationConfig': {'temperature': req.get('temperature', 0), 'maxOutputTokens': mt}}).encode()
        url = f'https://generativelanguage.googleapis.com/v1beta/models/{req.get("model") or MODEL}:generateContent'
        for attempt in range(4):
            try:
                d = json.load(urllib.request.urlopen(urllib.request.Request(url, body, {'Content-Type': 'application/json'}), timeout=300)); break
            except urllib.error.HTTPError as e:
                if e.code in (429, 500, 503) and attempt < 3: time.sleep(5 * (attempt + 1)); continue
                self.send_response(e.code); self.end_headers(); self.wfile.write(e.read()); return
        c = d.get('candidates', [{}])[0]
        out = ''.join(p.get('text', '') for p in c.get('content', {}).get('parts', []))
        u = d.get('usageMetadata', {})
        res = {'id': 'x', 'object': 'chat.completion', 'created': int(time.time()), 'model': MODEL,
               'choices': [{'index': 0, 'message': {'role': 'assistant', 'content': out}, 'finish_reason': 'length' if c.get('finishReason') == 'MAX_TOKENS' else 'stop'}],
               'usage': {'prompt_tokens': u.get('promptTokenCount', 0), 'completion_tokens': u.get('candidatesTokenCount', 0), 'total_tokens': u.get('totalTokenCount', 0)}}
        b = json.dumps(res).encode(); self.send_response(200); self.send_header('Content-Type', 'application/json'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
ThreadingHTTPServer(('127.0.0.1', 8765), H).serve_forever()
