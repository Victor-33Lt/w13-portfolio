// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '김윤동',
  intro: '한국폴리텍대학 강서캠퍼스 사이버보안과에서 웹 개발과 클라이언트 보안 원리를 탐구하며 한 학기 동안 만든 11개의 웹 결과물을 기록했습니다.',
  github: 'https://github.com/Victor-33Lt',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://victor-33lt.github.io/calculator/',
    code: 'https://github.com/Victor-33Lt/calculator',
    summary: '사칙연산과 제곱·제곱근·역수 연산을 지원하는 다크 테마 웹 계산기',
    learned: 'HTML·CSS·JS 세 파일의 역할 분리와 AI가 작성한 코드를 직접 읽고 다듬는 첫 개발 흐름을 익혔습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://victor-33lt.github.io/profilecard/',
    code: 'https://github.com/Victor-33Lt/profilecard',
    summary: '원형 아바타, 링크 허브 버튼, 라이트·다크 테마 토글을 갖춘 반응형 프로필 카드',
    learned: '시맨틱 HTML 구조와 CSS 미디어 쿼리·color-scheme을 활용한 반응형 프로필 카드 구성 원리를 배웠습니다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://victor-33lt.github.io/w05-web-inline/',
    code: 'https://github.com/Victor-33Lt/w05-web-inline',
    summary: 'SecureCore 가상의 보안 기업을 주제로 한 원페이지 홍보 웹사이트',
    learned: 'Copilot 인라인 생성으로 섹션별 HTML·CSS를 빠르게 반복 구현하며 즉석 개발 속도의 장점을 체감했습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://victor-33lt.github.io/w05-web-plan/',
    code: 'https://github.com/Victor-33Lt/w05-web-plan',
    summary: 'Plan 모드로 구조를 먼저 설계해 완성한 SecureGuard 사이버보안 웹사이트',
    learned: '인라인 방식은 속도가 강점이고, Plan 모드로 먼저 설계하면 전체 일관성을 지키고 실수를 줄일 수 있음을 비교해 배웠습니다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://victor-33lt.github.io/w06-apple/',
    code: 'https://github.com/Victor-33Lt/w06-apple',
    summary: '드래그로 사과 숫자의 합이 10이 되도록 맞추는 SUM 10 퍼즐 웹게임',
    learned: 'PRD 요구사항을 바탕으로 Copilot Agent와 협업해 마우스 드래그 선택, 타이머, 점수판 등 게임 상태를 구현했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://victor-33lt.github.io/w06-minesweeper/',
    code: 'https://github.com/Victor-33Lt/w06-minesweeper',
    summary: '4단계 난이도와 지뢰 카운터·타이머를 갖춘 클래식 지뢰찾기 게임',
    learned: 'PRD 문서로 명확한 규칙을 먼저 정의하고 Plan → Agent 순으로 구현할 때 완성도와 일관성이 크게 높아짐을 배웠습니다.',
    image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://victor-33lt.github.io/w08-todo/',
    code: 'https://github.com/Victor-33Lt/w08-todo',
    summary: '마감일, 우선순위, 진행률 바와 기한 초과 강조 기능을 갖춘 할 일 관리 앱',
    learned: 'Bootstrap과 Tailwind를 비교하고, XSS 방지를 위해 innerHTML 대신 textContent로 안전하게 출력하는 보안 습관을 익혔습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://victor-33lt.github.io/w09-diary/',
    code: 'https://github.com/Victor-33Lt/w09-diary',
    summary: 'React와 Supabase DB를 연동해 기기 간 실시간 동기화를 지원하는 감정 일기',
    learned: 'localStorage와 클라우드 DB의 차이를 이해하고, .env 환경변수를 Git에 노출하지 않도록 관리하는 보안 원칙을 배웠습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://victor-33lt.github.io/w10-weather/',
    code: 'https://github.com/Victor-33Lt/w10-weather',
    summary: 'Open-Meteo 공개 API 기반 실시간 날씨, 대기질(PM10·PM2.5), 동적 테마 대시보드',
    learned: 'API 통신 레이어 분리와 400ms 디바운스 최적화, 공개 API와 비밀 키가 필요한 API(BFF 필요성)의 보안 차이를 익혔습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://victor-33lt.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/Victor-33Lt/26-w11-mobile-otp',
    summary: 'RFC 6238 표준과 Web Crypto API로 구현한 Zero-Transmission 모바일 OTP 스튜디오',
    learned: 'crypto.getRandomValues()와 crypto.subtle을 활용해 비밀 키를 외부로 전송하지 않고 30초 TOTP를 로컬에서 연산했습니다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://Victor-33Lt.github.io/26-w12-password/',
    code: 'https://github.com/Victor-33Lt/26-w12-password',
    summary: '강도 검사, CSPRNG 생성기, HIBP k-익명성 유출 조회, AES-256-GCM 암호화 금고 도구',
    learned: 'Vite 프로젝트를 직접 구성하고 SHA-1 해시 앞 5글자만 전송하는 k-익명성 최소 전송 원칙과 PBKDF2+AES-GCM 암호화를 구현했습니다.',
    image: 'w12-password.png',
  },
]
