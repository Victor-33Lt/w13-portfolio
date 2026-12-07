# 나의 웹콘텐츠 포트폴리오 (`w13-portfolio`)

> 한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 「웹콘텐츠 제작」 13주차 기말 대체 포트폴리오 프로젝트입니다.

## 소개

4주차 계산기부터 12주차 비밀번호 보안 도구까지 한 학기 동안 제작한 11개의 웹 결과물을 한곳에 모은 포트폴리오 사이트입니다.

- **구성**: 상단 프로필·학기 요약 통계(총 결과물 수·배포 완료 수·학습 주차), 분류 필터(전체 / 배포 완료 / 웹 기초·게임 / React·보안 앱), 보기 전환(카드 갤러리 / 주차별 보기), 상세 회고 모달, 라이트/다크 테마 전환으로 구성했습니다.
- **분위기 및 설계**: 사이버보안 전공 정체성에 맞춰 차분한 네이비·슬레이트 톤의 라이트/다크 듀얼 테마를 적용했고, 모든 결과물 정보는 `src/data/projects.js`에서만 읽어 화면에 렌더링합니다.

## 배포 링크

- GitHub Pages 배포 URL: https://victor-33lt.github.io/w13-portfolio/

## Modern Web Guidance 활용

화면 구현 전 `.agents/skills/modern-web-guidance` 스킬로 최신 웹 표준 가이드를 검색·조회하여 일반 CSS와 표준 HTML/DOM API만으로 구현했습니다.

1. **참고한 가이드 ID**
   - `css-layout`, `card`, `responsive-design`, `fluid-scaling`
   - `dialog`, `light-dismiss-a-dialog`, `animate-to-from-top-layer`
   - `dark-mode`, `dark-mode-toggle`
   - `optimize-image-priority`, `defer-rendering-heavy-content`

2. **가이드 적용으로 코드와 화면이 달라진 점**
   - **커스텀 모달 대신 네이티브 `<dialog>`**: 스킬 없이 만들었다면 `<div>` 오버레이에 `z-index`, `keydown` `Esc` 핸들러, 포커스 트랩, `body { overflow: hidden }`을 직접 짰을 것입니다. 가이드에 따라 `<dialog>` + `showModal()`, `closedby="any"`(미지원 브라우저용 `pointerdown`/`pointerup` 폴백 포함), `overscroll-behavior: contain`, `@starting-style` + `transition-behavior: allow-discrete` Top-Layer 애니메이션을 적용해 접근성과 스크롤 차단을 브라우저 기본 기능으로 해결했습니다.
   - **고정 높이·미디어 쿼리 대신 `subgrid` + `@container`**: 카드마다 제목·설명 길이가 달라도 `grid-template-rows: subgrid`로 카드 4개 영역(미디어·헤더·내용·푸터)의 줄 높이를 나란히 맞췄고, 주차별 보기에서 넓은 카드가 될 때는 `@container card (inline-size > 600px)`와 `:has(> .card-media)`로 가로형 레이아웃으로 자동 전환했습니다.
   - **`.dark` 클래스 토글 대신 `color-scheme` + `light-dark()`**: `<meta name="color-scheme" content="light dark">`와 FOUC 방지용 인라인 스크립트, `light-dark()` 토큰(구형 브라우저용 `@media (prefers-color-scheme: dark)` 폴백 포함)을 사용해 스크롤바와 브라우저 UI까지 자연스럽게 연동했습니다.
   - **이미지 및 렌더링 최적화**: 상단 첫 화면(LCP 후보) 스크린샷 2개에는 `fetchpriority="high"`를, 스크롤 아래 이미지에는 `loading="lazy"`를 적용했고(두 속성을 혼용하지 않음), 주차별 목록의 하단 카드에는 `content-visibility: auto`와 `contain-intrinsic-size`를 적용해 초기 렌더링 부담을 줄였습니다.

## 결과물 점검 결과

11개 결과물 저장소와 배포 주소를 전수 점검하고 미배포 저장소를 보완한 결과는 다음과 같습니다.

