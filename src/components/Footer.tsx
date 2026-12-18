import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { internationalPages, pageGroups, pagePath, posts, postPath } from '../content';

const linkClass = 'text-sm text-dark-300 hover:text-primary-400 transition-colors';
const headingClass = 'text-white font-semibold mb-4';

export default function Footer() {
  return (
    <footer className="bg-dark-950 text-dark-300 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to="/" className="text-2xl font-bold text-white tracking-tight hover:text-primary-400 transition-colors">
              KanzleiPel
            </Link>
            <p className="mt-4 text-sm leading-relaxed max-w-xs">
              Bundesweite Vertretung bei Steuerstreit, Steuerstrafrecht, Haftung und Vollstreckung – auch bei
              internationalen Sachverhalten.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="flex-shrink-0 mt-0.5 text-primary-500" />
                Friesenstraße 100, 46149 Oberhausen
              </li>
              <li>
                <a href="tel:+492088842871" className="flex items-center gap-3 hover:text-primary-400 transition-colors">
                  <Phone size={16} className="text-primary-500" />
                  +49 208 / 884 2871
                </a>
              </li>
              <li>
                <a href="mailto:Uwe.pel@kanzleipel.de" className="flex items-center gap-3 break-all hover:text-primary-400 transition-colors">
                  <Mail size={16} className="text-primary-500" />
                  Uwe.pel@kanzleipel.de
                </a>
              </li>
            </ul>
          </div>

          {pageGroups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="min-w-0">
              <p className={headingClass}>{group.title}</p>
              <ul className="space-y-2">
                {group.items.map((page) => (
                  <li key={page.slug}>
                    <Link to={pagePath(page)} className={linkClass}>
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="min-w-0">
            <nav aria-label="International">
              <p className={headingClass}>International</p>
              <ul className="space-y-2 mb-8">
                {internationalPages.map((page) => (
                  <li key={page.slug}>
                    <Link to={pagePath(page)} className={linkClass}>
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Blog">
              <p className={headingClass}>
                <Link to="/blog" className="hover:text-primary-400 transition-colors">
                  Blog
                </Link>
              </p>
              <ul className="space-y-2">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link to={postPath(post)} className={linkClass}>
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="text-sm">© {new Date().getFullYear()} KanzleiPel. Alle Rechte vorbehalten.</div>
          <div className="flex gap-6 text-sm">
            <Link to="/impressum" className="hover:text-primary-400 transition-colors">
              Impressum
            </Link>
            <Link to="/datenschutz" className="hover:text-primary-400 transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
