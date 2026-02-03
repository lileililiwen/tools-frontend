import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ToolLayout } from '../index';

const TOOL = {
  id: 'regex-tester',
  slug: 'regex-tester',
  name: 'Regex Tester',
  subCategoryId: 'code-tools',
  description: 'Test regex',
  keywords: ['regex'],
  tips: 'tips',
  examples: [
    { input: '\\d+', output: 'Matches: 123', options: { global: true } },
  ],
  icon: 'zap',
  color: '#3B82F6',
  inputConfig: { type: 'textarea', placeholder: '', label: 'Regex', rows: 4 },
  optionsConfig: [],
  apiEndpoint: '/api/code-tools/regex-tester',
};

const DefaultState: any = {
  input: '',
  options: {},
  output: null,
  loading: false,
  error: null,
  success: false,
};

describe('ToolLayout examples', () => {
  it('renders examples without action buttons', () => {
    render(
      <ToolLayout tool={TOOL as any} state={DefaultState}>
        <div />
      </ToolLayout>
    );

    expect(screen.getByText('Input:')).toBeInTheDocument();
    expect(screen.getByText('Output:')).toBeInTheDocument();

    // Buttons should be removed from examples panel
    expect(screen.queryByText('Load')).toBeNull();
    expect(screen.queryByText('Run')).toBeNull();
    expect(screen.queryByText('Copy')).toBeNull();
  });
});