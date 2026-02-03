import React, { useEffect } from 'react';
import BaseLayout from '@/components/Layout/BaseLayout';
import {
  ToolLayout,
  InputSection,
  OptionsPanel,
  OutputSection,
  ActionButtons,
} from '@/components/Tool';
import { SuccessToast } from '@/components/Common';
import { useToolState, useApi } from '@/hooks';
import { generateToolMetaTags, generateBreadcrumbSchema, generateToolSchema, copyToClipboard, downloadFile } from '@/lib/helpers';
import { Tool, MainCategory, SubCategory, CategoriesConfig, ToolsConfig } from '@/types';
import Head from 'next/head';
import * as LucideIcons from 'lucide-react';

interface ToolPageProps {
  tool: Tool;
  mainCategory: MainCategory;
  subCategory: SubCategory;
}

export default function ToolPage({ tool, mainCategory, subCategory }: ToolPageProps) {
  const { state, updateInput, updateOptions, updateOption, setLoading, setOutput, setError, reset } = useToolState();
  const { call, loading: apiLoading, setError: setApiError } = useApi();
  const [showSuccessToast, setShowSuccessToast] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [structuredResult, setStructuredResult] = React.useState<any | null>(null);

  const meta = generateToolMetaTags(tool);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: 'Home', url: '/' },
    { label: mainCategory.label, url: `/category/${mainCategory.slug}` },
    { label: subCategory.label, url: `/category/${mainCategory.slug}/${subCategory.slug}` },
    { label: tool.name, url: `/tools/${tool.slug}` },
  ]);
  const toolSchema = generateToolSchema(tool);

  // Combine loading states
  const isLoading = state.loading || apiLoading;

  const handleProcess = async () => {
    // Reset previous errors
    setError(null);
    setApiError(null);

    // Basic validation
    if (!state.input.trim()) {
      setError('Please provide input');
      return;
    }

    setLoading(true);

    const payload = {
      input: state.input,
      options: state.options,
    };

    // Special handling for QR code generator - fetch binary image
    if (tool.slug === 'qrcode-generator') {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 
          (process.env.NODE_ENV === 'development' ? 'http://localhost:8080' : '/api');
        const fullUrl = baseUrl.startsWith('http') 
          ? baseUrl + tool.apiEndpoint + '?output=image'
          : tool.apiEndpoint + '?output=image';

        const response = await fetch(fullUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          setError(`HTTP ${response.status}`);
          setLoading(false);
          return;
        }

        // Get binary image data
        const blob = await response.blob();
        const reader = new FileReader();
        reader.onload = (e) => {
          const base64 = e.target?.result as string;
          setOutput(base64);
          setStructuredResult({ type: 'image', data: base64, format: state.options.format || 'png' });
          setLoading(false);
        };
        reader.onerror = () => {
          setError('Failed to read image data');
          setLoading(false);
        };
        reader.readAsDataURL(blob);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch QR code');
        setLoading(false);
      }
      return;
    }

    // Standard API call for other tools
    const result = await call(tool.apiEndpoint, payload);

    if (result.success && result.data) {
      // Normalize API output: support structured object (preferred) or string (legacy)
      let outputStr: string;
      let structured: any = null;
      if (typeof result.data === 'string') {
        try {
          const parsed = JSON.parse(result.data);
          structured = parsed;
          outputStr = JSON.stringify(parsed, null, 2);
        } catch (e) {
          outputStr = result.data;
        }
      } else if (typeof result.data === 'object') {
        structured = result.data;
        outputStr = JSON.stringify(result.data, null, 2);
      } else {
        outputStr = String(result.data);
      }

      setOutput(outputStr);
      setStructuredResult(structured);
    } else {
      setError(result.error || 'Processing failed');
    }
  };

  const handleCopy = async () => {
    if (state.output) {
      const success = await copyToClipboard(state.output);
      if (success) {
        setSuccessMessage('Copied to clipboard!');
        setShowSuccessToast(true);
      }
    }
  };

  const handleDownload = () => {
    if (state.output) {
      // Special handling for QR code - download as image
      if (tool.slug === 'qrcode-generator' && structuredResult?.type === 'image') {
        const link = document.createElement('a');
        link.href = structuredResult.data;
        link.download = `qrcode.${structuredResult.format || 'png'}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setSuccessMessage('QR code downloaded!');
        setShowSuccessToast(true);
        return;
      }
      
      // Standard text download for other tools
      const filename = `${tool.slug}-output.txt`;
      downloadFile(state.output, filename);
      setSuccessMessage('File downloaded!');
      setShowSuccessToast(true);
    }
  };

  const handleClear = () => {
    reset();
    setApiError(null);
    setStructuredResult(null);
  };

  const handleRetry = () => {
    setApiError(null);
    handleProcess();
  };

  // Set default options on mount
  useEffect(() => {
    const defaultOptions: Record<string, boolean | number | string> = {};
    tool.optionsConfig.forEach((option) => {
      defaultOptions[option.id] = option.default;
    });
    // Apply default options to the tool state so options like `testText` are populated
    updateOptions(defaultOptions);
  }, [tool.optionsConfig, updateOptions]);

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <meta property="og:title" content={meta.ogTitle} />
        <meta property="og:description" content={meta.ogDescription} />
        <meta property="og:image" content={meta.ogImage} />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(toolSchema)}</script>
      </Head>

      <BaseLayout
        title={meta.title}
        description={meta.description}
        ogImage={meta.ogImage}
      >
        <ToolLayout
          tool={tool}
          state={state}
          breadcrumbs={[
            { label: 'Home', url: '/' },
            { label: mainCategory.label, url: `/category/${mainCategory.slug}` },
            { label: subCategory.label, url: `/category/${mainCategory.slug}/${subCategory.slug}` },
            { label: tool.name, url: `/tools/${tool.slug}` },
          ]}
        >
          {/* Error Alert */}
          {state.error && (
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                <LucideIcons.AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-red-800">Error</h3>
                  <p className="mt-1 text-sm text-red-700">{state.error}</p>
                  <button
                    onClick={handleRetry}
                    className="mt-2 inline-flex items-center px-3 py-1.5 text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded transition-colors"
                  >
                    <LucideIcons.RefreshCw className="w-4 h-4 mr-1" />
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Input Section */}
          <InputSection
            inputConfig={tool.inputConfig}
            value={state.input}
            onChange={updateInput}
            disabled={isLoading}
          />

          {/* Options Panel */}
          {tool.optionsConfig.length > 0 && (
            <OptionsPanel
              optionsConfig={tool.optionsConfig}
              values={state.options}
              onChange={updateOption}
              disabled={isLoading}
            />
          )}

          {/* Action Buttons */}
          <ActionButtons
            onProcess={handleProcess}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onClear={handleClear}
            output={state.output}
            loading={isLoading}
            disabled={isLoading}
          />

          {/* Output Section */}
          <OutputSection
            output={state.output}
            structuredOutput={structuredResult}
            loading={isLoading}
            error={state.error}
            onRetry={handleRetry}
          />
        </ToolLayout>
      </BaseLayout>

      {showSuccessToast && (
        <SuccessToast
          message={successMessage}
          onClose={() => setShowSuccessToast(false)}
        />
      )}
    </>
  );
}

export async function getStaticProps(context: any) {
  const { slug } = context.params;

  try {
    // Load configurations - read from file system in development
    const fs = await import('fs');
    const path = await import('path');
    
    const configDir = path.join(process.cwd(), 'public', 'config');
    const toolsPath = path.join(configDir, 'tools-config.json');
    const categoriesPath = path.join(configDir, 'categories-config.json');

    if (!fs.existsSync(toolsPath) || !fs.existsSync(categoriesPath)) {
      return { notFound: true };
    }

    const toolsData: ToolsConfig = JSON.parse(fs.readFileSync(toolsPath, 'utf-8'));
    const categoriesData: CategoriesConfig = JSON.parse(fs.readFileSync(categoriesPath, 'utf-8'));

    // Find the tool
    const tool = toolsData.tools.find((t) => t.slug === slug);
    if (!tool) {
      return { notFound: true };
    }

    // Find category and subcategory
    const subCategory = categoriesData.subCategories.find((s) => s.id === tool.subCategoryId);
    const mainCategory = categoriesData.mainCategories.find((c) => c.id === subCategory?.parentId);

    if (!subCategory || !mainCategory) {
      return { notFound: true };
    }

    return {
      props: {
        tool,
        mainCategory,
        subCategory,
      },
      revalidate: 3600, // Revalidate every hour
    };
  } catch (error) {
    console.error('Error generating static props:', error);
    return { notFound: true };
  }
}

export async function getStaticPaths() {
  try {
    const fs = await import('fs');
    const path = await import('path');
    
    const configDir = path.join(process.cwd(), 'public', 'config');
    const toolsPath = path.join(configDir, 'tools-config.json');

    if (!fs.existsSync(toolsPath)) {
      return {
        paths: [],
        fallback: 'blocking',
      };
    }

    const toolsData: ToolsConfig = JSON.parse(fs.readFileSync(toolsPath, 'utf-8'));

    const paths = toolsData.tools.map((tool) => ({
      params: { slug: tool.slug },
    }));

    return {
      paths,
      fallback: 'blocking',
    };
  } catch (error) {
    console.error('Error generating static paths:', error);
    return {
      paths: [],
      fallback: 'blocking',
    };
  }
}
