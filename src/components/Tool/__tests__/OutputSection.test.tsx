import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { OutputSection } from '../index';

describe('OutputSection', () => {
  it('renders regex result table when structuredOutput is provided', () => {
    const structured = {
      pattern: '\\d+',
      matches: [
        { matched: '123', index: 2, group1: '123' },
        { matched: '456', index: 6, group1: '456' },
      ],
      count: 2,
    };

    render(<OutputSection output={JSON.stringify(structured, null, 2)} structuredOutput={structured} loading={false} error={null} />);

    expect(screen.getByText(/Pattern:/)).toBeInTheDocument();
    expect(screen.getAllByText('123').length).toBeGreaterThan(0);
    expect(screen.getAllByText('456').length).toBeGreaterThan(0);
    expect(screen.getByText(/Total matches: 2/)).toBeInTheDocument();
  });
});