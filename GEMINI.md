# GEMINI.md — AI Agent Instructions for `vlow.log`

이 문서는 **vlow.log** (개인 기술 블로그 · 백엔드/CS 문서 · 프로필 & Study Log) 저장소에서 작업하는 AI 에이전트를 위한 기준 지침입니다. 코드 수정, UI 개편, 문서 작성 시 아래 규칙을 준수하세요.

---

## 1. Overview

- **사이트명**: `vlow.log` (`https://sgn07124.github.io/`)
- **작성자**: `kyungho` (`sgn07124` · Backend Engineer, Java & Spring)
- **목적**:
  - **Home (`/`)**: 프로필 요약, 실시간 아카이브 현황, Blog/Docs 최신 글(각 3건 좌우 배치)
  - **Blog (`/blog/`)**: 트러블슈팅, 프로젝트 경험, 기술 개선 과정 기록 (태그 필터 + 시리즈 지원)
  - **Docs (`/docs/`)**: CS, Java/Spring, 데이터베이스, 대규모 시스템 등 지식·개념 체계화
  - **About (`/about/`)**: 프로필, 기술 스택, 외부 활동 지표(GitHub Streak, Solved.ac)
  - **Study Log (`/about/study-log/`)**: 도서·강의·프로젝트·스터디 학습 이력 타임라인

---

## 2. 관련 문서 참조

| 문서 | 용도 |
| :--- | :--- |
| [README.md](./README.md) | 프로젝트 소개, 로컬 실행 방법, 문서 인덱스 |
| [AGENTS.md](./AGENTS.md) | 범용 AI 에이전트(Claude Code, Codex, Cursor 등) 지침 |
| [docs-guide/CONTENT_GUIDE.md](./docs-guide/CONTENT_GUIDE.md) | 사용자용 문서·블로그·시리즈·좌측 패널·태그·Study Log 작성 및 관리 가이드 |

---

## 3. 기술 스택

- **Framework**: Astro 6 (`output: "static"`) + `@astrojs/starlight` + `starlight-blog`
- **Search**: Pagefind (Starlight 기본 빌드 시 `dist/pagefind/` 생성, `PageSearch.astro`로 비-Starlight 페이지도 공유)
- **Diagrams & Markdown**:
  - `astro-mermaid` (Mermaid 코드 블록 렌더링)
  - `remark-gfm` (GitHub Flavored Markdown)
  - `src/plugins/remark-include-html.mjs` (`<include-html src="..." />`로 외부 HTML 다이어그램 인라인 삽입)
  - `src/plugins/rehype-image-attrs.mjs` (`![alt](img.png){width=70% align=center}` 이미지 크기/정렬 지원)
- **Comments**: Giscus (`src/components/Giscus.astro`, `src/data/giscusConfig.ts`)
- **Typography**: `Pretendard` (본문) + `SF Mono` / `Fira Code` / `ui-monospace` (코드·날짜·카운트)
- **Styling**: Pure CSS + CSS Custom Properties (`src/styles/tokens.css` 단일 토큰 기반, Tailwind 미사용)

---

## 4. 사이트 구조 & 레이아웃 체계

사이트는 **2개의 레이아웃 셸**을 사용하지만, 상단 헤더(풀폭 3컬럼: 좌 로고 · 중앙 검색창 · 우 네비게이션 + 테마 토글)와 디자인 토큰은 100% 통일되어 있습니다.

| 라우트 | 레이아웃 | 좌측 사이드바 | 우측 TOC | Giscus 댓글 |
| :--- | :--- | :---: | :---: | :---: |
| `/` | `PageLayout.astro` | 없음 | 없음 | 없음 |
| `/about/` | `PageLayout.astro` | 없음 | 없음 | 없음 |
| `/about/study-log/` | `PageLayout.astro` | 없음 | 없음 | 없음 |
| `/blog/` | `StarlightPage` (`hasSidebar={false}`) | 없음 (모바일: `BlogMobileMenu`) | 없음 (`tableOfContents: false`) | 없음 |
| `/blog/<slug>/` | Starlight + `starlight-blog` | 없음 (`data-no-sidebar`) | **있음** | **있음** |
| `/docs/` | Starlight (`docs/index.mdx`) | **있음** (`DocsSidebarTree`) | 없음 (`tableOfContents: false`) | 없음 |
| `/docs/<subcat>/` | Starlight (`SubcategoryPage`) | **있음** | 없음 (`tableOfContents: false`) | 없음 |
| `/docs/<subcat>/.../<doc>/` | Starlight | **있음** | **있음** | **있음** |

---

## 5. 파일 구조

