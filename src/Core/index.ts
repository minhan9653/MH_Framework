/**
 * MH Framework — Core public API
 *
 * 이 파일이 Core의 단일 진입점입니다.
 * 외부(samples, projects, apps)에서는 개별 하위 경로 대신
 * `import { Panel, DashboardLayout, ... } from 'Core'` 형태로 사용하세요.
 *
 * 계층 구조:
 *   controls   — Button, Label, TextInput, ComboBox (원자 컴포넌트)
 *   components — Panel (컨테이너 컴포넌트)
 *   layouts    — DashboardLayout, PanelRow (페이지 배치)
 *   ui         — DataGrid (복합 위젯)
 *   navigation — Sidebar, TabBar (네비게이션)
 *   api-core   — httpClient, createApiExecutor, ApiError (HTTP 추상화)
 */

// Controls — 원자 컴포넌트
export * from './controls';
export type { ButtonProps, ButtonVariant, ButtonSize } from './controls/Button';
export type { TextInputProps } from './controls/TextInput';
export type { ComboBoxProps } from './controls/ComboBox';
export type { LabelProps } from './controls/Label';

// Components — 컨테이너
export * from './components';

// Layouts — 페이지 배치 프리미티브
export * from './layouts';

// UI — 복합 위젯
export * from './ui';

// Navigation — Sidebar, TabBar
export * from './navigation';

// API Core — HTTP 추상화
export * from './api-core';
