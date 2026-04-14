import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import DashboardLayout from 'Core/layouts/DashboardLayout';
import PanelRow from 'Core/layouts/PanelRow';

describe('DashboardLayout', () => {
  it('children을 렌더링한다', () => {
    render(
      <DashboardLayout>
        <div>레이아웃 내용</div>
      </DashboardLayout>
    );
    expect(screen.getByText('레이아웃 내용')).toBeInTheDocument();
  });

  it('dashboard-layout 클래스가 적용된다', () => {
    const { container } = render(<DashboardLayout>내용</DashboardLayout>);
    expect(container.firstChild).toHaveClass('dashboard-layout');
  });

  it('className prop이 추가로 적용된다', () => {
    const { container } = render(
      <DashboardLayout className="custom-layout">내용</DashboardLayout>
    );
    expect(container.firstChild).toHaveClass('dashboard-layout', 'custom-layout');
  });

  it('style prop이 적용된다', () => {
    const { container } = render(
      <DashboardLayout style={{ padding: 24 }}>내용</DashboardLayout>
    );
    expect((container.firstChild as HTMLElement).style.padding).toBe('24px');
  });
});

describe('PanelRow', () => {
  it('children을 렌더링한다', () => {
    render(
      <PanelRow>
        <div>Panel A</div>
        <div>Panel B</div>
      </PanelRow>
    );
    expect(screen.getByText('Panel A')).toBeInTheDocument();
    expect(screen.getByText('Panel B')).toBeInTheDocument();
  });

  it('기본 columns가 2이다', () => {
    const { container } = render(<PanelRow><div>내용</div></PanelRow>);
    expect(container.firstChild).toHaveClass('panel-row--2');
  });

  it('columns prop이 올바르게 적용된다', () => {
    const { container } = render(
      <PanelRow columns="1-2"><div>내용</div></PanelRow>
    );
    expect(container.firstChild).toHaveClass('panel-row--1-2');
  });

  it('gap이 숫자면 px로 변환된다', () => {
    const { container } = render(
      <PanelRow gap={24}><div>내용</div></PanelRow>
    );
    expect((container.firstChild as HTMLElement).style.gap).toBe('24px');
  });
});
