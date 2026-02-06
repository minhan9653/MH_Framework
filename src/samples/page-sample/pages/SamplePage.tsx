import React from 'react';
import DashboardLayout from 'Core/layouts/DashboardLayout';
import PanelRow from 'Core/layouts/PanelRow';
import Panel from 'Core/components/Panel';

/**
 * SamplePage
 * - 목적: 레이아웃 전용 샘플 페이지입니다. 이 페이지는 Panel과 PanelRow를 조합하여
 *   레이아웃 구조를 보여주는 용도로 사용됩니다. 실제 데이터 페칭이나 비즈니스 로직은 포함하지 않습니다.
 */

function SamplePage(): JSX.Element {
  return (
    <div style={{ height: '100vh' }}>
      <DashboardLayout>
        <PanelRow columns="2" gap={16}>
          <Panel title="Panel A">
            <div style={{ height: '100%' }}>This area is intentionally empty — layout-only sample.</div>
          </Panel>

          <Panel title="Panel B">
            <div style={{ height: '100%' }}>This area is intentionally empty — layout-only sample.</div>
          </Panel>
        </PanelRow>
      </DashboardLayout>
    </div>
  );
}

export default SamplePage;
