import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Button from 'Core/controls/Button';

describe('Button', () => {
  it('children 텍스트를 렌더링한다', () => {
    render(<Button>저장</Button>);
    expect(screen.getByText('저장')).toBeInTheDocument();
  });

  it('기본 variant는 primary이다', () => {
    render(<Button>버튼</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn-primary');
  });

  it('secondary variant가 적용된다', () => {
    render(<Button variant="secondary">버튼</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn-secondary');
  });

  it('onClick 핸들러가 호출된다', () => {
    const handler = vi.fn();
    render(<Button onClick={handler}>클릭</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('disabled 상태에서는 클릭이 동작하지 않는다', () => {
    const handler = vi.fn();
    render(<Button disabled onClick={handler}>클릭</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    fireEvent.click(screen.getByRole('button'));
    expect(handler).not.toHaveBeenCalled();
  });

  it('loading 상태에서는 버튼이 비활성화된다', () => {
    render(<Button loading>저장 중</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('confirm prop이 있으면 클릭 시 확인 다이얼로그가 열린다', () => {
    const handler = vi.fn();
    render(
      <Button onClick={handler} confirm={{ message: '삭제하시겠습니까?' }}>
        삭제
      </Button>
    );
    fireEvent.click(screen.getByText('삭제'));
    // 확인 다이얼로그 메시지가 표시되어야 한다
    expect(screen.getByText('삭제하시겠습니까?')).toBeInTheDocument();
    // onClick은 아직 호출되지 않아야 한다
    expect(handler).not.toHaveBeenCalled();
  });

  it('confirm 다이얼로그에서 취소 시 onClick이 호출되지 않는다', () => {
    const handler = vi.fn();
    render(
      <Button onClick={handler} confirm={{ message: '삭제?', cancelLabel: '취소' }}>
        삭제
      </Button>
    );
    fireEvent.click(screen.getByText('삭제'));
    fireEvent.click(screen.getByText('취소'));
    expect(handler).not.toHaveBeenCalled();
  });

  it('confirm 다이얼로그에서 확인 시 onClick이 호출된다', () => {
    const handler = vi.fn();
    render(
      <Button onClick={handler} confirm={{ message: '삭제?', confirmLabel: '확인' }}>
        삭제
      </Button>
    );
    fireEvent.click(screen.getByText('삭제'));
    fireEvent.click(screen.getByText('확인'));
    expect(handler).toHaveBeenCalledTimes(1);
  });
});
