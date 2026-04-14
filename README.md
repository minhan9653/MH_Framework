# MH Framework

재사용 가능한 React + TypeScript 기반 UI 프레임워크입니다.  
`Core` 레이어가 도메인 중립적인 UI 도구를 제공하고, `samples`가 사용 패턴을 보여줍니다.

---

## 이 저장소가 무엇인가?

MH Framework는 사내 또는 개인 프로젝트에서 반복적으로 사용하는 UI 구성요소와 네트워크 추상화를 표준화한 프레임워크입니다.  
단순 "샘플 앱"이 아니라 **실제 프로젝트에서 가져다 쓸 수 있는 Core 라이브러리 저장소**를 목표로 합니다.

### 어떤 문제를 해결하려는가?

- 매 프로젝트마다 Button, Input, DataGrid를 다시 만드는 중복 작업
- 페이지마다 `fetch`를 직접 쓰면서 발생하는 오류 처리 불일치
- 레이아웃(Panel, DashboardLayout)의 파편화

---

## 폴더 구조

```
MH_Framework/
├── src/
│   ├── Core/                  # 프레임워크 코어 (도메인 중립)
│   │   ├── controls/          # 원자 컴포넌트 (Button, TextInput, ComboBox, Label)
│   │   ├── components/        # 컨테이너 컴포넌트 (Panel)
│   │   ├── layouts/           # 레이아웃 (DashboardLayout, PanelRow)
│   │   ├── ui/                # 복합 위젯 (DataGrid)
│   │   ├── navigation/        # 네비게이션 (Sidebar, TabBar)
│   │   ├── api-core/          # HTTP 추상화 (httpClient, apiExecutor, ApiError)
│   │   └── index.ts           # Core 공개 API 단일 진입점
│   │
│   ├── samples/               # Core 사용 예제 (데모/플레이그라운드)
│   │   ├── grid-panel-sample/ # DataGrid + Panel + Sidebar + TabBar 조합 예제
│   │   └── page-sample/       # 레이아웃 전용 예제 + API 정의 샘플
│   │
│   ├── __tests__/             # 단위 테스트
│   ├── App.tsx                # Playground 진입점 (샘플 네비게이션)
│   ├── main.tsx               # React 앱 마운트
│   └── test-setup.ts          # 테스트 전역 설정
│
├── docs/                      # 상세 문서
│   ├── getting-started.md
│   ├── components.md
│   ├── api-core.md
│   └── roadmap.md
│
├── ARCHITECTURE.md            # 아키텍처 개요
├── Architecture Rule.md       # 아키텍처 규칙 (엄격한 가이드라인)
├── vitest.config.ts
├── vite.config.ts
└── tsconfig.json
```

---

## 계층 역할

| 계층 | 위치 | 역할 |
|------|------|------|
| **controls** | `Core/controls/` | 원자 UI: Button, TextInput, ComboBox, Label |
| **components** | `Core/components/` | 컨테이너: Panel (제목/액션/푸터/바디) |
| **layouts** | `Core/layouts/` | 배치 프리미티브: DashboardLayout, PanelRow |
| **ui** | `Core/ui/` | 복합 위젯: DataGrid (정렬/편집/선택/리사이즈) |
| **navigation** | `Core/navigation/` | Sidebar (트리), TabBar (탭 관리) |
| **api-core** | `Core/api-core/` | HTTP 추상화: httpClient, createApiExecutor |
| **samples** | `src/samples/` | Core 사용 패턴 데모 (비즈니스 로직 없음) |

---

## 빠른 시작

```bash
# 의존성 설치
npm install

# 개발 서버 시작 (Playground 열기)
npm run dev

# 빌드
npm run build

# 타입 체크
npm run typecheck

# 테스트
npm run test
```

---

## Core 사용 예제

```tsx
// 단일 import 경로로 Core 전체 사용
import { Panel, DashboardLayout, PanelRow, DataGrid, Button, createApiExecutor } from 'Core';

// API 실행기 생성
const exec = createApiExecutor({ baseUrl: '/api' });

// 화면 조합
function UsersPage() {
  return (
    <DashboardLayout>
      <PanelRow columns="1-2">
        <Panel title="필터" actions={<Button size="sm">초기화</Button>}>
          {/* 필터 컨트롤 */}
        </Panel>
        <Panel title="사용자 목록">
          <DataGrid columns={columns} data={rows} rowKey="id" />
        </Panel>
      </PanelRow>
    </DashboardLayout>
  );
}
```

---

## 핵심 원칙

1. **Core는 도메인 중립** — `User`, `Order` 같은 비즈니스 개념을 Core에 두지 않습니다.
2. **단방향 의존성** — `Page → Panel → UI → api-core` 방향만 허용됩니다.
3. **index.ts 규칙** — 외부에 노출하는 폴더는 반드시 `index.ts`를 가집니다.
4. **비즈니스 로직은 Hook에** — Page는 배치, Hook은 상태/로직, API는 api-core를 통해서만.

자세한 규칙은 [Architecture Rule.md](Architecture%20Rule.md)를 참고하세요.

---

## 문서

- [아키텍처 개요](ARCHITECTURE.md)
- [아키텍처 규칙](Architecture%20Rule.md)
- [시작하기](docs/getting-started.md)
- [컴포넌트 가이드](docs/components.md)
- [API Core 가이드](docs/api-core.md)
- [로드맵](docs/roadmap.md)
