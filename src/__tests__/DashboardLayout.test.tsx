import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DashboardLayout, PanelRow } from 'Core';

describe('DashboardLayout', () => {
  it('renders children and base class', () => {
    const { container } = render(
      <DashboardLayout>
        <div>Layout content</div>
      </DashboardLayout>
    );

    expect(screen.getByText('Layout content')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('dashboard-layout');
  });
});

describe('PanelRow', () => {
  it('applies column class and gap style', () => {
    const { container } = render(
      <PanelRow columns="1-2" gap={24}>
        <div>A</div>
        <div>B</div>
      </PanelRow>
    );

    expect(container.firstChild).toHaveClass('panel-row', 'panel-row--1-2');
    expect((container.firstChild as HTMLElement).style.gap).toBe('24px');
  });
});
