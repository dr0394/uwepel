import { useParams } from 'react-router-dom';
import ArticleTemplate from '../components/article/ArticleTemplate';
import NotFound from './NotFound';
import { getPage, pagePath, relatedPages } from '../content';
import { breadcrumbJsonLd, faqJsonLd, useSeo } from '../lib/seo';

export default function LandingPage() {
  const { slug } = useParams();
  const page = getPage(slug);

  if (!page) return <NotFound />;
  return <LandingPageContent key={page.slug} slug={page.slug} />;
}

function LandingPageContent({ slug }: { slug: string }) {
  const page = getPage(slug)!;
  const breadcrumbs = [
    { name: 'Start', path: '/' },
    { name: page.title, path: pagePath(page) },
  ];

  useSeo({
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keyword,
    path: pagePath(page),
    jsonLd: [faqJsonLd(page.faqs), breadcrumbJsonLd(breadcrumbs)],
  });

  return (
    <ArticleTemplate
      item={page}
      variant="page"
      eyebrow={page.title}
      breadcrumbs={breadcrumbs}
      relatedTitle="Weitere Themen"
      related={relatedPages(page).map((p) => ({ title: p.title, path: pagePath(p) }))}
    />
  );
}
