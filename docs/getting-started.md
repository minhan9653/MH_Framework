# 시작하기 (Getting Started)

## 1. 설치

```bash
git clone <repo-url>
cd MH_Framework
npm install
```

## 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열면 **Playground** 화면이 나타납니다.  
상단 네비게이션 바에서 데모를 전환할 수 있습니다.

- **Grid + Panel 데모** — Sidebar / TabBar / DataGrid / Panel / Controls 조합
- **Layout 데모** — DashboardLayout / PanelRow / Panel 기본 레이아웃

## 3. 테스트 실행

```bash
# 전체 테스트 1회 실행
npm run test

# 변경 감지 모드
npm run test:watch

# 타입 체크
npm run typecheck
```

## 4. 빌드

```bash
npm run build
# dist/ 폴더에 빌드 결과물이 생성됩니다.

npm run preview
# 빌드 결과물을 로컬에서 미리 볼 수 있습니다.
```

---

## 새 샘플 추가하기

`src/samples/` 아래에 폴더를 만들고 아래 파일 구조를 따르세요.

```
src/samples/my-sample/
├── MyShell.tsx          # 레이아웃/네비게이션 배치 (무상태)
├── MyPage.tsx           # Hook + Core 컴포넌트 조합
├── useMySample.ts       # 상태, 비즈니스 로직, API 호출
├── mySample.data.ts     # 정적/목 데이터
├── types.ts             # 샘플 전용 타입 (도메인 타입)
└── index.ts             # 외부 노출 API
```

새 샘플을 Playground에 추가하려면 `src/App.tsx`의 `DEMOS` 배열에 항목을 추가하세요.

```tsx
const DEMOS = [
  // 기존 데모들...
  {
    id: 'my-sample',
    label: '내 샘플',
    description: '설명',
    component: MyShell,
  },
];
```

---

## 새 프로젝트에서 Core 사용하기

```tsx
// Core 단일 진입점에서 가져오기
import {
  Panel,
  DashboardLayout,
  PanelRow,
  DataGrid,
  Button,
  TextInput,
  ComboBox,
  Sidebar,
  TabBar,
  createApiExecutor,
  ApiError,
} from 'Core';
```

> **주의**: 내부 파일을 직접 import(`Core/controls/Button`)하는 것보다  
> 배럴 파일(`Core`)을 통해 import하는 것을 권장합니다.

---

## Alias 설정

`tsconfig.json`과 `vite.config.ts`에 아래 alias가 설정되어 있습니다.

| Alias | 실제 경로 |
|-------|----------|
| `Core` | `src/Core/` |
| `samples` | `src/samples/` |
| `projects` | `src/projects/` |

새 프로젝트 폴더(`src/projects/myProject`)를 만들면 `projects/myProject`로 import할 수 있습니다.
