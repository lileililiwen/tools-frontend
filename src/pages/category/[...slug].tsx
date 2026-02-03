import React from 'react';
import { GetStaticProps, GetStaticPaths } from 'next';
import Link from 'next/link';
import BaseLayout from '@/components/Layout/BaseLayout';
import { Icon } from '@/components/Common';
import * as LucideIcons from 'lucide-react';
import { MainCategory, SubCategory, Tool, CategoriesConfig, ToolsConfig } from '@/types';
import fs from 'fs';
import path from 'path';

interface CategoryPageProps {
  mainCategory: MainCategory;
  subCategory: SubCategory | null;
  tools: Tool[];
  allCategories: CategoriesConfig;
}

export default function CategoryPage({
  mainCategory,
  subCategory,
  tools,
  allCategories,
}: CategoryPageProps) {
  const title = subCategory
    ? `${subCategory.label} - ${mainCategory.label}`
    : mainCategory.label;

  const description = subCategory
    ? subCategory.description
    : mainCategory.description;

  return (
    <BaseLayout title={`${title} | ToolsHub`} description={description}>
        <div className="min-h-screen bg-gradient-to-br from-apple-50 via-white to-apple-100 dark:from-apple-950 dark:via-apple-900 dark:to-apple-950">
          {/* Header Section */}
          <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm mb-6">
                <Link href="/" className="text-apple-muted hover:text-apple-700 transition-colors">
                  Home
                </Link>
                <span className="text-apple-300">/</span>
                <Link
                  href={`/category/${mainCategory.slug}`}
                  className="text-apple-muted hover:text-apple-700 transition-colors"
                >
                  {mainCategory.label}
                </Link>
                {subCategory && (
                  <>
                    <span className="text-apple-300">/</span>
                    <span className="text-apple-950 dark:text-apple-50 font-medium">
                      {subCategory.label}
                    </span>
                  </>
                )}
              </div>

              {/* Header Content */}
              <div className="flex items-start gap-6 mb-12">
                <div
                  className="p-4 rounded-2xl flex-shrink-0"
                  style={{
                    backgroundColor: (subCategory?.color || mainCategory.color) + '15',
                  }}
                >
                  <Icon
                    name={subCategory?.icon || mainCategory.icon}
                    size={48}
                    color={subCategory?.color || mainCategory.color}
                  />
                </div>

                <div className="flex-1">
                  <h1 className="heading-apple text-4xl mb-4">
                    {subCategory ? subCategory.label : mainCategory.label}
                  </h1>
                  <p className="text-apple-700 dark:text-apple-300 text-lg max-w-2xl">
                    {description}
                  </p>
                </div>
              </div>

              {/* Sub-categories Filter (if viewing main category) */}
              {!subCategory && allCategories.subCategories.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-sm font-semibold text-apple-600 dark:text-apple-400 mb-4 uppercase tracking-wide">
                    Filter by subcategory
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/category/${mainCategory.slug}`}
                      className="px-4 py-2 rounded-full bg-apple-blue text-white font-medium hover:bg-apple-blue-hover transition-colors"
                    >
                      All Tools
                    </Link>
                    {allCategories.subCategories
                      .filter((sub) => sub.parentId === mainCategory.id)
                      .map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/category/${mainCategory.slug}/${sub.slug}`}
                          className="px-4 py-2 rounded-full border border-apple-200 dark:border-apple-700 text-apple-700 dark:text-apple-300 font-medium hover:bg-apple-50 dark:hover:bg-apple-800 transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tools Grid */}
          <div className="px-4 sm:px-6 lg:px-8 pb-20">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl font-semibold text-apple-950 dark:text-apple-50 mb-8">
                {tools.length} {tools.length === 1 ? 'Tool' : 'Tools'} Available
              </h2>

              {tools.length === 0 ? (
                <div className="card-apple p-12 text-center">
                  <LucideIcons.Package className="w-16 h-16 text-apple-300 mx-auto mb-4" />
                  <p className="text-apple-600 dark:text-apple-400 text-lg">
                    No tools available in this category yet.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tools.map((tool) => (
                    <Link key={tool.id} href={`/tools/${tool.slug}`}>
                      <div className="card-apple p-6 hover:shadow-apple-lg cursor-pointer group h-full">
                        <div className="flex items-start gap-4 mb-4">
                          <div
                            className="p-3 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform"
                            style={{
                              backgroundColor: tool.color + '20',
                            }}
                          >
                            <Icon name={tool.icon} size={24} color={tool.color} />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-apple-950 dark:text-apple-50 text-lg mb-1 group-hover:text-apple-blue transition-colors">
                              {tool.name}
                            </h3>
                            <p className="text-apple-muted text-sm line-clamp-2">
                              {tool.description}
                            </p>
                          </div>
                        </div>

                        {/* Keywords */}
                        <div className="flex flex-wrap gap-2">
                          {tool.keywords.slice(0, 3).map((keyword) => (
                            <span
                              key={keyword}
                              className="text-xs px-2 py-1 rounded-full bg-apple-blue/10 text-apple-blue dark:bg-apple-blue/20"
                            >
                              {keyword}
                            </span>
                          ))}
                          {tool.keywords.length > 3 && (
                            <span className="text-xs px-2 py-1 text-apple-muted">
                              +{tool.keywords.length - 3} more
                            </span>
                          )}
                        </div>

                        {/* Hover indicator */}
                        <div className="mt-4 flex items-center text-apple-blue text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Use Tool <LucideIcons.ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
    </BaseLayout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const configPath = path.join(process.cwd(), 'public', 'config', 'categories-config.json');
    const categoriesData = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as CategoriesConfig;

    const paths = [];

    // Add main category paths
    for (const mainCat of categoriesData.mainCategories) {
      paths.push({
        params: {
          slug: [mainCat.slug],
        },
      });
    }

    // Add sub-category paths
    for (const subCat of categoriesData.subCategories) {
      const mainCat = categoriesData.mainCategories.find((m) => m.id === subCat.parentId);
      if (mainCat) {
        paths.push({
          params: {
            slug: [mainCat.slug, subCat.slug],
          },
        });
      }
    }

    return {
      paths,
      fallback: 'blocking',
    };
  } catch (error) {
    console.error('Error generating category paths:', error);
    return {
      paths: [],
      fallback: 'blocking',
    };
  }
};

export const getStaticProps: GetStaticProps<CategoryPageProps> = async (context) => {
  try {
    const { slug } = context.params as { slug: string[] };

    const configPath = path.join(process.cwd(), 'public', 'config', 'categories-config.json');
    const toolsPath = path.join(process.cwd(), 'public', 'config', 'tools-config.json');

    const allCategories = JSON.parse(
      fs.readFileSync(configPath, 'utf-8')
    ) as CategoriesConfig;
    const allTools = JSON.parse(fs.readFileSync(toolsPath, 'utf-8')) as ToolsConfig;

    const mainCategorySlug = slug[0];
    const subCategorySlug = slug[1];

    const mainCategory = allCategories.mainCategories.find(
      (m) => m.slug === mainCategorySlug
    );

    if (!mainCategory) {
      return {
        notFound: true,
      };
    }

    let subCategory: SubCategory | null = null;
    let tools: Tool[] = [];

    if (subCategorySlug) {
      subCategory = allCategories.subCategories.find(
        (s) => s.slug === subCategorySlug && s.parentId === mainCategory.id
      ) || null;

      if (!subCategory) {
        return {
          notFound: true,
        };
      }

      // Get tools for this sub-category
      tools = allTools.tools.filter((t) => t.subCategoryId === subCategory?.id);
    } else {
      // Get all tools for this main category
      const subCategoryIds = allCategories.subCategories
        .filter((s) => s.parentId === mainCategory.id)
        .map((s) => s.id);

      tools = allTools.tools.filter((t) => subCategoryIds.includes(t.subCategoryId));
    }

    return {
      props: {
        mainCategory,
        subCategory,
        tools,
        allCategories,
      },
      revalidate: 60 * 60, // Revalidate every hour
    };
  } catch (error) {
    console.error('Error generating category page:', error);
    return {
      notFound: true,
    };
  }
};
