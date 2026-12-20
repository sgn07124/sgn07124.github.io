# 콘텐츠 작성 및 관리 가이드 (`vlow.log`)

이 문서는 **vlow.log**에 새 문서(Docs), 블로그 포스트(Blog), 시리즈, 좌측 사이드바 주제, 태그, 학습 이력(Study Log)을 추가·수정할 때 바로 참고할 수 있는 실무 가이드입니다.

---

## 목차

1. [전체 콘텐츠 구조 한눈에 보기](#1-전체-콘텐츠-구조-한눈에-보기)
2. [Docs 문서 추가 · 수정하기](#2-docs-문서-추가--수정하기)
3. [좌측 패널(사이드바)에 새 대주제 · 주제 · 하위 폴더 추가하기](#3-좌측-패널사이드바에-새-대주제--주제--하위-폴더-추가하기)
4. [Blog 포스트 & 시리즈 추가 · 수정하기](#4-blog-포스트--시리즈-추가--수정하기)
5. [태그 & 색상 관리하기](#5-태그--색상-관리하기)
6. [Study Log 이력 추가 · 수정하기](#6-study-log-이력-추가--수정하기)
7. [마크다운 확장 문법 (이미지 크기 · HTML 다이어그램 · Mermaid)](#7-마크다운-확장-문법-이미지-크기--html-다이어그램--mermaid)
8. [자주 하는 실수 & 배포 전 체크리스트](#8-자주-하는-실수--배포-전-체크리스트)

---

## 1. 전체 콘텐츠 구조 한눈에 보기

| 영역 | 파일 위치 | 연동 설정 파일 |
| :--- | :--- | :--- |
| **Docs 문서** | `src/content/docs/docs/<주제>/<문서>.md` | `src/data/docsGroups.ts`, `src/data/docsSections.ts`, `src/data/tagColors.ts` |
| **Blog 포스트** | `src/content/docs/blog/<슬러그>.md` | `src/data/tagColors.ts` (시리즈는 frontmatter `series`로 자동 묶임) |
| **Study Log** | `src/data/studyLog.ts` | `src/pages/about/study-log/index.astro` |
| **프로필(About)** | `src/pages/about/index.astro` | — |

---

## 2. Docs 문서 추가 · 수정하기

### 2.1 기존 주제에 새 문서 추가
1. `src/content/docs/docs/<주제>/` 아래에 `kebab-case` 파일명으로 `.md` 파일을 생성합니다.
   - 예: `src/content/docs/docs/spring/spring-tx-propagation.md`
   - 생성되는 URL: `/docs/spring/spring-tx-propagation/`
2. 아래 양식으로 frontmatter를 작성합니다.

```markdown
---
title: "트랜잭션 전파(`@Transactional`) 동작 원리"
date: 2026-12-21
lastUpdated: 2026-12-21
tags: [Spring]
description: "Spring 트랜잭션 전파 옵션별 동작 방식과 내부 호출 시 주의점을 정리한다."
---

## 1. 트랜잭션 전파란?

본문은 `##`부터 시작합니다. (`#`은 `title`이 H1으로 자동 렌더링됩니다.)
```

> **참고**
> - `lastUpdated`: 홈 화면 `Recently Updated · Docs` 정렬 및 사이트맵(`sitemap`) 갱신일에 반영됩니다.
> - 문서를 수정할 때는 `lastUpdated` 날짜를 오늘 날짜로 함께 업데이트하세요.
> - 개별 문서에는 **우측 목차(TOC)**와 **하단 태그 · Giscus 댓글**이 자동으로 표시됩니다.

### 2.2 서브카테고리 내 섹션 순서 지정 (`src/data/docsSections.ts`)
`/docs/spring/` 같은 서브카테고리 페이지에서 문서를 섹션별로 묶어 보여주고 싶다면 `src/data/docsSections.ts`에 파일명(확장자 제외 slug)을 추가합니다.

```ts
// src/data/docsSections.ts
spring: [
  {
    label: 'JPA Basic',
    slugs: ['jpa-introduce', 'jpa-persistence-context'],
  },
  // 여기에 새 섹션이나 slug 추가
],
```
- `docsSections.ts`에 등록되지 않은 문서는 자동으로 하단 `기타` 섹션에 알파벳순으로 표시됩니다.

---

## 3. 좌측 패널(사이드바)에 새 대주제 · 주제 · 하위 폴더 추가하기

Docs 메인(`/docs/`)과 좌측 사이드바(`DocsSidebarTree.astro`)는 모두 **`src/data/docsGroups.ts`**를 단일 기준으로 읽습니다.

> **핵심 원리**: `docsGroups.ts`에 등록했더라도 해당 주제 폴더 안에 **실제 리프 문서(`.md`)가 1개 이상** 있어야 Docs 메인과 좌측 사이드바에 노출됩니다.

### 3.1 새 주제(서브카테고리) 추가 절차 (예: `kafka` 추가)

1. **`src/data/docsGroups.ts`에 주제 등록**
   ```ts
   {
     label: 'System Architecture', // 기존 대주제에 추가하거나 새 대주제 생성
     items: [
       { key: 'large-scale-system', label: 'Large-Scale System' },
       { key: 'kafka', label: 'Kafka' }, // ← 추가
     ],
   },
   ```
2. **서브카테고리 인덱스 파일 생성**: `src/content/docs/docs/kafka/index.mdx`
   ```mdx
   ---
   title: Kafka
   tags: [Kafka]
   description: "Apache Kafka의 브로커, 파티션, 컨슈머 그룹과 메시지 처리 전략을 정리한다."
   tableOfContents: false
   ---

   import SubcategoryPage from "../../../../components/SubcategoryPage.astro";

   <SubcategoryPage subcategory="kafka" />
   ```
   - `tableOfContents: false`를 반드시 넣어야 인덱스 페이지 우측 목차가 숨겨집니다.
   - `description`은 `/docs/` 메인 카드와 `/docs/kafka/` 상단 소개글에 그대로 노출됩니다.
3. **첫 번째 리프 문서 생성**: `src/content/docs/docs/kafka/broker-and-partition.md`
4. **(선택) 태그 색상 등록**: `src/data/tagColors.ts`의 `TAG_HUES`에 `'Kafka': 310`처럼 원하는 색상(HSL Hue `0~360`)이 있는지 확인·추가합니다.

### 3.2 주제 안에 중첩 하위 폴더 추가 (예: `docs/large-scale-system/system-design-interview/`)
별도 설정 파일 수정 없이 폴더를 만들고 안에 문서를 넣으면 좌측 사이드바(`SidebarNode.astro`)가 **재귀적으로 자동 인식**해 접기/펼치기 폴더로 표시합니다.

1. 폴더 생성: `src/content/docs/docs/<주제>/<하위폴더>/`
2. (선택) 폴더 설명 페이지 생성: `src/content/docs/docs/<주제>/<하위폴더>/index.mdx`
   - 반드시 `tableOfContents: false` 추가
   - `index.mdx`의 `title`이 좌측 사이드바 폴더명으로 표시되며 클릭 시 해당 페이지로 이동합니다.
3. 하위 문서(`.md`)를 그 폴더 안에 추가합니다.

---

## 4. Blog 포스트 & 시리즈 추가 · 수정하기

### 4.1 일반 블로그 포스트 작성
`src/content/docs/blog/<slug>.md` 파일을 생성합니다.

```markdown
---
title: "Redis 캐시 스탬피드(Cache Stampede) 원인과 대응 전략"
description: "인기 키 만료 시 동시에 DB 부하가 몰리는 캐시 스탬피드 현상과 대응 패턴을 정리합니다."
date: 2026-12-21
lastUpdated: 2026-12-21
authors: vlow
tags:
  - Redis
---

## 1. 문제 배경

...
```
- `date`: 필수 (홈 최신 글, `/blog/` 최신순 정렬, 상세 페이지 작성일 표시 기준)
- `tags[0]`: 목록에서 대표 색상 점으로 사용됩니다.

### 4.2 시리즈 포스트 작성
같은 프로젝트나 연재 글로 묶고 싶을 때는 frontmatter에 **`series`**와 **`seriesOrder`**만 추가하면 됩니다.

```yaml
---
title: "결제 시스템 동시성 제어 개선기"
description: "재고 차감 동시성 이슈를 분산 락으로 해결한 과정을 정리합니다."
date: 2026-12-21
lastUpdated: 2026-12-21
authors: vlow
series: "결제 플랫폼 개선 프로젝트"
seriesOrder: 1
tags:
  - Spring & JPA
  - Redis
---
```
- **자동 묶임**: `series` 값이 동일한 모든 블로그 포스트가 하나의 시리즈로 자동 연결됩니다.
- **정렬 순서**: `seriesOrder` 오름차순 → (미지정 시) `date` 오름차순 → 제목순.
- **화면 표시**:
  - 글 상세 페이지 작성일·작성자 바로 아래에 접기/펼치기 시리즈 박스(`시리즈 [시리즈명] | 1 / N`)가 표시됩니다.
  - `/blog/` 목록에도 `시리즈 · [시리즈명]` 라벨이 표시됩니다.
- **초안 숨김**: 작성 중인 글은 frontmatter에 `draft: true`를 넣으면 홈·목록·시리즈에서 모두 제외됩니다.

---

## 5. 태그 & 색상 관리하기

태그 색상과 정렬 우선순위는 **`src/data/tagColors.ts`** 한 곳에서 관리합니다.

```ts
// src/data/tagColors.ts
export const TAG_HUES: Record<string, number> = {
  'Java': 25,           // 주황
  'Spring': 125,        // 연두
  'Spring & JPA': 125,  // 연두
  'MySQL': 225,         // 파랑
  'Redis': 0,           // 빨강
  'Large-Scale System': 245, // 보라
  // ... 새 태그: 0 ~ 360 사이 HSL Hue 값 지정
};

// /blog/ 상단 태그 필터의 앞쪽 노출 순서
export const CATEGORY_ORDER: string[] = [
  'AI-Assisted Development',
  'Java',
  'Spring & JPA',
  'MySQL',
];
```
- `TAG_HUES`에 없는 태그도 에러 없이 문자열 해시로 일관된 색상이 자동 부여됩니다.
- **주의**: `'Spring'`과 `'spring'`은 별개 태그로 취급되므로 대소문자와 띄어쓰기를 통일하세요.

---

## 6. Study Log 이력 추가 · 수정하기

`/about/study-log/` 페이지의 내용은 **`src/data/studyLog.ts`** 배열을 수정하면 바로 반영됩니다.

```ts
// src/data/studyLog.ts
{
  title: "도서 / 강의 / 프로젝트 / 스터디 제목",
  category: "도서",               // "도서" | "강의" | "프로젝트" | "스터디"
  period: "2026.05 ~ 진행 중",    // 자유 형식 기간 문자열
  status: "진행 중",              // "진행 중" | "완료"
  summary: "핵심 학습 내용 1~2문장 요약",
  highlights: [                   // (선택) 주요 내용 bullet 목록
    "핵심 내용 1",
    "핵심 내용 2",
  ],
  tags: ["Spring", "JPA"],        // (선택) 기술 태그
  link: {                         // (선택) 관련 Docs/Blog 또는 GitHub 링크
    label: "정리 문서 보기",
    href: "/docs/spring/",
  },
}
```
- 배열의 **맨 위**에 추가할수록 타임라인 최상단에 표시됩니다.

---

## 7. 마크다운 확장 문법 (이미지 크기 · HTML 다이어그램 · Mermaid)

### 7.1 이미지 크기 및 정렬 (`rehype-image-attrs`)
이미지 바로 뒤에 `{width=... align=...}` 속성을 붙입니다.
```markdown
![아키텍처](./images/arch.png){width=75% align=center}
```
- 지원 속성: `width`, `height`, `align` (`left` | `center` | `right`)

### 7.2 외부 HTML 다이어그램 삽입 (`remark-include-html`)
```markdown
<include-html src="./diagram/dns-web-routing.html" />
```
- `./` 또는 `../`로 시작하면 현재 `.md` 파일 기준 상대 경로, 그 외에는 프로젝트 루트 기준입니다.

### 7.3 Mermaid 다이어그램 (`astro-mermaid`)
````markdown
```mermaid
flowchart LR
  Client --> API --> DB
```
````

### 7.4 내부 링크 작성 규칙
항상 루트 기준 절대 경로 + **후행 슬래시(`/`)**를 사용합니다.
```markdown
[JPA 영속성 컨텍스트](/docs/spring/jpa-persistence-context/)
[블로그 목록](/blog/)
```

---

## 8. 자주 하는 실수 & 배포 전 체크리스트

- **새 주제가 좌측 사이드바에 안 보일 때**:
  1. `src/data/docsGroups.ts`의 `key`와 실제 폴더명(`src/content/docs/docs/<key>/`)이 정확히 일치하는지 확인
  2. 해당 폴더 안에 `index.mdx` 외에 **실제 문서(`.md`)가 최소 1개 이상** 있는지 확인 (`draft: true` 제외)
- **인덱스 페이지에 우측 목차가 보일 때**: 해당 `index.mdx` frontmatter에 `tableOfContents: false`가 있는지 확인
- **검색 기능이 `npm run dev`에서 안 될 때**: Pagefind 인덱스는 프로덕션 빌드 시 생성되므로 `npm run build && npm run preview`로 확인

```bash
# 배포 전 최종 검증
npm run build
npm run preview
```
