import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { MainCategory, SubCategory } from '@/types';
import { Icon } from '@/components/Common';
import * as LucideIcons from 'lucide-react';

interface NavbarProps {
  mainCategories: MainCategory[];
  subCategories: SubCategory[];
}

export function Navbar({ mainCategories, subCategories }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const getCategorySubItems = (parentId: string) => {
    return subCategories
      .filter((sub) => sub.parentId === parentId)
      .sort((a, b) => a.order - b.order);
  };

  return (
    <nav className="card-apple border-0 sticky top-0 z-40 rounded-none shadow-apple-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 font-bold text-lg text-apple-950">
            <div className="w-8 h-8 bg-gradient-to-br from-apple-blue to-apple-blue/80 text-white rounded-lg flex items-center justify-center">
              <LucideIcons.Zap className="w-5 h-5" />
            </div>
            <span className="font-semibold">ToolsHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {mainCategories.map((category) => {
              const subItems = getCategorySubItems(category.id);
              return (
                <div key={category.id} className="relative group">
                  <Link
                    href={`/category/${category.slug}`}
                    className="px-4 py-2 text-apple-600 hover:text-apple-blue font-medium text-sm flex items-center transition-apple rounded-lg hover:bg-apple-50"
                  >
                    <Icon name={category.icon} size={16} className="mr-2" />
                    {category.label}
                    <LucideIcons.ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform" />
                  </Link>

                  {/* Dropdown */}
                  <div className="hidden group-hover:block absolute left-0 mt-0 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-apple-md border border-apple-200 py-3 z-10 animate-slide-down">
                    {subItems.map((subItem) => (
                      <Link
                        key={subItem.id}
                        href={`/category/${category.slug}/${subItem.slug}`}
                        className="block px-4 py-2.5 text-sm text-apple-600 hover:bg-apple-50 hover:text-apple-blue transition-colors"
                      >
                        <Icon name={subItem.icon} size={14} className="inline mr-2" />
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden sm:flex flex-1 mx-6 max-w-xs">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="input-apple w-full"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-apple-muted hover:text-apple-blue transition-colors"
              >
                <LucideIcons.Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-apple-600 hover:text-apple-blue transition-colors"
          >
            <LucideIcons.Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-apple-200 space-y-4 animate-slide-down">
            <form onSubmit={handleSearch} className="py-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tools..."
                  className="input-apple w-full"
                />
              </div>
            </form>

            <div className="space-y-1">
              {mainCategories.map((category) => {
                const subItems = getCategorySubItems(category.id);
                const isExpanded = expandedCategory === category.id;

                return (
                  <div key={category.id}>
                    <button
                      onClick={() =>
                        setExpandedCategory(isExpanded ? null : category.id)
                      }
                      className="w-full text-left px-4 py-2.5 text-apple-600 hover:text-apple-blue hover:bg-apple-50 font-medium text-sm flex items-center justify-between transition-colors rounded-lg"
                    >
                      <span className="flex items-center">
                        <Icon name={category.icon} size={16} className="mr-2" />
                        {category.label}
                      </span>
                      <LucideIcons.ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="bg-apple-50 rounded-lg mt-1">
                        {subItems.map((subItem) => (
                          <Link
                            key={subItem.id}
                            href={`/category/${category.slug}/${subItem.slug}`}
                            className="block px-6 py-2.5 text-sm text-apple-600 hover:text-apple-blue hover:bg-apple-100 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <Icon name={subItem.icon} size={14} className="inline mr-2" />
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-white to-apple-50 border-t border-apple-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-apple-blue to-apple-blue/80 text-white rounded-lg flex items-center justify-center">
                <LucideIcons.Zap className="w-5 h-5" />
              </div>
              <span className="font-semibold text-apple-950">ToolsHub</span>
            </div>
            <p className="text-sm text-apple-muted">
              Free, powerful online tools for developers and creators.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-apple-950 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tools" className="text-apple-muted hover:text-apple-blue transition-colors">
                  All Tools
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-apple-muted hover:text-apple-blue transition-colors">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-apple-950 mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-apple-muted hover:text-apple-blue transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-apple-muted hover:text-apple-blue transition-colors">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-apple-950 mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-apple-muted hover:text-apple-blue transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-apple-muted hover:text-apple-blue transition-colors">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-apple-200 pt-8">
          <p className="text-center text-sm text-apple-muted">
            © {currentYear} ToolsHub. Built with ❤️ for the community.
          </p>
        </div>
      </div>
    </footer>
  );
}
