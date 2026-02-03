import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import BaseLayout from '@/components/Layout/BaseLayout';
import { Icon } from '@/components/Common';
import { Tool, SubCategory, MainCategory } from '@/types';
import * as LucideIcons from 'lucide-react';

export default function ToolsDirectory() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [mainCategories, setMainCategories] = useState<MainCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [toolsRes, categoriesRes] = await Promise.all([
          fetch('/config/tools-config.json'),
          fetch('/config/categories-config.json'),
        ]);

        if (toolsRes.ok && categoriesRes.ok) {
          const toolsData = await toolsRes.json();
          const categoriesData = await categoriesRes.json();
          setTools(toolsData.tools);
          setSubCategories(categoriesData.subCategories);
          setMainCategories(categoriesData.mainCategories);
        }
      } catch (error) {
        console.error('Failed to load data:', error);
      }
    };

    loadData();
  }, []);

  const filteredTools = selectedCategory
    ? tools.filter((tool) => tool.subCategoryId === selectedCategory)
    : tools;

  const getSubCategoriesForMain = (mainId: string) => {
    return subCategories.filter((sub) => sub.parentId === mainId).sort((a, b) => a.order - b.order);
  };

  return (
    <BaseLayout
      title="All Tools - ToolsHub"
      description="Browse our complete collection of free online tools"
    >
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Tools Directory</h1>
          <p className="text-blue-100">Browse all {tools.length} tools by category</p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-20">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <button
                onClick={() => setSelectedCategory(null)}
                className={`w-full text-left px-3 py-2 rounded-lg mb-2 transition-colors ${
                  selectedCategory === null
                    ? 'bg-blue-100 text-blue-700 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                All Tools ({tools.length})
              </button>

              <div className="space-y-4">
                {mainCategories.map((main) => (
                  <div key={main.id}>
                    <h4 className="font-medium text-gray-900 px-3 py-1 text-sm">{main.label}</h4>
                    <div className="space-y-1 ml-2">
                      {getSubCategoriesForMain(main.id).map((sub) => {
                        const count = tools.filter((t) => t.subCategoryId === sub.id).length;
                        return (
                          <button
                            key={sub.id}
                            onClick={() => setSelectedCategory(sub.id)}
                            className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                              selectedCategory === sub.id
                                ? 'bg-blue-100 text-blue-700 font-medium'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                          >
                            <Icon name={sub.icon} size={14} className="inline mr-2" />
                            {sub.label} ({count})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory
                  ? subCategories.find((s) => s.id === selectedCategory)?.label
                  : 'All Tools'}
              </h2>
              <span className="text-gray-600">{filteredTools.length} tools</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTools.map((tool) => {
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

            {filteredTools.length === 0 && (
              <div className="text-center py-12">
                <LucideIcons.Inbox className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No tools found in this category</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
