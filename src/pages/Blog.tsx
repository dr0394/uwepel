import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { posts, postPath } from '../content';
import { SITE_URL, breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function Blog() {
  useSeo({
    title: 'Blog: Fachbeiträge zu Steuerstreit & Steuerstrafrecht | KanzleiPel',
    description:
      'Fachbeiträge von Rechtsanwalt Uwe Pel zu Haftungsbescheiden, Fördermittelrückforderungen und dem Verhalten gegenüber der Steuerfahndung.',
    path: '/blog',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'KanzleiPel Fachbeiträge',
        url: `${SITE_URL}/blog`,
        blogPost: posts.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.h1,
          url: `${SITE_URL}${postPath(p)}`,
        })),
      },
      breadcrumbJsonLd([
        { name: 'Start', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
    ],
  });

  return (
    <div className="wrap-long-words">
      <header className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm font-semibold">
            Blog
          </span>
          <h1 className="text-[1.75rem] sm:text-5xl font-bold text-white mb-6 leading-tight">
            Fachbeiträge zu Steuerstreit und Steuerstrafrecht
          </h1>
          <p className="text-base sm:text-xl text-dark-200 max-w-3xl mx-auto leading-relaxed">
            Praxisnahe Einordnungen von Rechtsanwalt Uwe Pel zur Abwehr behördlicher und steuerlicher Forderungen.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={postPath(post)}
                className="group flex flex-col min-w-0 bg-white border-2 border-primary-200 rounded-lg p-6 sm:p-8 hover:border-primary-500 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-primary-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FileText size={28} className="text-dark-950" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-dark-950 mb-3">{post.title}</h2>
                <p className="text-dark-700 leading-relaxed mb-6 flex-1">{post.metaDescription}</p>
                <span className="inline-flex items-center gap-2 text-primary-700 font-semibold">
                  Weiterlesen
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
