import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Panel } from 'Core';

describe('Panel', () => {
  it('renders title as region label', () => {
    render(<Panel title="Users" />);
    expect(screen.getByRole('region', { name: 'Users' })).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <Panel title="Users">
        <span>Child content</span>
      </Panel>
    );

    expect(screen.getByText('Child content')).toBeInTheDocument();
  });

  it('renders actions and footer slots', () => {
    render(
      <Panel title="Users" actions={<button>Refresh</button>} footer={<span>Total: 10</span>}>
        Body
      </Panel>
    );

    expect(screen.getByRole('button', { name: 'Refresh' })).toBeInTheDocument();
    expect(screen.getByText('Total: 10')).toBeInTheDocument();
  });
});
