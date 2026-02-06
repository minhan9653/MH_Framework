# Architecture Rule

이 문서는 본 저장소에서 엄격히 준수해야 하는 Frontend 아키텍처 규칙을 정리합니다.
프로젝트 구조, Core 규칙, 프로젝트(services/apps) 규칙, API 규칙, 책임 분리 및 인덱스 규칙을 명확히 합니다.

모든 새 코드/샘플/페이지는 이 규칙을 우선 적용해야 하며, 규칙이 애매할 경우 우선적으로 이 규칙에 맞는 위치를 제안해야 합니다.

1) 전체 구조 규칙

```
src/
 ├─ Core/                       // 프레임워크 (공용)
 │   ├─ controls/               // Button, Input, Select 등 기본 UI
 │   ├─ layouts/                // DashboardLayout, PanelRow 등 레이아웃
 │   ├─ ui/                     // DataGrid, Modal 등 복합 UI
 │   └─ api-core/               // HTTP 통신 인프라 (axios/fetch wrapper)
 │
 ├─ projects/                   // 실제 프로젝트(업무) 단위
 │   ├─ projectA/
 │   │   ├─ pages/              // 라우팅 단위 Page
 │   │   ├─ panels/             // 기능 단위 UI (SearchPanel, GridPanel 등)
 │   │   ├─ hooks/              // 상태 및 비즈니스 로직
 │   │   ├─ apis/               // 도메인(API 명령) 단위 API 정의
 │   │   └─ types.ts            // 프로젝트 도메인 타입
 │   └─ ...
 │
 └─ samples/                    // 프레임워크 사용 예제 (데모)
```

2) Core 규칙 (절대 위반 금지)

- Core는 업무(도메인) 개념을 절대 알면 안 됩니다.
- Core에 프로젝트명·도메인명(예: Project, User, Order 등)을 사용하지 않습니다.
- Core는 UI 도구, 레이아웃, 통신 인프라만 제공합니다. 비즈니스 로직이나 도메인 API 엔드포인트 정의는 포함하지 않습니다.

허용되는 항목(예시):
- `Button`, `Input`, `Select`, `DataGrid` 같은 재사용 UI 컴포넌트
- `Panel`, `PanelRow`, `DashboardLayout` 같은 레이아웃
- `httpClient`, `apiExecutor`, 공통 인터셉터 같은 네트워크 유틸

금지된 항목(예시):
- `projects` 특정 타입/엔티티 정의
- 도메인 전용 API 엔드포인트
- 라우팅·인증·권한·서비스 레이어

3) Project 규칙

- 모든 실제 화면·기능은 `src/projects/{projectName}` 아래에 둡니다.
- UI 컴포넌트(패널, 그리드, 폼)는 `panels/`에 둡니다.
- 상태 관리와 비즈니스 로직은 `hooks/`에 둡니다.
- API 함수는 `apis/`에 도메인(명령) 기준으로 나눠 작성합니다. (예: `user.api.ts`, `order.api.ts`)
- `pages/`는 라우팅 단위로서 Panel을 조합하는 역할만 하며 비즈니스 로직을 가지지 않습니다.

4) API 규칙

- API는 페이지 기준이 아니라 도메인(명령) 기준으로 분리합니다.
- Page 컴포넌트에서 직접 API를 호출하지 않습니다.
- 모든 API 호출은 반드시 `hooks/` 내의 훅 또는 서비스 레이어를 통해 수행합니다.
- 네트워크 호출은 `Core/api-core`의 `httpClient`/`apiExecutor`를 사용해 표준화합니다.

5) Panel / Page / Hook 책임 분리

- Panel: 사용자 입력과 UI 렌더링을 담당합니다. (상태는 전달된 props로 제어)
- Hook: 상태, 비즈니스 로직, 유효성 검사 및 API 호출을 캡슐화합니다.
- Page: 여러 Panel을 배치하고 레이아웃을 구성하는 역할만 합니다. Page 내부에 비즈니스 로직을 두지 않습니다.

6) `index.ts` 규칙

- 외부에서 import 되는 폴더(예: `controls`, `navigation`, `projects/projectA/panels`)는 반드시 `index.ts`를 갖습니다.
- `index.ts`는 해당 폴더의 public API만 노출합니다. 내부 구현 파일은 직접 노출하지 않습니다.

7) 추가 지침

- 새로운 페이지/패널 추가 절차
  1. `projects/{projectName}/panels/{MyPanel}/index.ts` + 컴포넌트 파일 작성
  2. 상태·로직은 `projects/{projectName}/hooks/useMyPanel.ts`에 구현
  3. API 호출은 `projects/{projectName}/apis/*`에 도메인 기준으로 추가
  4. `pages/`에서는 패널을 조합만 하고, 훅에서 제공하는 값을 props로 넘김

- 코드리뷰 체크리스트(간단)
  - Core에 도메인 용어가 포함되어 있는가? (X)
  - API 호출이 Page가 아닌 Hook/Service에 위치하는가? (O)
  - index.ts를 통해서만 외부 노출하는가? (O)

8) 규칙 위반 시 처리

- Core 레이어에 도메인 코드가 발견되면 즉시 리팩터링을 요구합니다.
- 프로젝트 구조를 벗어난 파일은 리뷰에서 거부 사유로 기록합니다.

---

이 파일은 저장소의 공식 규칙 문서로 간주되며, 앞으로 생성되는 모든 코드와 샘플은 위 규칙을 우선 적용해야 합니다.
