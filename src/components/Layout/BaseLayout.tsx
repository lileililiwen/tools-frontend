import React, { ReactNode, useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Navbar, Footer } from '@/components/Layout';
import { MainCategory, SubCategory } from '@/types';
import { getBaseUrl } from '@/lib/url';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export default function Layout({
  children,
  title = 'ToolsHub - Free Online Tools',
  description = 'Discover a collection of free online tools for developers, webmasters, and everyday users.',
  ogImage,
  noIndex = false,
}: LayoutProps) {
  const router = useRouter();
  const [mainCategories, setMainCategories] = useState<MainCategory[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [baseUrl, setBaseUrl] = useState<string>('');

  useEffect(() => {
    // Set base URL from current origin (dynamic port detection)
    setBaseUrl(getBaseUrl());

    const loadCategories = async () => {
      try {
        const res = await fetch('/config/categories-config.json');
        if (res.ok) {
          const data = await res.json();
          setMainCategories(data.mainCategories);
          setSubCategories(data.subCategories);
        }
      } catch (error) {
        console.error('Failed to load categories:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  const canonicalUrl = `${baseUrl}${router.asPath.split('?')[0]}`;
  const finalOgImage = ogImage || `${baseUrl}/og-image.png`;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={finalOgImage} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
        {noIndex && <meta name="robots" content="noindex, nofollow" />}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="flex flex-col min-h-screen bg-white">
        {!loading && <Navbar mainCategories={mainCategories} subCategories={subCategories} />}
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </>
  );
}
