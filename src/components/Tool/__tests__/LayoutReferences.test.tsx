import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ToolLayout } from '../index';

const TOOL = {
  id: 'regex-tester',
  slug: 'regex-tester',
  name: 'Regex Tester',
  subCategoryId: 'code-tools',
  description: 'Test regex',
  keywords: ['regex'],
  tips: 'Short tips',
  references: [
    'MDN RegExp docs: https://developer.mozilla.org/',
    'Interactive tester: https://regex101.com/'
  ],
  highlights: ['online regex tester', 'capture groups'],
  examples: [],
  icon: 'zap',
  color: '#3B82F6',
  inputConfig: { type: 'textarea', placeholder: '', label: 'Regex', rows: 4 },
  optionsConfig: [],
  apiEndpoint: '/api/code-tools/regex-tester',
};

const DefaultState: any = { input: '', options: {}, output: null, loading: false, error: null, success: false };

describe('ToolLayout references & highlights', () => {
  it('renders references and highlights as separate cards', () => {
    render(
      <ToolLayout tool={TOOL as any} state={DefaultState}>
        <div />
      </ToolLayout>
    );

    expect(screen.getByText('Key features')).toBeInTheDocument();
    expect(screen.getByText('References')).toBeInTheDocument();
    expect(screen.getByText('online regex tester')).toBeInTheDocument();
    expect(screen.getByText('MDN RegExp docs: https://developer.mozilla.org/')).toBeInTheDocument();
  });
});