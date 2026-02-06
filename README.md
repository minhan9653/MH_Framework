## Core 디렉터리 설명서 (초보자용)

이 문서는 `Core/` 폴더에 있는 핵심 파일들의 역할을 초보자도 이해할 수 있게 설명합니다.
목표는 "이게 왜 있는지", "언제 쓰는지", "언제 쓰면 안 되는지"를 명확히 하는 것입니다.

---

### 목차
- Core란 무엇인가?
- `components` - `Panel`
- `layouts` - `DashboardLayout`, `PanelRow`
- `ui` - `DataGrid`
- `api-core` - `httpClient`, `apiExecutor`
- 전체 의존성 흐름
- 초보자를 위한 핵심 규칙 요약

---

## 1. Core란 무엇인가?

### Core의 목적
- 프로젝트에서 여러 군데 재사용되는 UI 틀(Panel, Layout 등), UI 위젯(DataGrid),
  그리고 API 호출 도구(api-core)를 모아놓은 장소입니다.
- 비유: 레고 세트에서 자주 쓰는 공통 블록들을 모아둔 상자입니다.

### 왜 프로젝트와 분리했는가
- 재사용성을 높이기 위해서입니다. 공통 코드가 한 곳에 모이면 유지보수와 수정이 쉬워집니다.
- 책임을 분리하기 위함입니다. Core는 "어떻게 보일지"와 "공통 호출 규칙"을 제공하고,
  페이지는 "언제, 무엇을" 요청할지 결정합니다.

### Core와 Project의 차이
- Core: 스타일/레이아웃/재사용 UI/공통 API 도구 — 상태나 페이지 로직을 직접 수행하지 않습니다.
- Project(페이지): 라우팅, 페이지별 데이터 로딩, 사용자 흐름, 비즈니스 로직을 담당합니다.

---

## 2. components (`Panel`)

### Panel이 무엇인지
- `Panel`은 제목(헤더), 본문, 푸터, 액션 영역을 갖는 '틀'입니다. 내부에 실제 내용을 넣어 사용합니다.
- 비유: 액자(프레임). 액자는 그림을 돋보이게 하지만 그림을 만들지는 않습니다.

### "화면"이 아니라 "틀"이라는 개념
- Panel은 콘텐츠의 컨테이너일 뿐, 콘텐츠(데이터 페칭, 비즈니스 로직)는 Panel 외부에서 담당해야 합니다.

### Panel이 하는 일 / 하지 않는 일
- 하는 일: 제목/액션/푸터 배치, 스크롤 처리, 기본 스타일과 접근성(ARIA) 제공.
- 하지 않는 일: 서버 요청, 라우팅, 페이지 전용 상태 관리.

### 올바른 사용 예제
```tsx
// Panel은 콘텐츠 컴포넌트를 감싸는 용도로 사용
<Panel title="사용자 목록" actions={<button>추가</button>}>
  <UserList users={users} />
</Panel>
```

### 잘못된 사용 예제
```tsx
// ❌ 권장하지 않음: Panel 내부에서 직접 API 호출을 처리하면 책임 분리가 깨집니다.
<Panel title="사용자 목록">
  { /* 여기서 fetch를 직접 호출하거나 라우팅 로직을 넣지 마세요 */ }
</Panel>
```

---

## 3. layouts

### Layout의 역할
- Layout은 페이지 수준의 배치(여백, 배경, 그리드)를 담당합니다. 여러 Panel을 정리하는 역할입니다.

### `DashboardLayout`의 책임
- 페이지 전체의 패딩과 배경을 제공하여 일관된 대시보드 모습을 만듭니다.
- 데이터 호출/로직은 포함하지 않습니다.

### `PanelRow`의 책임
- Panel들을 가로(열)로 배치하는 작은 유틸입니다. 미리 정의된 컬럼 비율(`1`, `2`, `1-2`, `2-1`)을 지원합니다.

### Layout이 Panel 내부를 건드리면 안 되는 이유
- Layout은 배치만 담당해야 재사용성이 유지됩니다. Layout이 내부 로직(데이터, 상태)을 바꾸면
  다른 곳에서 재사용하기 어려워집니다.

---

## 4. ui (`DataGrid`)

### DataGrid의 역할
- 표 형태 데이터를 보여주기 위한 재사용 가능한 컴포넌트입니다. 컬럼 정의, 리사이즈, 편집, 선택,
  클라이언트 정렬(샘플) 등을 수행합니다.

### Panel과의 관계
- DataGrid는 Panel의 '내용'으로 들어가는 컴포넌트입니다. Panel이 액자라면 DataGrid는 액자 안의 그림입니다.

