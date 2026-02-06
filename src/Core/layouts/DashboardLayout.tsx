import React, { ReactNode } from 'react';
import './layouts.css';

/**
 * DashboardLayout
 * - 역할: 대시보드 스타일 페이지에 여백과 배경을 제공하는 최상위 레이아웃입니다.
 * - 순수 표현용 컴포넌트로 데이터 페칭이나 애플리케이션 상태를 관리하지 않습니다.
 *   페이지는 이 컨테이너 안에 Panel과 PanelRow를 조합해서 구성합니다.
 */
type DashboardLayoutProps = {
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

function DashboardLayout({ children, className, style }: DashboardLayoutProps) {
  // 여백과 배경 스타일은 `layouts.css`에 정의되어 있습니다.
  return (
    <div className={["dashboard-layout", className].filter(Boolean).join(' ')} style={style}>
      {children}
    </div>
  );
}

export default DashboardLayout;
