# 로드맵 (Roadmap)

## 현재 버전: v0.1 (현재)

### 구현 완료

- Core/controls: Button, TextInput, ComboBox, Label
- Core/components: Panel
- Core/layouts: DashboardLayout, PanelRow
- Core/ui: DataGrid (정렬/리사이즈/편집/선택)
- Core/navigation: Sidebar (트리형), TabBar
- Core/api-core: httpClient, createApiExecutor, ApiError
- Core/index.ts: 단일 진입점 배럴 export
- Playground (App.tsx): 데모 네비게이션
- 기본 테스트 (Panel, Button, DashboardLayout, httpClient)
- 문서 (README, getting-started, components, api-core)

---

## v0.2 — 안정화 & 확장 (단기)

### Core 강화

- [ ] **Modal** 컴포넌트 추가 (Core/ui/Modal)
- [ ] **Toast / Notification** 시스템 (Core/ui/Toast)
- [ ] **Form 유틸** — 필드 유효성 검사 헬퍼 (Core/utils/form)
- [ ] **Spinner / Skeleton** 로딩 컴포넌트 (Core/ui/Spinner)
- [ ] DataGrid 페이지네이션 지원 (클라이언트/서버 모드)

### 테스트 강화

- [ ] DataGrid 테스트 (정렬, 편집, 선택)
- [ ] Sidebar / TabBar 테스트
- [ ] ComboBox 키보드 탐색 테스트
- [ ] api-core 통합 테스트 (실제 서버 없이 msw 사용 검토)

### 개발 경험 개선

- [ ] ESLint 설정 (import 방향, Core 규칙 위반 감지)
- [ ] Storybook 도입 — 컴포넌트 카탈로그/문서화
- [ ] CSS 변수 테마 시스템 정비 (다크 모드 지원 준비)

---

## v0.5 — 프레임워크 성숙 (중기)

### 아키텍처

- [ ] **projects/** 폴더에 실제 예제 프로젝트 1개 추가
  - 목표: Core만 사용해서 완성된 CRUD 화면 구현
- [ ] 라우팅 통합 가이드 (React Router v6 연동 예제)
- [ ] 전역 상태 관리 가이드 (Zustand 또는 Context 패턴)

### 패키지화 준비

- [ ] `tsconfig.build.json` 분리 (라이브러리 빌드용)
- [ ] Vite `lib` 모드로 Core 단독 빌드 스크립트
- [ ] `exports` 필드 정의 (package.json)
- [ ] 타입 선언 파일(`.d.ts`) 자동 생성

---

## v1.0 — 배포 가능한 라이브러리 (장기)

- [ ] npm 패키지 배포 (`@mh/core` 또는 유사한 이름)
- [ ] 버전 관리 정책 (Semantic Versioning)
- [ ] CHANGELOG.md 관리
- [ ] CI/CD 파이프라인 (GitHub Actions: test + typecheck + build)
- [ ] 컴포넌트 API 안정성 보장 (Breaking change 정책)
- [ ] 접근성 감사 (axe-core 통합)

---

## 참고: 지금 당장 하지 않는 것들

- **마이크로 프론트엔드** — 현 규모에서 과설계
- **서버 사이드 렌더링(SSR)** — 명시적 필요 없음
- **컴포넌트 라이브러리 대체** (MUI, Ant Design) — 방향이 다름. 이 프레임워크는 직접 소유하고 수정 가능한 코드를 목표로 함
- **모노레포 전환** — v0.5~v1.0 시점에 규모 보고 결정
