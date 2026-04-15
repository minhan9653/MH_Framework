import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from 'Core';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('uses primary variant by default', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn-primary');
  });

  it('fires onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Run</Button>);

    fireEvent.click(screen.getByRole('button', { name: 'Run' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Run
      </Button>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Run' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('opens confirmation dialog when confirm prop is set', () => {
    const onClick = vi.fn();

    render(
      <Button onClick={onClick} confirm={{ message: 'Delete selected rows?' }}>
        Delete
      </Button>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(screen.getByRole('dialog', { name: 'Confirmation dialog' })).toBeInTheDocument();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('calls onClick when confirmation is accepted', () => {
    const onClick = vi.fn();

    render(
      <Button
        onClick={onClick}
        confirm={{ message: 'Delete selected rows?', confirmLabel: 'Confirm', cancelLabel: 'Cancel' }}
      >
        Delete
      </Button>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