### DataGrid가 독립 컴포넌트인 이유
- 여러 페이지에서 같은 동작(정렬, 편집 등)을 재사용하기 위함입니다.
- UI 책임(렌더링, 입력 처리)에만 집중하고 데이터의 출처는 모릅니다.

### DataGrid를 직접 Page에서 쓰지 않는 이유
- 직접 사용은 가능하지만, 스타일·공통 액션·로딩 표시를 위해 Panel 안에 넣어 사용하는 것을 권장합니다.

---

## 5. api-core

### api-core의 목적
- 네트워크 호출을 표준화(`httpClient`)하고 API 정의와 실행을 분리(`apiExecutor`)합니다.
- 에러 형태(ApiError)를 통일하여 호출부에서 일관되게 처리할 수 있게 합니다.

### UI / Page가 API를 직접 호출하면 안 되는 이유
- 중복 코드와 유지보수 비용 증가, 테스트/모킹의 어려움이 발생합니다.

### `apiExecutor`의 역할
- `ApiDefinition`(method, url 등)을 받아 URL 토큰 치환, 쿼리 직렬화 등을 처리하고 실제 HTTP를 수행합니다.

### api 정의 파일과 실행 로직의 분리
- 정의 파일: 어떤 엔드포인트가 있는지 선언만 합니다. (예: `sample.api.ts`)
- 실행기: 정의를 실제 호출로 변환하여 요청을 보내고 응답을 반환합니다.

```ts
// 사용 예
const exec = createApiExecutor({ baseUrl: '/api' });
const users = await exec(SampleApi.getUsers, { page: 1 });
```

---

## 6. 전체 의존성 흐름

권장 흐름:

```
Page → Panel → UI Component(DataGrid 등) → api-core
```

- Page: 언제 데이터를 요청할지 결정(예: 마운트 시, 버튼 클릭)
- Panel: UI 틀(제목/액션/레이아웃)
- UI Component: 데이터 표시와 로컬 입력 처리
- api-core: 요청 표준화 및 실제 HTTP 호출

역방향 의존성(아래에서 위로 import 하는 것)은 결합도를 높여 유지보수를 어렵게 만듭니다.

---

## 7. 초보자를 위한 핵심 규칙 요약

### Core에서 해도 되는 것
- 공통 UI 틀(Panel), 레이아웃, 독립 UI 컴포넌트(DataGrid), API 유틸(httpClient, apiExecutor)

### Core에서 하면 안 되는 것
- 페이지 전용 비즈니스 로직, 라우팅, 프로젝트 전역 상태 설정

### Project에서 해야 하는 것
- API 호출 시점 결정, 페이징/필터/정렬 같은 상위 로직, Core 조합으로 화면 구성

---

## 부록: 빠른 예시

```tsx
// Page 예시
function UsersPage(){
  const exec = createApiExecutor({ baseUrl: '/api' });
  return (
    <DashboardLayout>
      <PanelRow columns="2">
        <Panel title="사용자 목록">
          <UsersPanelContent execute={exec} />
        </Panel>
      </PanelRow>
    </DashboardLayout>
  );
}
```

```tsx
// Panel 내부의 실제 내용
function UsersPanelContent({ execute }){
  useEffect(()=>{ execute(SampleApi.getUsers).then(setUsers); }, []);
  return <DataGrid columns={cols} data={users} rowKey="id" />;
}
```

---

문서를 생성했습니다. 원하시면 예제 코드를 전체 파일로 추가하거나, 개발팀용 체크리스트(컨벤션)를 더해 드립니다.
프로젝트 설정 안내

현재 저장소에는 React/TypeScript 런타임과 타입 패키지가 설치되어 있지 않으면 TSX 파일에서 다음과 같은 오류가 발생합니다:
- 'react' 모듈 또는 해당 형식 선언을 찾을 수 없습니다.
- 'react/jsx-runtime' 모듈이 없습니다.

해결 방법 (npm 사용 예):

```bash
# 런타임
npm install react react-dom

# 개발용 타입 및 TypeScript
npm install -D typescript @types/react @types/react-dom
```

또는 yarn/pnpm 사용:

```bash
yarn add react react-dom
yarn add -D typescript @types/react @types/react-dom
```

추가로 이미 `tsconfig.json` 파일을 프로젝트 루트에 추가했습니다. 설치 후 에디터/타입체커를 재시작하면 오류가 사라질 가능성이 큽니다.

필요하시면 `package.json`을 생성하고 샘플 `index.tsx` 실행 환경까지 구성해 드리겠습니다.