- **정상 접속 및 동작 확인 (8개)**: `calculator` (4주차 계산기), `w05-web-inline`, `w05-web-plan`, `w06-apple` (SUM 10 사과게임), `w08-todo` (투두리스트), `w10-weather` (Open-Meteo 날씨·미세먼지 대시보드), `26-w11-mobile-otp` (CyberOTP Studio), `26-w12-password` (비밀번호 보안 실드) 모두 HTTP 200 응답과 실제 화면 동작을 확인하고 1280×800 실행 스크린샷을 `public/screenshots/`에 수록했습니다.
- **추가 배포 완료 (3개)**:
  - `26-w04-profilecard` (`Victor-33Lt/profilecard`): 원형 아바타, 주요 프로젝트 링크 허브, 라이트/다크 테마 전환 기능을 갖춘 반응형 프로필 카드를 구현하고 `dev` 및 `gh-pages` 브랜치로 배포했습니다.
  - `26-w06-minesweeper` (`Victor-33Lt/w06-minesweeper`): 로컬 `dev` 브랜치에 구현된 4단계 난이도 지뢰찾기 코드를 원격 `dev` 및 `gh-pages` 브랜치로 배포하고 스크린샷을 추가했습니다.
  - `26-w09-diary` (`Victor-33Lt/w09-diary`): Vite 프로덕션 빌드(`dist`)를 `gh-pages` 브랜치로 배포하고 스크린샷을 추가했습니다. (무료 Supabase 프로젝트가 일시정지 상태라 대시보드에서 Restore 필요)

> 총 11개 결과물 모두 배포 주소(`200 OK`)와 실행 스크린샷이 연결되었습니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물과 이유**
   - 11주차 `모바일 OTP (CyberOTP Studio)`와 12주차 `비밀번호 보안 도구`가 가장 기억에 남습니다. 단순히 화면을 예쁘게 만드는 것을 넘어, 브라우저 내장 Web Crypto API(`crypto.getRandomValues`, `crypto.subtle`)와 HIBP k-익명성 프로토콜을 직접 구현해 **실제 스마트폰 Authenticator 앱과 6자리 코드가 1초 오차 없이 일치**하고, **Network 탭에서 해시 앞 5글자만 전송되는 것**을 눈으로 검증하며 사이버보안 전공 지식과 웹 개발이 하나로 이어지는 경험을 했기 때문입니다.

2. **AI 도구 변화에 따른 작업 방식의 변화**
   - 학기 초반 Gemini 복사·붙여넣기 단계에서는 AI가 준 코드를 한 줄씩 옮겨 적고 에러를 고치는 데 급급했습니다.
   - Copilot 인라인 → Plan/Agent 모드를 거치며 "코드를 바로 짜기 전에 `PRD.md`와 Plan으로 요구사항과 구조를 먼저 합의하는 것"이 결과물 품질을 크게 높인다는 점을 배웠습니다.
   - 후반부 Antigravity IDE에서는 프로젝트 전체 구조와 규칙(`AGENTS.md`), 최신 웹 표준 스킬(`modern-web-guidance`), 린트·빌드·스크린샷 검증까지 하나의 엔지니어링 루프로 협업하는 방식으로 발전했습니다.

3. **4주차의 나와 지금의 나 비교**
   - 4주차에는 `index.html`, `style.css`, `script.js` 파일을 나누어 GitHub Pages에 올리는 것만으로도 낯설었지만, 지금은 Vite + React 프로젝트를 직접 스캐폴딩하고 `.gitignore`로 `.env` 시크릿 유출을 차단하며, `textContent` 기반 XSS 방어, 공개 API와 비밀 API(BFF)의 구분, Zero-Transmission / k-익명성 보안 설계, 그리고 최신 CSS 표준을 활용한 반응형 웹 배포까지 스스로 설계하고 검증할 수 있게 되었습니다.

4. **앞으로 포트폴리오에 추가하고 싶은 결과물**
   - 우선 이번 점검에서 `준비 중`으로 남은 `프로필 카드`, `지뢰찾기`, `감정 일기(Supabase)`를 정상 배포해 11개 결과물을 모두 라이브 상태로 완성하고 싶습니다.
   - 더 나아가 10주차에서 배운 BFF(Backend For Frontend) 구조를 적용한 보안 헤더/취약점 점검 대시보드나, 모의해킹 실습 내용을 정리한 인터랙티브 보안 학습 도구를 만들어 `src/data/projects.js`에 계속 추가해 나갈 계획입니다.
