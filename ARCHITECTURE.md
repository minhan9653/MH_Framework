# 아키텍처 개요

이 문서는 이 프로젝트의 전체 아키텍처, `Core` 프레임워크와 샘플 및 실제 애플리케이션 계층의 역할 분리를 설명합니다. 주요 참조 샘플은 `src/samples/grid-panel-sample` 입니다.

## 1. 핵심 철학

- 이 프로젝트는 재사용 가능한 React + TypeScript 기반 UI 프레임워크(`Core`)를 제공합니다.
- `Core`는 도메인-중립이며 절대 비즈니스 로직이나 애플리케이션 전용 동작을 포함해서는 안 됩니다.
- `samples`는 `Core`의 사용법을 보여주기 위한 예제와 템플릿이며, 실제 비즈니스 기능 구현이 목적이 아닙니다.

## 2. 계층별 개요

- Core
  - `controls`: 원자 컴포넌트(`Button`, `Label`, `TextInput`, `ComboBox` 등). 상태(값)는 부모가 제어하도록 설계.
  - `ui`: 복합 위젯(`DataGrid` 등). 렌더링/인터랙션 책임은 가지되 데이터 소싱 책임 없음.
  - `layouts`: 레이아웃 프리미티브(`DashboardLayout`, `PanelRow` 등).
  - `navigation`: `Sidebar`, `TabBar` 등 네비게이션 컴포넌트(컨트롤된 컴포넌트로 이벤트만 방출).
  - `api-core`: HTTP 추상화(`httpClient`, `apiExecutor`) — 네트워크 규약을 표준화.

- Samples
  - 목적: Core의 조합 방식과 패턴을 보여주는 샘플 코드(참고/템플릿).
  - 제약: 샘플은 mock 데이터 또는 시뮬레이션 API 호출을 포함할 수 있음(데모 목적). 응답 부재나 오류는 허용되고 로그로 표시됩니다.
  - 규칙: 샘플은 `Core` 내부를 변경하지 않고 `Core`를 소비해야 합니다.

- App (실제 애플리케이션)
  - 구조: `Shell`(앱 레이아웃) → `Pages`(화면 단위) → `Features/Services`(비즈니스 로직, API 호출).
  - 역할: App 레이어가 라우팅, 비즈니스 로직, 권한, 실제 API 상호작용을 구현합니다. `Core`는 UI 도구를 제공합니다.

## 3. 책임 분리 패턴: Structure / State / Composition

샘플에서는 다음 세 부분으로 책임을 분리합니다.

- Structure (Shell)
  - 레이아웃과 슬롯만 담당합니다.
  - 상태나 비즈니스 로직을 포함하지 않습니다.
  - 예: `src/samples/grid-panel-sample/SampleGridShell.tsx` — `Sidebar`, `TabBar`, 콘텐츠 슬롯을 배치.

- State / Data (Hooks / Services)
  - 상태 관리, 비동기 호출, 데이터 변환 등 모든 로직을 포함합니다.
  - UI 렌더링 코드(많은 JSX)는 포함하지 않는 것이 권장됩니다.
  - 예: `src/samples/grid-panel-sample/useSampleGrid.ts` — 그리드 행, 선택 상태, 탭 상태, API 호출(데모용).

- Composition (Page)
  - Hook이 제공하는 상태/핸들러와 `Core` 컴포넌트를 조합하여 화면을 구성합니다.
  - 예: `src/samples/grid-panel-sample/SampleGridPage.tsx` — 컨트롤과 `DataGrid`를 훅과 연결.

구체적 파일 역할 (grid-panel-sample):
- `SampleGridShell.tsx`: 전체 레이아웃/네비게이션 배치 (무상태 레이아웃 역할)
- `useSampleGrid.ts`: 상태와 비동기 로직 캡슐화(훅)
- `sampleGrid.data.ts`: 정적 샘플 데이터 및 상수
- `SampleGridPage.tsx`: 훅 + Core 컴포넌트를 조합하여 화면 구현

## 4. 데이터 및 API 흐름

- API 요청은 `Core/api-core`의 `httpClient` 또는 `apiExecutor`를 통해 표준화하여 전송해야 합니다.
- 샘플에서 API 요청을 보내는 것은 허용되나, 샘플의 목적은 데모/가시성 제공이므로 응답 부재 또는 오류가 발생할 수 있습니다. 샘플은 오류를 try/catch로 처리하고 로그를 남겨야 합니다.
- 핵심 규칙: `Core` 자체는 비즈니스 API 호출을 시작하지 않습니다. 네트워크 호출은 샘플 또는 App 레이어에서 수행합니다.

## 5. 네비게이션 및 레이아웃 패턴

- `Sidebar` (트리 기반)
  - 무제한 중첩 가능, 확장/접기 상태는 외부에서 관리.
  - `onSelect`, `onToggleExpand` 같은 이벤트만 방출.

- `TabBar`
  - 다중 탭 관리: 탭 선택, 개별 탭 닫기, 전체 닫기 등을 이벤트로 방출.

- 제어 원칙: 네비게이션 컴포넌트는 `controlled`로 동작합니다. 샘플/앱이 상태를 관리하고 이벤트를 받아 적절한 동작(탭 열기, 활성화 등)을 수행합니다.

## 6. 권장 프로젝트 구조 예시

```
src/
  Core/
    controls/
    ui/
    layouts/
    navigation/
    api-core/
  app/
    shell/
    pages/
    features/
  samples/
    grid-panel-sample/
      sampleGrid.data.ts
      useSampleGrid.ts
      SampleGridShell.tsx
      SampleGridPage.tsx
      index.ts
```

## 7. 가이드라인 및 규칙

- Core에서 절대 해서는 안 될 것
  - 페이지 전용 상태 또는 라우팅 로직을 Core에 넣지 말 것.
  - 도메인/비즈니스 모델 로직 또는 외부 서비스 종속성을 Core에 추가하지 말 것.

- Samples에서 허용되는 것
  - 데모용 mock 데이터, 샘플 API 호출(데모 목적), 로그를 통한 동작 가시화.
  - 새로운 샘플은 Core를 수정하지 않고 Core를 소비하는 방식으로 작성.

- 새로운 페이지/샘플 추가 방법
  1. 정적 데이터는 `*.data.ts`로 분리.
  2. 상태·비즈니스 로직은 `use*.ts` 훅으로 구현.
  3. UI 조립은 `Page.tsx`에서 수행.
  4. 레이아웃·쉘은 `Shell.tsx`로 분리.
  5. 네트워크는 항상 `Core/api-core`를 통해 호출.

## 8. 요약

- `Core`는 UI와 네트워크 유틸을 제공하는 도메인-중립 레이어입니다.
- `samples`는 Core 사용 패턴(Structure / State / Composition)을 보여주는 템플릿입니다.
- 실제 애플리케이션은 Core를 소비하여 Shell, Pages, Features/Services로 구성하고 비즈니스 로직과 API 호출을 App 레이어에 명확히 분리해야 합니다.

---

참고 파일:
- `src/Core/components/Panel.tsx`
- `src/Core/ui/DataGrid.tsx`
- `src/Core/layouts/DashboardLayout.tsx`
- `src/Core/navigation/Sidebar.tsx`
- `src/Core/navigation/TabBar.tsx`
- `src/Core/api-core/httpClient.ts`
- `src/samples/grid-panel-sample` (샘플 전체)
