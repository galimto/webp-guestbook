# 샘플 방명록 (Cloudflare Pages + Supabase)

빌드 도구 없는 정적 HTML + Supabase JS(CDN) 구성.

```
web_source/
├─ public/            ← Cloudflare Pages 배포 대상 (빌드 출력 디렉터리)
│  ├─ index.html
│  ├─ style.css
│  ├─ config.js       ← Supabase URL / anon key 입력
│  └─ app.js
└─ supabase/
   └─ schema.sql      ← Supabase SQL Editor 에 붙여넣어 실행
```

## 진행 순서

1. **Supabase 프로젝트 생성** — supabase.com 가입 → New project (리전은 Northeast Asia (Seoul) 권장). DB 비밀번호는 따로 보관.
2. **테이블 생성** — Dashboard > SQL Editor 에 `supabase/schema.sql` 내용을 붙여넣고 Run.
3. **키 입력** — Project Settings > API 에서 Project URL 과 `anon` public key 를 복사해 `public/config.js` 에 채운다.
4. **로컬 확인** — `npx serve public` 후 브라우저에서 글 등록/조회 테스트.
5. **GitHub 저장소에 push.**
6. **Cloudflare Pages 연결** — dash.cloudflare.com > Workers & Pages > Create > Pages > Connect to Git.
   - Framework preset: `None`
   - Build command: (비움)
   - Build output directory: `web_source/public`
7. **Save and Deploy** → `*.pages.dev` 주소 확인.

## 키 관련 주의

- `anon` key 는 공개용이라 정적 파일에 노출돼도 정상입니다. 실제 접근 제어는 `schema.sql` 의 RLS 정책이 담당합니다.
- `service_role` key 는 절대 프론트엔드에 넣지 마세요.

## 로컬 실행

```bash
npx serve web_source/public
```
