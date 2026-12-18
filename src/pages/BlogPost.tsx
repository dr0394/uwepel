import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ArticleTemplate from '../components/article/ArticleTemplate';
import NotFound from './NotFound';
import { getPost, posts, postPath } from '../content';
import { SITE_URL, breadcrumbJsonLd, faqJsonLd, useSeo } from '../lib/seo';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) return <NotFound />;
  return <BlogPostContent key={post.slug} slug={post.slug} />;
}

function BlogPostContent({ slug }: { slug: string }) {
  const post = getPost(slug)!;
  const breadcrumbs = [
    { name: 'Start', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: postPath(post) },
  ];

  useSeo({
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keyword,
    path: postPath(post),
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.h1,
        description: post.metaDescription,
        mainEntityOfPage: `${SITE_URL}${postPath(post)}`,
        author: { '@type': 'Person', name: 'Rechtsanwalt Uwe Pel' },
        publisher: { '@type': 'Organization', name: 'KanzleiPel' },
      },
      faqJsonLd(post.faqs),
      breadcrumbJsonLd(breadcrumbs),
    ],
  });

  return (
    <ArticleTemplate
      item={post}
      variant="post"
      eyebrow="Fachbeitrag"
      breadcrumbs={breadcrumbs}
      relatedTitle="Weitere Fachbeiträge"
      related={posts.filter((p) => p.slug !== post.slug).map((p) => ({ title: p.title, path: postPath(p) }))}
      footerSlot={
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary-700 hover:text-primary-800 font-semibold transition-colors"
        >
          <ArrowLeft size={18} />
          Zurück zur Übersicht
        </Link>
      }
    />
  );
}
