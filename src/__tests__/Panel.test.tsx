import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Panel from 'Core/components/Panel';

describe('Panel', () => {
  it('제목을 렌더링한다', () => {
    render(<Panel title="테스트 패널" />);
    expect(screen.getByText('테스트 패널')).toBeInTheDocument();
  });

  it('children을 렌더링한다', () => {
    render(
      <Panel title="패널">
        <span>내용 텍스트</span>
      </Panel>
    );
    expect(screen.getByText('내용 텍스트')).toBeInTheDocument();
  });

  it('actions 영역을 렌더링한다', () => {
    render(
      <Panel title="패널" actions={<button>액션 버튼</button>}>
        내용
      </Panel>
    );
    expect(screen.getByText('액션 버튼')).toBeInTheDocument();
  });

  it('footer가 있으면 렌더링한다', () => {
    render(
      <Panel title="패널" footer={<span>푸터 내용</span>}>
        내용
      </Panel>
    );
    expect(screen.getByText('푸터 내용')).toBeInTheDocument();
  });

  it('footer가 없으면 footer 영역을 렌더링하지 않는다', () => {
    const { container } = render(<Panel title="패널">내용</Panel>);
    expect(container.querySelector('.panel-footer')).toBeNull();
  });

  it('aria-label에 제목을 사용한다 (접근성)', () => {
    render(<Panel title="접근성 패널">내용</Panel>);
    expect(screen.getByRole('region', { name: '접근성 패널' })).toBeInTheDocument();
  });

  it('className prop이 panel 클래스에 추가된다', () => {
    const { container } = render(<Panel title="패널" className="custom-class">내용</Panel>);
    expect(container.firstChild).toHaveClass('panel', 'custom-class');
  });
});