```text
.
├── astro.config.mjs                 # Starlight, starlight-blog, Mermaid, Sitemap, 마크다운 플러그인 설정
├── src/
│   ├── content.config.ts            # docs 컬렉션 스키마 (docsSchema + blogSchema + series/seriesOrder)
│   ├── styles/
│   │   ├── tokens.css               # 디자인 토큰 단일 진실 소스 (다크 기본 / [data-theme='light'])
│   │   ├── custom.css               # Starlight 오버라이드 (헤더 3컬럼, 검색창, 블로그 사이드바 제거 등)
│   │   └── pages.css                # PageLayout용 시맨틱 변수(--max-width: 1080px) 및 애니메이션
│   ├── data/
│   │   ├── docsGroups.ts            # Docs 대주제/주제 매핑 (Docs 메인 & 좌측 사이드바 공통 소스)
│   │   ├── docsSections.ts          # 서브카테고리 내 섹션별 문서 그룹핑
│   │   ├── tagColors.ts             # TAG_HUES(HSL Hue 매핑), CATEGORY_ORDER, getHue()
│   │   ├── blogSeries.ts            # 수동 시리즈 Fallback (기본은 frontmatter series 사용)
│   │   ├── studyLog.ts              # /about/study-log/ 학습 이력 데이터
│   │   └── giscusConfig.ts          # Giscus 댓글 설정
│   ├── components/
│   │   ├── PageLayout.astro         # Home / About / Study Log 공통 레이아웃
│   │   ├── PageSearch.astro         # PageLayout용 중앙 Pagefind 검색창 + 모달
│   │   ├── ThemeSelect.astro        # 자동/다크/라이트 3-세그먼트 토글 (Starlight & PageLayout 공용)
│   │   ├── Header.astro             # Starlight 헤더 오버라이드 (+ /blog/용 BlogMobileMenu)
│   │   ├── SiteTitle.astro          # 좌측 로고 (vlow.log)
│   │   ├── SocialIcons.astro        # 상단 네비게이션 (Home, Blog, Docs, About, GitHub)
│   │   ├── Sidebar.astro            # Starlight 사이드바 분기 (Blog/About 숨김, Docs는 DocsSidebarTree)
│   │   ├── DocsSidebarTree.astro    # DOCS_GROUPS 기반 좌측 Docs 트리 (점, 개수, 접기)
│   │   ├── SidebarNode.astro        # 중첩 폴더/문서 재귀 노드
│   │   ├── PageTitle.astro          # 클릭 가능한 Breadcrumb + 제목 + EntryMeta + BlogSeries
│   │   ├── EntryMeta.astro          # 작성일 · 작성자 한 줄 표시 (소개 제외)
│   │   ├── BlogSeries.astro         # 접기/펼치기 시리즈 박스
│   │   ├── Footer.astro             # 리프 문서 태그 + 리프 문서/블로그 글 전용 Giscus
│   │   ├── DocsTree.astro           # /docs/ 메인 2열 보더리스 주제 카드
│   │   ├── SubcategoryPage.astro    # /docs/<subcat>/ 1열 문서 목록
│   │   └── BlogTree.astro           # /blog/ 태그 필터 + 1열 포스트 피드
│   ├── pages/
│   │   ├── index.astro              # Home
│   │   ├── blog/index.astro         # Blog 목록
│   │   └── about/
│   │       ├── index.astro          # About 프로필
│   │       └── study-log/index.astro # Study Log 타임라인
│   ├── plugins/
│   │   ├── remark-include-html.mjs  # <include-html src="..." />
│   │   └── rehype-image-attrs.mjs   # ![alt](src){width=... align=...}
│   └── content/docs/
│       ├── blog/                    # 블로그 포스트 (.md / .mdx)
│       └── docs/                    # 기술 문서 (.md / .mdx)
```

---

## 6. 상세 문서별 Frontmatter 규칙

### 6.1 Blog 일반 포스트 (`src/content/docs/blog/<slug>.md`)
```yaml
---
title: "포스트 제목"
description: "홈·목록·SEO에 노출되는 1~2문장 핵심 요약"
date: 2026-12-20
lastUpdated: 2026-12-20
authors: vlow
tags:
  - Spring & JPA
  - MySQL
---
```
- `date`는 필수입니다(`PageTitle.astro`, `Footer.astro`, 홈 최신 글 정렬의 기준).
- `description`은 홈 `Recently Updated`와 `/blog/` 피드에 최대 3줄로 노출되므로 반드시 작성합니다.
- `authors`: `astro.config.mjs`에 정의된 `vlow`를 사용합니다.

