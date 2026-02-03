import React from 'react';
import { Tool, ToolState, OptionConfig } from '@/types';
import { Icon, LoadingSpinner, ErrorAlert } from '@/components/Common';
import * as LucideIcons from 'lucide-react';

interface ToolLayoutProps {
  tool: Tool;
  state: ToolState;
  children: React.ReactNode;
  breadcrumbs?: Array<{ label: string; url: string }>;
}

export function ToolLayout({ tool, state: _state, children, breadcrumbs }: ToolLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {breadcrumbs && (
        <div className="bg-white border-b border-apple-200">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
            <nav className="flex items-center space-x-2 text-sm text-apple-muted">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="text-apple-300 mx-1">/</span>}
                  <a href={crumb.url} className="hover:text-apple-blue transition-colors">
                    {crumb.label}
                  </a>
                </React.Fragment>
              ))}
            </nav>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-white via-apple-50 to-white border-b border-apple-200">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-start space-x-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center shadow-apple-sm" style={{ backgroundColor: tool.color + '20' }}>
                <Icon name={tool.icon} size={32} />
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-apple-950 mb-3">{tool.name}</h1>
              <p className="text-lg text-apple-muted">{tool.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tool.keywords.slice(0, 3).map((kw) => (
                  <span key={kw} className="px-3 py-1 text-xs rounded-full bg-apple-blue/10 text-apple-blue">{kw}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">{children}</div>
          <div className="lg:col-span-1 space-y-6">
            <div className="card-apple p-6">
              <h3 className="font-semibold text-apple-950 mb-4 flex items-center">
                <LucideIcons.HelpCircle className="w-5 h-5 mr-3 text-apple-blue" />
                How to Use
              </h3>
              <div className="text-sm text-apple-muted leading-relaxed">
                {String(tool.tips).split(new RegExp('\\n{2,}', 'g')).map((para, i) => (
                  <p key={i} className="mb-3 whitespace-pre-wrap break-words text-apple-muted">{para.trim()}</p>
                ))}
              </div>
            </div>

            {tool.examples && tool.examples.length > 0 && (
              <div className="card-apple p-6">
                <h3 className="font-semibold text-apple-950 mb-4 flex items-center">
                  <LucideIcons.Lightbulb className="w-5 h-5 mr-3 text-apple-blue" />
                  Examples
                </h3>
                <div className="space-y-4">
                  {tool.examples.map((example, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="p-3 bg-apple-50 border border-apple-200 rounded-lg">
                        <div className="mb-2">
                          <p className="text-xs font-semibold text-apple-600 uppercase tracking-wide">Input:</p>
                          <pre className="mt-1 text-xs font-mono whitespace-pre-wrap break-words text-apple-muted">{example.input}</pre>
                        </div>
                        <hr className="my-3 border-apple-100" />
                        <div>
                          <p className="text-xs font-semibold text-apple-600 uppercase tracking-wide">Output:</p>
                          <pre className="mt-1 text-xs font-mono whitespace-pre-wrap break-words text-apple-muted">{example.output}</pre>
                        </div>
                      </div>
                      {idx < tool.examples.length - 1 && <hr className="border-t border-apple-100 my-3" />}
                    </div>
                  ))}
                </div>
              </div>
            )}{tool.highlights && tool.highlights.length > 0 && (
                <div className="card-apple p-6 mt-6">
                  <h3 className="font-semibold text-apple-950 mb-4 flex items-center">
                    <LucideIcons.Star className="w-5 h-5 mr-3 text-apple-blue" />
                    Key features
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tool.highlights.map((h) => (
                      <span key={h} className="px-3 py-1 text-xs rounded-full bg-apple-50 text-apple-700 border border-apple-100">{h}</span>
                    ))}
                  </div>
                </div>
              )}

              {tool.references && tool.references.length > 0 && (
                <div className="card-apple p-6 mt-6">
                  <h3 className="font-semibold text-apple-950 mb-4 flex items-center">
                    <LucideIcons.BookOpen className="w-5 h-5 mr-3 text-apple-blue" />
                    References
                  </h3>
                  <ul className="list-disc pl-5 text-sm text-apple-muted">
                    {tool.references.map((r, i) => (
                      <li key={i}>
                        <a href={String(r)} target="_blank" rel="noopener noreferrer" className="text-apple-blue hover:underline">{r}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface InputSectionProps {
  inputConfig: Tool['inputConfig'];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function InputSection({ inputConfig, value, onChange, disabled = false }: InputSectionProps) {
  return (
    <div className="card-apple p-8">
      <label className="block text-sm font-semibold text-apple-950 mb-4">
        {inputConfig.label}
      </label>
      {inputConfig.type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={inputConfig.placeholder}
          rows={inputConfig.rows || 8}
          disabled={disabled}
          className="w-full px-4 py-3 border border-apple-200 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent disabled:bg-apple-50 disabled:cursor-not-allowed transition-all"
        />
      ) : inputConfig.type === 'number' ? (
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={inputConfig.placeholder}
          min={inputConfig.min}
          max={inputConfig.max}
          disabled={disabled}
          className="w-full px-4 py-3 border border-apple-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent disabled:bg-apple-50 disabled:cursor-not-allowed transition-all"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={inputConfig.placeholder}
          disabled={disabled}
          className="w-full px-4 py-3 border border-apple-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent disabled:bg-apple-50 disabled:cursor-not-allowed transition-all"
        />
      )}
    </div>
  );
}

interface OptionsPanelProps {
  optionsConfig: OptionConfig[];
  values: Record<string, boolean | number | string>;
  onChange: (key: string, value: boolean | number | string) => void;
  disabled?: boolean;
}

export function OptionsPanel({
  optionsConfig,
  values,
  onChange,
  disabled = false,
}: OptionsPanelProps) {
  if (optionsConfig.length === 0) return null;

  return (
    <div className="card-apple p-8 mt-6">
      <h3 className="font-semibold text-apple-950 mb-6">Options</h3>
      <div className="space-y-5">
        {optionsConfig.map((option) => (
          <div key={option.id}>
            {option.type === 'boolean' ? (
              <label className="flex items-center cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={values[option.id] === true}
                    onChange={(e) => onChange(option.id, e.target.checked)}
                    disabled={disabled}
                    className="sr-only"
                  />
                  <div className="w-5 h-5 border-2 border-apple-300 rounded-md group-hover:border-apple-blue transition-colors" />
                  {values[option.id] === true && (
                    <LucideIcons.Check className="w-4 h-4 text-apple-blue absolute top-0.5 left-0.5" />
                  )}
                </div>
                <span className="ml-3 text-sm text-apple-600 group-hover:text-apple-blue transition-colors">{option.label}</span>
              </label>
            ) : option.type === 'number' ? (
              <div>
                <label className="block text-sm font-semibold text-apple-950 mb-2">
                  {option.label}
                </label>
                <input
                  type="number"
                  value={(values[option.id] as number) ?? option.default}
                  onChange={(e) => onChange(option.id, parseInt(e.target.value))}
                  min={option.min}
                  max={option.max}
                  disabled={disabled}
                  className="w-full px-4 py-3 border border-apple-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent disabled:bg-apple-50 disabled:cursor-not-allowed transition-all"
                />
              </div>
            ) : option.type === 'select' ? (
              <div>
                <label className="block text-sm font-semibold text-apple-950 mb-2">
                  {option.label}
                </label>
                <select
                  value={(values[option.id] as string) ?? option.default}
                  onChange={(e) => onChange(option.id, e.target.value)}
                  disabled={disabled}
                  className="w-full px-4 py-3 border border-apple-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent disabled:bg-apple-50 disabled:cursor-not-allowed transition-all"
                >
                  {option.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-apple-950 mb-2">
                  {option.label}
                </label>
                <textarea
                  value={(values[option.id] as string) ?? option.default}
                  onChange={(e) => onChange(option.id, e.target.value)}
                  disabled={disabled}
                  rows={4}
                  className="w-full px-4 py-3 border border-apple-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent disabled:bg-apple-50 disabled:cursor-not-allowed transition-all"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

interface OutputSectionProps {
  output: string | null;
  structuredOutput?: any | null;
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
}

function RegexMatchesTable({ data }: { data: any }) {
  const matches: Array<Record<string, any>> = data.matches || [];
  // Collect group keys across all matches
  const keySet = new Set<string>();
  matches.forEach((m) => {
    Object.keys(m).forEach((k) => {
      if (k.startsWith('group')) keySet.add(k);
    });
  });
  const groupKeys = Array.from(keySet);

  return (
    <div>
      <div className="mb-4 text-sm text-apple-muted">Pattern: <code className="font-mono">{data.pattern}</code></div>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-apple-600">
              <th className="pr-4">#</th>
              <th className="pr-4">Matched</th>
              <th className="pr-4">Index</th>
              {groupKeys.map((g) => (
                <th key={g} className="pr-4">{g}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matches.map((m, idx) => (
              <tr key={idx} className="border-t border-apple-100">
                <td className="py-2">{idx + 1}</td>
                <td className="py-2 font-mono">{m.matched}</td>
                <td className="py-2">{m.index}</td>
                {groupKeys.map((g) => (
                  <td key={g} className="py-2 font-mono">{m[g] ?? ''}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 text-xs text-apple-muted">Total matches: {data.count}</div>
    </div>
  );
}

export function OutputSection({ output, structuredOutput, loading, error, onRetry }: OutputSectionProps) {
  if (loading) {
    return (
      <div className="card-apple p-8 mt-6">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6">
        <ErrorAlert message={error} onRetry={onRetry} />
      </div>
    );
  }

  if (output === null) {
    return null;
  }

  // If we have structured output that is an image, render image
  if (structuredOutput && structuredOutput.type === 'image' && structuredOutput.data) {
    return (
      <div className="card-apple p-8 mt-6">
        <h3 className="font-semibold text-apple-950 mb-4 flex items-center">
          <LucideIcons.CheckCircle className="w-5 h-5 mr-2 text-green-500" />
          QR Code
        </h3>
        <div className="bg-apple-50 p-6 rounded-lg border border-apple-200 flex justify-center items-center">
          <img
            src={structuredOutput.data}
            alt="Generated QR Code"
            className="max-w-full h-auto border border-apple-200 rounded"
            style={{ maxHeight: '400px' }}
          />
        </div>
      </div>
    );
  }

  // If we have structured output that looks like regex result, render table
  if (structuredOutput && Array.isArray(structuredOutput.matches)) {
    return (
      <div className="card-apple p-8 mt-6">
        <h3 className="font-semibold text-apple-950 mb-4 flex items-center">
          <LucideIcons.CheckCircle className="w-5 h-5 mr-2 text-green-500" />
          Result
        </h3>
        <div className="bg-apple-50 p-6 rounded-lg border border-apple-200 max-h-96 overflow-auto">
          <RegexMatchesTable data={structuredOutput} />
        </div>
      </div>
    );
  }

  return (
    <div className="card-apple p-8 mt-6">
      <h3 className="font-semibold text-apple-950 mb-4 flex items-center">
        <LucideIcons.CheckCircle className="w-5 h-5 mr-2 text-green-500" />
        Output
      </h3>
      <div className="bg-apple-50 p-6 rounded-lg border border-apple-200 max-h-96 overflow-auto">
        <pre className="font-mono text-sm text-apple-950 whitespace-pre-wrap break-words leading-relaxed">
          {output}
        </pre>
      </div>
    </div>
  );
}

interface ActionButtonsProps {
  onCopy?: () => void;
  onDownload?: () => void;
  onClear?: () => void;
  onProcess: () => void;
  output?: string | null;
  loading?: boolean;
  disabled?: boolean;
}

export function ActionButtons({
  onCopy,
  onDownload,
  onClear,
  onProcess,
  output,
  loading = false,
  disabled = false,
}: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3 mt-8">
      <button
        onClick={onProcess}
        disabled={loading || disabled}
        className="btn-apple-primary flex-1 min-w-[140px] flex items-center justify-center py-3"
      >
        {loading ? (
          <>
            <div className="animate-spin h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
            Processing...
          </>
        ) : (
          <>
            <LucideIcons.Zap className="w-4 h-4 mr-2" />
            Process
          </>
        )}
      </button>

      {output && (
        <>
          {onCopy && (
            <button
              onClick={onCopy}
              className="btn-apple-secondary px-6 py-3 flex items-center"
            >
              <LucideIcons.Copy className="w-4 h-4 mr-2" />
              Copy
            </button>
          )}

          {onDownload && (
            <button
              onClick={onDownload}
              className="btn-apple-secondary px-6 py-3 flex items-center"
            >
              <LucideIcons.Download className="w-4 h-4 mr-2" />
              Download
            </button>
          )}
        </>
      )}

      {onClear && (
        <button
          onClick={onClear}
          className="btn-apple-secondary px-6 py-3 flex items-center"
        >
          <LucideIcons.RotateCcw className="w-4 h-4 mr-2" />
          Clear
        </button>
      )}
    </div>
  );
}
