import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import BaseLayout from '@/components/Layout/BaseLayout';
import { Icon } from '@/components/Common';
import { Tool, SubCategory } from '@/types';
import { searchTools } from '@/lib/config';
import * as LucideIcons from 'lucide-react';

export default function SearchPage() {
  const router = useRouter();
  const { q } = router.query;
  const [results, setResults] = useState<Tool[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) return;

    const search = async () => {
      try {
        const [toolsRes, categoriesRes] = await Promise.all([
          fetch('/config/tools-config.json'),
          fetch('/config/categories-config.json'),
        ]);

        if (toolsRes.ok && categoriesRes.ok) {
          const toolsData = await toolsRes.json();
          const categoriesData = await categoriesRes.json();
          const query = Array.isArray(q) ? q[0] : q;
          const found = searchTools(query, toolsData);
          setResults(found);
          setSubCategories(categoriesData.subCategories);
        }
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setLoading(false);
      }
    };

    search();
  }, [q]);

  const query = Array.isArray(q) ? q[0] : q || '';

  return (
    <BaseLayout
      title={`Search Results for "${query}" - ToolsHub`}
      description={`Found ${results.length} tools matching "${query}"`}
    >
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Search Results</h1>
          <p className="text-blue-100">
            {loading ? 'Searching...' : `Found ${results.length} tool${results.length !== 1 ? 's' : ''} matching "${query}"`}
          </p>
        </div>
      </section>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-12">
            <LucideIcons.Loader className="w-8 h-8 text-blue-600 mx-auto mb-4 animate-spin" />
            <p className="text-gray-600">Searching tools...</p>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-12">
            <LucideIcons.Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No tools found</h2>
            <p className="text-gray-600 mb-6">Try different keywords or browse by category</p>
            <Link href="/tools" className="text-blue-600 hover:text-blue-700 font-semibold">
              Browse All Tools
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((tool) => {
              const subCategory = subCategories.find((s) => s.id === tool.subCategoryId);
              return (
                <Link
                  key={tool.id}
                  href={`/tools/${tool.slug}`}
                  className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-200 p-6 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="p-2 rounded-lg text-white group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: tool.color }}
                    >
                      <Icon name={tool.icon} size={20} color="white" />
                    </div>
                    <LucideIcons.ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">{tool.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      <Icon name={subCategory?.icon || 'code'} size={12} className="mr-1" />
                      {subCategory?.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </BaseLayout>
  );
}
