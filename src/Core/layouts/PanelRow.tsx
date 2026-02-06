import React, { ReactNode } from 'react';
import './layouts.css';

/**
 * PanelRow
 * - 역할: 자식 Panel들을 반응형 그리드 행으로 배치하는 간단한 레이아웃 헬퍼입니다.
 * - `columns` prop은 미리 정의된 열 비율(단일, 균등 2열, 비대칭 2열)을 선택합니다.
 *   `gap`은 열 사이의 간격을 제어합니다.
 * - 레이아웃 책임을 Panel의 콘텐츠/상태로부터 분리합니다.
 */
export type ColumnsOption = '1' | '2' | '1-2' | '2-1';

type PanelRowProps = {
  columns?: ColumnsOption;
  gap?: string | number;
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

function PanelRow({ columns = '2', gap = '16px', children, className, style }: PanelRowProps) {
  // `gap` 값을 CSS 문자열로 정규화합니다.
  const gapValue = typeof gap === 'number' ? `${gap}px` : gap;
  const cls = ['panel-row', `panel-row--${columns}`, className].filter(Boolean).join(' ');

  return (
    <div className={cls} style={{ gap: gapValue, ...style }}>
      {children}
    </div>
  );
}

export default PanelRow;
