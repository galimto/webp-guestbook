# 샘플 방명록 (Cloudflare Workers + Supabase)

빌드 도구 없는 정적 HTML + Supabase JS(CDN) 을 Cloudflare Workers 정적 자산으로 배포.

```
web_source/
├─ wrangler.jsonc     ← Workers 설정 (assets.directory = ./public)
├─ package.json
├─ public/            ← 배포되는 정적 자산
│  ├─ index.html
│  ├─ style.css
│  ├─ config.js       ← Supabase URL / publishable key 입력
│  └─ app.js
└─ supabase/
   └─ schema.sql      ← Supabase SQL Editor 에 붙여넣어 실행
```

## 진행 순서

1. **Supabase 프로젝트 생성** — supabase.com 가입 → New project (리전은 Northeast Asia (Seoul) 권장).
2. **테이블 생성** — Dashboard > SQL Editor 에 `supabase/schema.sql` 내용을 붙여넣고 Run.
3. **키 입력** — Project Settings > API 에서 Project URL 과 publishable key 를 `public/config.js` 에 채운다.
4. **로컬 확인** — `npm install && npm run dev` → http://localhost:8787
5. **배포** — `npx wrangler login` (최초 1회) 후 `npm run deploy` → `*.workers.dev` 주소 확인.

Git 연동 자동 배포를 원하면 Cloudflare 대시보드 > Compute > Workers & Pages 에서
저장소를 연결한다 (빌드 명령 없음, `wrangler.jsonc` 를 자동 인식).

## 명령어

| 명령 | 설명 |
|---|---|
| `npm run dev` | 로컬 개발 서버 (http://localhost:8787) |
| `npm run deploy` | Cloudflare 에 배포 |
| `npm run tail` | 배포된 Worker 의 실시간 로그 |

## 나중에 서버 로직이 필요해지면

`wrangler.jsonc` 에 `"main": "src/index.js"` 를 추가하고 Worker 스크립트를 두면,
정적 자산과 `/api/*` 서버 라우트를 한 프로젝트에서 같이 굴릴 수 있다.
(예: service_role 키가 필요한 관리 API, 스팸 필터, 레이트 리밋)

## 키 관련 주의

- `anon` key 는 공개용이라 정적 파일에 노출돼도 정상입니다. 실제 접근 제어는 `schema.sql` 의 RLS 정책이 담당합니다.
- `service_role` key 는 절대 프론트엔드에 넣지 마세요.

## 로컬 실행

```bash
npx serve web_source/public
```
