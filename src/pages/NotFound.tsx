import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo';

export default function NotFound() {
  useSeo({
    title: 'Seite nicht gefunden | KanzleiPel',
    description: 'Die angeforderte Seite wurde nicht gefunden.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="pt-32 sm:pt-40 pb-20 sm:pb-32 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950 text-center">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">Seite nicht gefunden</h1>
        <p className="text-xl text-dark-200 mb-10">Die angeforderte Seite existiert nicht oder wurde verschoben.</p>
        <Link
          to="/"
          className="inline-block bg-primary-500 hover:bg-primary-600 text-dark-950 px-8 py-4 rounded-full font-semibold text-lg transition-all"
        >
          Zur Startseite
        </Link>
      </div>
    </section>
  );
}
