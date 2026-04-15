# Components

This document describes representative Core modules in v0.2.

## Controls

### Button

```tsx
import { Button } from 'Core';

<Button variant="primary" onClick={() => {}}>Save</Button>
```

Key props:
- `variant`: `primary | secondary | ghost`
- `size`: `sm | md`
- `loading`, `disabled`
- `confirm`: optional confirmation dialog behavior

### Input

```tsx
import { Input } from 'Core';

<Input value={name} onValueChange={setName} helperText="Max 40 chars" />
```

Key props:
- controlled `value`
- `onValueChange`
- `clearable`, `error`, `helperText`

### ComboBox

```tsx
import { ComboBox } from 'Core';

<ComboBox
  items={[{ id: 'active', label: 'Active' }]}
  valueKey="id"
  labelKey="label"
  value={status}
  onChange={(value) => setStatus(value as string | undefined)}
/>
```

## Components

### Panel

```tsx
import { Panel } from 'Core';

<Panel title="Users" actions={<Button size="sm">Refresh</Button>} footer={<span>Total: 10</span>}>
  ...
</Panel>
```

Panel provides:
- title
- actions slot
- body slot
- optional footer slot

## Layouts

### DashboardLayout
Top-level page container.

### PanelRow
Panel composition row with controlled column split.

```tsx
<PanelRow columns="1-2" gap={16}>...</PanelRow>
```

`columns`: `1 | 2 | 1-2 | 2-1`

## Navigation

### Sidebar
Controlled tree navigation.

### TabBar
Controlled tab navigation with close callbacks.

## UI

### DataGrid
Typed data table with:
- sortable columns
- optional resizing
- optional inline edit
- row selection (`single | multiple | none`)

```tsx
import { DataGrid, type Column } from 'Core';

type UserRow = { id: number; name: string };
const columns: Column<UserRow>[] = [{ key: 'name', header: 'Name', sortable: true }];

<DataGrid columns={columns} data={rows} rowKey="id" />
```
