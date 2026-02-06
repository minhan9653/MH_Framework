import React, { ReactNode } from 'react';
import '../components/Panel.css';

/**
 * Panel
 * - 역할: 앱 전반에서 UI 단위를 캡슐화하는 경량 컨테이너입니다.
 * - 책임:
 *   - 제목과 선택적 액션 영역 및 푸터를 가진 컨테이너를 렌더링합니다.
 *   - 자체적으로 상태나 API를 관리하는 콘텐츠에 일관된 시각적 프레임을 제공합니다.
 * - 참고: Panel은 UI용 래퍼이며 자체적으로 데이터 페칭을 수행하지 않습니다.
 */
export type PanelProps = {
  title: string;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
};

function Panel({ title, actions, footer, children, className }: PanelProps) {
  // 컨테이너는 ARIA role "region"을 사용하며, 접근성을 위해 제목을 라벨로 사용합니다.
  return (
    <div className={("panel " + (className || "")).trim()} role="region" aria-label={title}>
      <div className="panel-header">
        <div className="panel-title">{title}</div>
        {actions ? <div className="panel-actions">{actions}</div> : null}
      </div>

      {/* 바디: 모든 자식 콘텐츠를 수용하는 유연한 슬롯입니다. 오버플로우 처리는 CSS에서 합니다. */}
      <div className="panel-body">{children}</div>

      {/* 선택적 푸터: 소형 컨트롤이나 요약 정보를 배치합니다. */}
      {footer ? <div className="panel-footer">{footer}</div> : null}
    </div>
  );
}

export default Panel;
