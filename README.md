# vlow.log

**Backend Engineer (`kyungho` / `sgn07124`)**의 개인 기술 블로그, CS·백엔드 문서(Docs), 프로필 및 학습 이력(Study Log)을 모아둔 정적 웹사이트입니다.

- **URL**: https://sgn07124.github.io/
- **Stack**: Astro 6 · Starlight · `starlight-blog` · Pagefind · Mermaid · Giscus

---

## 주요 섹션

| 섹션 | 경로 | 설명 |
| :--- | :--- | :--- |
| **Home** | `/` | 프로필 요약, 실시간 아카이브 현황, Blog · Docs 최신 글(각 3건 좌우 배치) |
| **Blog** | `/blog/` | 트러블슈팅, 프로젝트 경험, 기술 개선 과정 기록 (태그 필터 · 시리즈 지원) |
| **Docs** | `/docs/` | CS, Java/Spring, 데이터베이스, 대규모 시스템 설계 개념 정리 |
| **About** | `/about/` | 프로필, 기술 스택(Core / Data & Tools), GitHub Streak · Solved.ac 지표 |
| **Study Log** | `/about/study-log/` | 도서 · 강의 · 프로젝트 · 스터디 학습 이력 타임라인 (카테고리 필터) |

---

## 로컬 실행 방법

Node.js 20+ 환경에서 실행합니다.

```bash
# 1. 의존성 설치
npm install

# 2. 로컬 개발 서버 실행 (http://localhost:4321)
npm run dev

# 3. 프로덕션 정적 빌드 + Pagefind 검색 인덱스 생성 (./dist/)
npm run build

# 4. 프로덕션 빌드 미리보기 (검색 기능 테스트 가능)
npm run preview
```

> 참고: 전체 사이트 검색(Pagefind)은 `npm run build` 시 인덱스가 생성되므로, 검색 동작은 `npm run preview`에서 확인하세요.

---

## 프로젝트 구조

```text
.
├── astro.config.mjs              # Astro, Starlight, starlight-blog, Mermaid, Sitemap 설정
├── GEMINI.md                     # Gemini(Antigravity) 기준 AI 에이전트 지침
├── AGENTS.md                     # 범용 AI 에이전트 지침 (Claude Code, Codex, Cursor 등)
├── docs-guide/
│   └── CONTENT_GUIDE.md          # 문서·블로그·시리즈·사이드바·태그·Study Log 작성 가이드
└── src/
    ├── content.config.ts         # 콘텐츠 컬렉션 스키마 (series / seriesOrder 포함)
    ├── content/docs/
    │   ├── blog/                 # 블로그 포스트
    │   └── docs/                 # 기술 문서 (주제별 디렉토리)
    ├── components/               # 레이아웃, 헤더, 검색, 테마 토글, 사이드바, 시리즈 등
    ├── data/                     # docsGroups, docsSections, tagColors, studyLog, giscusConfig
    ├── pages/                    # Home, Blog 목록, About, Study Log 페이지
    ├── plugins/                  # remark-include-html, rehype-image-attrs
    └── styles/                   # tokens.css, custom.css, pages.css
```

---

## 가이드 & AI 에이전트 지침

- **콘텐츠 작성·수정 가이드 (작성자용)**: [docs-guide/CONTENT_GUIDE.md](./docs-guide/CONTENT_GUIDE.md)
  - 새 Docs 문서 · 블로그 포스트 · 시리즈 작성 양식
  - 좌측 사이드바 대주제/주제/하위 폴더 추가 방법
  - 태그 색상, Study Log, 이미지 크기/HTML 다이어그램 문법
- **AI 에이전트 지침 (Gemini 기준)**: [GEMINI.md](./GEMINI.md)
- **범용 AI 에이전트 지침**: [AGENTS.md](./AGENTS.md)
