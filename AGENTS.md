# AGENTS.md — Universal AI Agent Guide for `vlow.log`

이 저장소는 **vlow.log** (Astro 6 + Starlight 기반 개인 기술 블로그 · 백엔드/CS Docs · 프로필 & Study Log)입니다.
상세한 전체 지침은 [GEMINI.md](./GEMINI.md)를 단일 기준으로 삼으며, 본 문서는 모든 AI 코딩 에이전트(Claude Code, Codex, Cursor, Gemini 등)가 즉시 참고할 수 있는 핵심 요약입니다.

---

## Quick Reference

- **전체 AI 지침 (Canonical)**: [GEMINI.md](./GEMINI.md)
- **문서 작성·관리 가이드**: [docs-guide/CONTENT_GUIDE.md](./docs-guide/CONTENT_GUIDE.md)
- **프로젝트 소개 & 실행**: [README.md](./README.md)

## Commands

```bash
npm install        # 의존성 설치
npm run dev        # 로컬 개발 서버 (http://localhost:4321)
npm run build      # 프로덕션 정적 빌드 + Pagefind 검색 인덱스 생성 (./dist/)
npm run preview    # 프로덕션 빌드 로컬 미리보기 (검색 기능 테스트 포함)
```

## Architecture Snapshot

- **이중 셸 + 통일 헤더**:
  - `PageLayout.astro`: `/`, `/about/`, `/about/study-log/`
  - Starlight: `/blog/**`, `/docs/**`
  - 두 셸 모두 **풀폭 3컬럼 헤더**(좌 `vlow.log` · 중앙 Pagefind 검색창 · 우 `Home Blog Docs About GitHub` + `ThemeSelect.astro`)와 `src/styles/tokens.css` 디자인 토큰을 공유합니다.
- **단일 데이터 소스**:
  - Docs 대주제/주제 및 좌측 사이드바: `src/data/docsGroups.ts` + `src/components/DocsSidebarTree.astro`
  - 서브카테고리 섹션 순서: `src/data/docsSections.ts`
  - 태그 색상(`TAG_HUES`) & 정렬(`CATEGORY_ORDER`): `src/data/tagColors.ts`
  - Study Log 이력: `src/data/studyLog.ts`

## Core Rules

1. **Frontmatter**:
   - Blog 포스트: `title`, `description`, `date`, `lastUpdated`, `authors: vlow`, `tags` 필수. 시리즈는 `series`, `seriesOrder` 추가.
   - Docs 리프 문서: `title`, `date`, `lastUpdated`, `tags`, `description` 작성. (`tableOfContents: false` 금지 — 리프 문서는 우측 TOC와 Giscus 활성화)
   - Docs 인덱스(`index.mdx`): 반드시 `tableOfContents: false` 지정.
2. **Links & Markdown**:
   - 내부 링크는 루트 기준 절대 경로 + 후행 슬래시(`/docs/.../`, `/blog/.../`).
   - 본문 헤딩은 `##`부터 사용(`#` 금지).
   - 커스텀 문법: `![alt](img.png){width=70% align=center}`, `<include-html src="./diagram/foo.html" />`, `` ```mermaid ``.
3. **UI & Design**:
   - 색상은 반드시 `src/styles/tokens.css` 변수 사용 (다크 기본 + `[data-theme="light"]` 동시 대응).
   - 미니멀 보더리스 톤 유지 (불필요한 박스 테두리, 진한 보라색 좌측 바, 과한 bold 지양).
4. **Verification**:
   - 변경 후 항상 `npm run build` 통과를 확인합니다.
   - TOC/Giscus 분기(인덱스 페이지 OFF, 리프 문서·블로그 글 ON)와 페이지 간 헤더 정렬 일관성을 유지합니다.
