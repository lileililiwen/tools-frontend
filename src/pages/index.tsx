import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import BaseLayout from '@/components/Layout/BaseLayout';
import { Icon } from '@/components/Common';
import { Tool, MainCategory, SubCategory } from '@/types';
import * as LucideIcons from 'lucide-react';

export default function HomePage() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [categories, setCategories] = useState<MainCategory[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [loading, setLoading] = useState(true);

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
          setTools(toolsData.tools.slice(0, 6));
          setCategories(categoriesData.mainCategories);
          setSubCategories(categoriesData.subCategories);
        }
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <BaseLayout>
      {/* Hero Section */}
      <section className="gradient-hero pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Hero Content */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="mb-6 inline-block">
              <span className="px-4 py-2 rounded-full text-sm font-medium bg-apple-50 text-apple-600 border border-apple-200">
                ✨ Free Online Tools Platform
              </span>
            </div>
            
            <h1 className="heading-apple mb-6 text-apple-950">
              Everything You Need in One Place
            </h1>
            
            <p className="text-xl md:text-2xl text-apple-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Access powerful, beautiful online tools for code formatting, encryption, text processing, and more. 
              All free, always fast.
            </p>

            {/* Search */}
            <form action="/search" method="get" className="max-w-2xl mx-auto mb-12">
              <div className="flex gap-3">
                <input
                  type="text"
                  name="q"
                  placeholder="Search tools, keywords..."
                  className="input-apple flex-1 text-lg py-4"
                />
                <button
                  type="submit"
                  className="btn-apple-primary px-8 py-4 text-lg"
                >
                  <LucideIcons.Search className="w-5 h-5 inline-block mr-2" />
                  Search
                </button>
              </div>
            </form>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/tools"
                className="btn-apple-primary px-8 py-4 text-base font-semibold inline-flex items-center justify-center"
              >
                Browse All Tools
                <LucideIcons.ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <a
                href="#categories"
                className="btn-apple-secondary px-8 py-4 text-base font-semibold inline-flex items-center justify-center"
              >
                Explore Categories
                <LucideIcons.ChevronDown className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto pt-12 border-t border-apple-200">
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-2xl md:text-3xl font-bold text-apple-blue mb-2">10+</div>
              <div className="text-sm text-apple-muted">Tools Available</div>
            </div>
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-2xl md:text-3xl font-bold text-apple-blue mb-2">3</div>
              <div className="text-sm text-apple-muted">Main Categories</div>
            </div>
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-2xl md:text-3xl font-bold text-apple-blue mb-2">100%</div>
              <div className="text-sm text-apple-muted">Free Forever</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-apple-small mb-4 text-apple-950">Explore by Category</h2>
            <p className="text-lg text-apple-muted max-w-2xl mx-auto">
              Find the right tool for your needs across our main categories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category, idx) => (
              <Link key={category.id} href={`/category/${category.slug}`}>
                <div 
                  className="card-apple p-8 text-center cursor-pointer group animate-fade-in-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center group-hover:scale-110 transition-apple"
                    style={{ backgroundColor: category.color + '20' }}
                  >
                    <Icon name={category.icon} size={32} />
                  </div>
                  <h3 className="heading-apple-small mb-2 text-apple-950 group-hover:text-apple-blue transition-colors">
                    {category.label}
                  </h3>
                  <p className="text-apple-muted text-sm">
                    {subCategories.filter(s => s.parentId === category.id).length} subcategories
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tools Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-apple-50 via-white to-apple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-apple-small mb-4 text-apple-950">Popular Tools</h2>
            <p className="text-lg text-apple-muted max-w-2xl mx-auto">
              Get started with our most-used tools
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card-apple h-40 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool, idx) => (
                <Link key={tool.id} href={`/tools/${tool.slug}`}>
                  <div 
                    className="card-apple p-6 cursor-pointer animate-fade-in-up"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: tool.color + '20' }}
                      >
                        <Icon name={tool.icon} size={24} />
                      </div>
                      <LucideIcons.ArrowRight className="w-5 h-5 text-apple-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="font-semibold text-apple-950 mb-2 line-clamp-1">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-apple-muted line-clamp-2">
                      {tool.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tool.keywords.slice(0, 2).map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-1 text-xs rounded-full bg-apple-100 text-apple-600"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              href="/tools"
              className="btn-apple-primary px-8 py-3 inline-flex items-center"
            >
              View All Tools
              <LucideIcons.ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-apple-small mb-4 text-apple-950">Why Choose ToolsHub</h2>
            <p className="text-lg text-apple-muted max-w-2xl mx-auto">
              Built for simplicity, speed, and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'zap',
                title: 'Lightning Fast',
                description: 'Instant processing with zero loading delays',
              },
              {
                icon: 'lock',
                title: 'Private & Secure',
                description: 'Your data stays on your device always',
              },
              {
                icon: 'code',
                title: 'Clean Code',
                description: 'Open source and fully transparent',
              },
              {
                icon: 'heart',
                title: 'Always Free',
                description: 'No ads, no sign-ups, no subscriptions',
              },
            ].map((feature, idx) => (
              <div 
                key={idx} 
                className="card-apple p-6 text-center animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-apple-blue/10 flex items-center justify-center">
                  <Icon name={feature.icon} size={28} />
                </div>
                <h3 className="font-semibold text-apple-950 mb-2">{feature.title}</h3>
                <p className="text-sm text-apple-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-apple-blue to-apple-blue/90">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-apple text-white mb-6">Start Using Tools Today</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            No registration needed. Everything is free and ready to use right now.
          </p>
          <Link
            href="/tools"
            className="inline-flex items-center px-8 py-4 bg-white text-apple-blue rounded-lg font-semibold hover:bg-apple-50 transition-apple text-lg"
          >
            Get Started
            <LucideIcons.ArrowRight className="w-5 h-5 ml-3" />
          </Link>
        </div>
      </section>
    </BaseLayout>
  );
}
