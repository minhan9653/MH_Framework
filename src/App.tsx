import React, { useState } from 'react';
import { SampleGridShell } from 'samples/grid-panel-sample';
import SamplePage from 'samples/page-sample/pages/SamplePage';

/**
 * MH Framework Playground
 *
 * 이 파일은 프레임워크 데모 진입점입니다.
 * Core 컴포넌트의 실제 사용 예제를 보여주기 위한 용도로,
 * 실제 앱의 비즈니스 로직을 담지 않습니다.
 *
 * 각 데모는 src/samples/ 아래의 독립적인 샘플로 관리됩니다.
 */

const DEMOS = [
  {
    id: 'grid-panel',
    label: 'Grid + Panel 데모',
    description: 'Sidebar / TabBar / DataGrid / Panel / Controls 조합 예제',
    component: SampleGridShell,
  },
  {
    id: 'layout',
    label: 'Layout 데모',
    description: 'DashboardLayout / PanelRow / Panel 기본 레이아웃 예제',
    component: SamplePage,
  },
] as const;

type DemoId = typeof DEMOS[number]['id'];

function App(): JSX.Element {
  const [activeDemo, setActiveDemo] = useState<DemoId>('grid-panel');

  const current = DEMOS.find((d) => d.id === activeDemo) ?? DEMOS[0];
  const Demo = current.component;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'system-ui, sans-serif' }}>
      {/* Playground 상단 네비게이션 바 */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 16px',
          height: 44,
          background: '#0f172a',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            color: '#f1f5f9',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '-0.2px',
            marginRight: 8,
          }}
        >
          MH Framework
          <span style={{ color: '#64748b', fontWeight: 400, marginLeft: 6 }}>Playground</span>
        </span>

        {DEMOS.map((d) => {
          const active = d.id === activeDemo;
          return (
            <button
              key={d.id}
              onClick={() => setActiveDemo(d.id)}
              title={d.description}
              style={{
                padding: '4px 12px',
                fontSize: 12,
                borderRadius: 4,
                cursor: 'pointer',
                background: active ? '#3b82f6' : 'transparent',
                color: active ? '#fff' : '#94a3b8',
                border: active ? '1px solid transparent' : '1px solid #334155',
                transition: 'background 0.15s, color 0.15s',
              }}
            >
              {d.label}
            </button>
          );
        })}
      </nav>

      {/* 선택된 데모 렌더링 영역 */}
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
        <Demo />
      </div>
    </div>
  );
}

export default App;