### 6.2 Blog 시리즈 포스트 (`src/content/docs/blog/<slug>.md`)
일반 포스트 frontmatter에 아래 두 필드를 추가합니다(`src/content.config.ts`에 스키마 정의됨):
```yaml
series: "프로젝트 또는 시리즈명"
seriesOrder: 1 # 생략 시 date 오름차순 정렬
```
- 같은 `series` 문자열을 가진 포스트들이 자동으로 묶이며, 글 상단에 접기/펼치기 시리즈 박스(`현재 순서 / 전체 개수`)가 표시됩니다.

### 6.3 Docs 리프 문서 (`src/content/docs/docs/<subcat>/.../<slug>.md`)
```yaml
---
title: "1. 사용자 수에 따른 규모 확장성"
date: 2026-06-03
lastUpdated: 2026-06-03
tags: [Large-Scale System]
description: "문서의 핵심 주제를 1~2문장으로 요약한다."
---
```
- `lastUpdated`는 홈 `Recently Updated · Docs` 정렬과 `sitemap`의 `<lastmod>` 생성에 사용됩니다.
- 개별 Docs 문서에서는 **우측 목차(TOC)와 하단 Giscus 댓글이 자동으로 활성화**됩니다. (`tableOfContents: false`를 넣지 마세요.)

### 6.4 Docs 서브카테고리 · 폴더 인덱스 (`src/content/docs/docs/<subcat>/index.mdx`)
```mdx
---
title: Spring
tags: [Spring]
description: "서브카테고리 설명 (Docs 메인 카드와 서브카테고리 상단 리드에 노출)"
tableOfContents: false
---

import SubcategoryPage from "../../../../components/SubcategoryPage.astro";

<SubcategoryPage subcategory="spring" />
```
- 인덱스 페이지(`docs/index.mdx`, `docs/<subcat>/index.mdx`, 중첩 폴더 `index.mdx`)에는 반드시 **`tableOfContents: false`**를 지정합니다.
- 인덱스 페이지에는 Giscus 댓글과 하단 문서 태그가 자동으로 숨겨집니다(`Footer.astro`).

---

## 7. 제목 & 파일명 컨벤션

- **파일명 / 폴더명**: 영문 소문자 `kebab-case` 사용 (예: `jpa-persistence-context.md`, `design-rate-limiter.md`). 공백·한글 파일명 지양.
- **제목 내 인라인 코드**: `PageTitle.astro`가 제목의 `` `code` ``를 자동으로 `<code>`로 변환하므로 어노테이션·키워드 강조에 활용 가능 (예: `` "`@Transactional` 동작 원리" ``).
- **순서가 있는 Docs**: 챕터/강의 순서가 명확한 경우 `"1. ..."`, `"3. ..."` 접두사를 일관되게 유지합니다.
- **Blog 테스트 문서**: 임시 테스트 문서는 `[테스트]` 접두사를 붙여 구분하며, 배포 전 정리 대상임을 명시합니다.

---

## 8. 태그 규칙 (Blog Tag & Docs Tag)

모든 태그 색상은 [src/data/tagColors.ts](src/data/tagColors.ts)의 `TAG_HUES`에서 관리합니다.

- **Blog 주요 태그 (`CATEGORY_ORDER` 우선 정렬)**:
  - `AI-Assisted Development`, `Java`, `Spring & JPA`, `MySQL`
  - 그 외 `TAG_HUES` 등록 태그: `Redis`, `Kafka`, `Docker`, `Network`, `OOP`, `Secure`, `Test`, `Gradle`, `DDD`, `ELK`, `Performance Engineering`, `Payment Platform Project` 등
- **Docs 주요 태그**:
  - `DOCS_GROUPS`의 주제명과 일치시키는 것을 권장 (`Java`, `Spring`, `JPA`, `Large-Scale System`, `MySQL`, `Oracle`, `Redis`, `Network`, `Operating System`, `Computer Architecture`, `Test`, `AI-Assisted Development`, `Setting`)
- **규칙**:
  - **첫 번째 태그(`tags[0]`)**가 홈/목록의 대표 색상 점 및 배지로 사용됩니다.
  - 새 태그를 추가할 때 특정 색상을 고정하려면 `src/data/tagColors.ts`의 `TAG_HUES`에 `0~360` Hue 값을 추가합니다(미등록 시 문자열 해시 기반 자동 색상 적용).
  - 대소문자와 띄어쓰기를 정확히 일치시켜 중복 태그가 생기지 않도록 합니다.

---

## 9. 내부 링크 & 미디어 형식

- **내부 링크**: 항상 루트 기준 절대 경로 + **후행 슬래시(`/`)** 사용
  - ✅ `/docs/spring/jpa-persistence-context/`
  - ✅ `/blog/test-spring-jpa-n-plus-one/`
  - ❌ `../spring/jpa-persistence-context.md`, `/docs/spring` (슬래시 누락)
