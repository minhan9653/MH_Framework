# 컴포넌트 가이드

## 목차

- [controls — 원자 컴포넌트](#controls)
  - [Button](#button)
  - [TextInput](#textinput)
  - [ComboBox](#combobox)
  - [Label](#label)
- [components — 컨테이너](#components)
  - [Panel](#panel)
- [layouts — 배치 프리미티브](#layouts)
  - [DashboardLayout](#dashboardlayout)
  - [PanelRow](#panelrow)
- [ui — 복합 위젯](#ui)
  - [DataGrid](#datagrid)
- [navigation — 네비게이션](#navigation)
  - [Sidebar](#sidebar)
  - [TabBar](#tabbar)

---

## controls

원자 컴포넌트입니다. 상태(값)는 부모가 관리하고, 컨트롤은 이벤트만 방출합니다.

### Button

```tsx
import { Button } from 'Core';

// 기본 사용
<Button onClick={() => {}}>저장</Button>

// variant: 'primary' | 'secondary' | 'ghost'
<Button variant="secondary" size="sm">취소</Button>

// 로딩 상태
<Button loading>저장 중...</Button>

// 확인 다이얼로그 포함
<Button
  confirm={{ message: '삭제하시겠습니까?', confirmLabel: '삭제', cancelLabel: '취소' }}
  onClick={handleDelete}
>
  삭제
</Button>
```

| Prop | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | 버튼 스타일 |
| `size` | `'sm' \| 'md'` | `'md'` | 버튼 크기 |
| `loading` | `boolean` | `false` | 로딩 스피너 표시 + 비활성화 |
| `disabled` | `boolean` | `false` | 비활성화 |
| `confirm` | `{ message?, confirmLabel?, cancelLabel? }` | — | 확인 다이얼로그 |

---

### TextInput

```tsx
import { TextInput } from 'Core';

<TextInput
  value={text}
  onValueChange={(v) => setText(v)}
  placeholder="이름 입력"
  error={error}
  helperText="최대 40자"
  clearable
/>
```

| Prop | 타입 | 설명 |
|------|------|------|
| `value` | `string` | 현재 값 (controlled) |
| `onValueChange` | `(v: string) => void` | 값 변경 콜백 |
| `clearable` | `boolean` | 지우기 버튼 표시 (기본 true) |
| `error` | `string \| null` | 오류 메시지 표시 |
| `helperText` | `string \| null` | 도움말 텍스트 |

---

### ComboBox

```tsx
import { ComboBox } from 'Core';

const items = [
  { id: 'active', label: 'Active' },
  { id: 'inactive', label: 'Inactive' },
];

<ComboBox
  items={items}
  valueKey="id"
  labelKey="label"
  value={selectedId}
  onChange={(v) => setSelectedId(v)}
  placeholder="선택하세요"
  search
  clearable
/>
```

- 키보드 탐색 지원 (화살표/Enter/Escape)
- `search={true}` 시 필터링 가능

---

### Label

```tsx
import { Label } from 'Core';

<Label htmlFor="name-input" required tooltip="이름을 입력하세요">
  이름
</Label>
```

---

## components

### Panel

```tsx
import { Panel } from 'Core';

<Panel
  title="사용자 목록"
  actions={<Button size="sm">추가</Button>}
  footer={<span>총 10명</span>}
>
  {/* 내용 */}
</Panel>
```

**Panel이 하는 일**:
- 제목 / 액션 버튼 영역 / 푸터 배치
- 바디 영역의 스크롤 처리
- 접근성 (ARIA role="region")

**Panel이 하지 않는 일**:
- API 호출, 라우팅, 상태 관리 — 이는 Hook/Page에서 처리

---

## layouts

### DashboardLayout

```tsx
import { DashboardLayout } from 'Core';

<DashboardLayout>
  {/* Panel, PanelRow 조합 */}
</DashboardLayout>
```

페이지 전체의 여백과 배경을 일관되게 제공하는 최상위 컨테이너입니다.

---

### PanelRow

```tsx
import { PanelRow } from 'Core';

// 균등 2열
<PanelRow columns="2" gap={16}>
  <Panel title="A">...</Panel>
  <Panel title="B">...</Panel>
</PanelRow>

// 1:2 비율 2열
<PanelRow columns="1-2">
  <Panel title="필터">...</Panel>
  <Panel title="목록">...</Panel>
</PanelRow>
```

| `columns` 값 | 설명 |
|-------------|------|
| `'1'` | 단일 열 |
| `'2'` | 균등 2열 (1:1) |
| `'1-2'` | 좌 1 : 우 2 |
| `'2-1'` | 좌 2 : 우 1 |

---

## ui

### DataGrid

```tsx
import { DataGrid } from 'Core';

const columns = [
  { key: 'id', header: 'ID', width: 80, sortable: true },
  { key: 'name', header: '이름', minWidth: 140, resizable: true, editable: true, sortable: true },
  { key: 'email', header: '이메일', minWidth: 180, resizable: true },
];

<DataGrid
  columns={columns}
  data={rows}
  rowKey="id"
  selectionMode="multiple"
  onSelectionChange={(ids) => setSelectedIds(ids)}
  onCellChange={(rowId, colKey, value) => handleEdit(rowId, colKey, value)}
  loading={isLoading}
  noDataMessage="데이터 없음"
/>
```

| 기능 | 설명 |
|------|------|
| 컬럼 리사이즈 | `resizable: true` 설정 시 드래그로 너비 조절 |
| 정렬 | `sortable: true` + 클릭으로 asc/desc/해제, Shift 클릭으로 다중 정렬 |
| 인라인 편집 | `editable: true` 설정 시 셀 클릭으로 편집, Enter로 확정, Esc로 취소 |
| 행 선택 | `selectionMode: 'single' \| 'multiple' \| 'none'` |

---

## navigation

### Sidebar

완전한 controlled 컴포넌트입니다. 확장/선택 상태를 부모가 관리합니다.

```tsx
import { Sidebar } from 'Core';
import type { SidebarItem } from 'Core';

const items: SidebarItem[] = [
  { id: 'home', label: '홈' },
  {
    id: 'users',
    label: '사용자',
    children: [
      { id: 'users.list', label: '목록' },
      { id: 'users.create', label: '생성' },
    ],
  },
];

<Sidebar
  items={items}
  selectedId={selectedId}
  expandedIds={expandedIds}
  onSelect={(id) => setSelectedId(id)}
  onToggleExpand={(id) => toggleExpand(id)}
/>
```

---

### TabBar

```tsx
import { TabBar } from 'Core';
import type { TabItem } from 'Core';

const tabs: TabItem[] = [
  { id: 'tab1', title: '탭 1', closable: true },
  { id: 'tab2', title: '탭 2', closable: true },
];

<TabBar
  tabs={tabs}
  activeTabId={activeTabId}
  onTabSelect={(id) => setActiveTabId(id)}
  onTabClose={(id) => removeTab(id)}
  onCloseAll={() => clearTabs()}
/>
```