- **로컬 이미지 크기/정렬**: `rehype-image-attrs` 문법 사용
  - `![설명](./images/diagram.png){width=70% align=center}`
- **HTML 다이어그램 인클루드**: `remark-include-html` 문법 사용
  - `<include-html src="./diagram/dns-web-routing.html" />`
- **Mermaid 다이어그램**: 일반 펜스 코드 블록 `` ```mermaid `` 사용

---

## 10. 콘텐츠 작성 기준

- **언어**: 한국어 기본, 기술 용어는 원어 병기 또는 널리 쓰이는 영문 표기 유지.
- **문체**: Docs는 간결한 설명체(`~한다`, `~이다`), Blog는 정중한 설명체(`~합니다`) 또는 일관된 문체 유지.
- **구조**:
  - `##`부터 시작하여 계층적 헤딩 사용(`#`은 `title`이 H1으로 렌더링되므로 본문에서 사용 금지).
  - 비교·정리는 Markdown 표, 흐름·아키텍처는 Mermaid 또는 HTML 다이어그램 적극 활용.
  - 코드 블록에는 반드시 언어 태그(`java`, `sql`, `yaml`, `ts` 등) 명시.
- **요약(`description`)**: 1~2문장으로 핵심 내용을 명확히 작성 (홈·목록 카드·메타 태그에 직접 노출).

---

## 11. 디자인 시스템 & UI 원칙

- **토큰 단일 소스**: 색상은 하드코딩하지 말고 `src/styles/tokens.css`의 `--t-*` (또는 `pages.css`의 `--color-*`) 변수를 사용합니다.
- **다크/라이트 동시 대응**: 다크 모드가 기본이며, `[data-theme="light"]`에서도 대비와 가독성이 유지되어야 합니다.
- **미니멀 톤 유지**:
  - 과한 외곽 박스, 두꺼운 진한 보라색 세로 바, 불필요한 `bold` 남용을 피합니다.
  - 호버 피드백은 은은한 배경(`var(--t-accent-glow)`)과 텍스트/테두리 전환 위주로 처리합니다.
- **헤더 일관성**: `PageLayout.astro`와 Starlight `custom.css`의 헤더 높이(`4rem` / 모바일 `3.5rem`), 좌우 패딩(`1.5rem` / `1rem`), 3컬럼 그리드(좌 로고 · 중앙 검색 · 우 메뉴+테마)를 항상 동기화합니다.

---

## 12. 화면 검증 범위 & 체크리스트

UI·레이아웃·설정·콘텐츠 구조 변경 후에는 반드시 아래를 검증합니다.

1. **빌드 검증**: `npm run build` 실행하여 TypeScript·Astro·Pagefind 인덱싱 에러가 0건인지 확인
2. **페이지별 확인**:
   - `/` (Home): Hero + Snapshot 수치, Blog/Docs 각 3건 좌우 2컬럼, 다크/라이트
   - `/blog/` & `/blog/<slug>/`: 태그 필터, 시리즈 박스(`N / M`, 펼치기, 현재 글 하이라이트), 상세 페이지 TOC & Giscus
   - `/docs/`, `/docs/<subcat>/`, `/docs/<subcat>/.../<doc>/`: 좌측 트리(대주제 non-bold, 주제 점/개수/접기, 활성 상위 주제 bold), Breadcrumb, 한 줄 메타, TOC/Giscus 분기
   - `/about/` & `/about/study-log/`: 프로필, Skills, Stats, Study Log 카테고리 필터
3. **헤더 & 반응형**:
   - Home ↔ Blog ↔ Docs ↔ About 이동 시 로고·검색창·네비게이션·테마 토글 위치가 흔들리지 않는지 확인
   - 모바일(`< 50rem`)에서 햄버거 메뉴, 검색 버튼, 테마 토글이 겹치지 않는지 확인

---

## 13. 주요 원칙

- **단일 진실 소스 유지**: Docs 대주제/주제는 `src/data/docsGroups.ts`, 태그 색상은 `src/data/tagColors.ts`, 테마/색상 토큰은 `src/styles/tokens.css`, 학습 이력은 `src/data/studyLog.ts`에서만 관리합니다.
- **Starlight 오버라이드 최소화**: Starlight 코어 동작을 깨지 않도록 컴포넌트 오버라이드와 `custom.css` 범위를 명확히 유지합니다.
- **의존성 최소화**: 순수 CSS와 경량 스크립트로 해결 가능한 UI는 외부 라이브러리를 추가하지 않습니다.
- **커밋/푸시 원칙**: 사용자가 명시적으로 요청할 때만 커밋 및 푸시합니다.
