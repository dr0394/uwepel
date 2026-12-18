import { Link } from 'react-router-dom';
import { ChevronRight, ChevronDown, Phone, Mail, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ContentItem } from '../../content';
import { useContactForm } from '../../lib/contactForm';

export interface Crumb {
  name: string;
  path: string;
}

export interface RelatedLink {
  title: string;
  path: string;
  description?: string;
}

interface ArticleTemplateProps {
  item: ContentItem;
  eyebrow: string;
  breadcrumbs: Crumb[];
  relatedTitle: string;
  related: RelatedLink[];
  variant: 'page' | 'post';
  footerSlot?: ReactNode;
}

const positioning = [
  'Es werden ausschließlich Mandate mit streitigem Charakter übernommen',
  'Keine klassische laufende Deklarationsberatung',
  'Bundesweite Vertretung – auch bei internationalen Sachverhalten',
];

export default function ArticleTemplate({
  item,
  eyebrow,
  breadcrumbs,
  relatedTitle,
  related,
  variant,
  footerSlot,
}: ArticleTemplateProps) {
  const openForm = useContactForm();

  return (
    <article className="wrap-long-words">
      {/* Hero */}
      <header className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-dark-300">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1 min-w-0">
                  {i > 0 && <ChevronRight size={14} className="text-dark-500" />}
                  {i < breadcrumbs.length - 1 ? (
                    <Link to={crumb.path} className="hover:text-primary-400 transition-colors">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span className="text-primary-400 break-words" aria-current="page">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-2 min-w-0">
              <span className="inline-block px-4 py-1.5 mb-6 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm font-semibold">
                {eyebrow}
              </span>
              <h1 className="text-[1.75rem] sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                {item.h1}
              </h1>
              <div className="space-y-4 mb-8">
                {item.intro.map((p, i) => (
                  <p key={i} className="text-base sm:text-lg text-dark-200 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={openForm}
                  className="bg-primary-500 hover:bg-primary-600 text-dark-950 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all hover:shadow-lg hover:shadow-primary-500/30"
                >
                  Jetzt vertraulich anfragen
                </button>
                <a
                  href="tel:+492088842871"
                  className="inline-flex items-center justify-center gap-2 border-2 border-dark-700 hover:border-primary-500 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all"
                >
                  <Phone size={20} />
                  0208 / 884 2871
                </a>
              </div>
            </div>

            <div className="min-w-0 p-5 sm:p-6 bg-primary-500/10 backdrop-blur border-2 border-primary-500/40 rounded-lg">
              <p className="text-white font-bold text-lg mb-4 text-center">Klare Positionierung</p>
              <div className="space-y-3">
                {positioning.map((text) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                    <p className="text-dark-100 text-base">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="py-12 sm:py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-2 min-w-0 space-y-6 sm:space-y-8">
              {variant === 'page' ? (
                item.sections.map((section, i) => (
                  <section
                    key={section.heading}
                    className="bg-white border-2 border-primary-200 rounded-lg p-5 sm:p-8 hover:border-primary-500 transition-colors"
                  >
                    <div className="flex items-start gap-3 sm:gap-4 mb-4">
                      <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 bg-primary-500 rounded-full flex items-center justify-center">
                        <span className="text-dark-950 font-bold">{i + 1}</span>
                      </div>
                      <h2 className="min-w-0 text-xl sm:text-2xl font-bold text-dark-950 pt-1">{section.heading}</h2>
                    </div>
                    {section.paragraphs.map((p, j) => (
                      <p key={j} className="text-dark-700 leading-relaxed text-base sm:text-lg sm:pl-14 mb-3 last:mb-0">
                        {p}
                      </p>
                    ))}
                  </section>
                ))
              ) : (
                <div className="bg-white border-2 border-primary-200 rounded-lg p-5 sm:p-8 lg:p-12 space-y-8 sm:space-y-10">
                  {item.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-xl sm:text-3xl font-bold text-dark-950 mb-4 pl-3 sm:pl-4 border-l-4 border-primary-500">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((p, j) => (
                        <p key={j} className="text-dark-700 leading-relaxed text-base sm:text-lg mb-3 last:mb-0">
                          {p}
                        </p>
                      ))}
                    </section>
                  ))}
                </div>
              )}

              <section className="pt-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-dark-950 mb-6">{item.faqTitle}</h2>
                <div className="space-y-4">
                  {item.faqs.map((faq, i) => (
                    <details
                      key={faq.question}
                      open={i === 0}
                      className="group bg-white border-2 border-primary-200 rounded-lg open:border-primary-500 transition-colors"
                    >
                      <summary className="flex items-center justify-between gap-3 sm:gap-4 cursor-pointer list-none p-4 sm:p-6 [&::-webkit-details-marker]:hidden">
                        <h3 className="min-w-0 text-base sm:text-lg font-bold text-dark-950">{faq.question}</h3>
                        <ChevronDown
                          size={22}
                          className="flex-shrink-0 text-primary-600 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <p className="px-4 sm:px-6 pb-4 sm:pb-6 -mt-1 sm:-mt-2 text-dark-700 leading-relaxed">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              {footerSlot}
            </div>

            <aside className="min-w-0 space-y-6 sm:space-y-8 lg:sticky lg:top-28">
              <div className="bg-dark-950 rounded-lg p-6 sm:p-8">
                <p className="text-xl sm:text-2xl font-bold text-white mb-3">Vertrauliche Ersteinschätzung</p>
                <p className="text-dark-200 mb-6 leading-relaxed">
                  Schildern Sie uns Ihr Anliegen – alle Angaben unterliegen der anwaltlichen Verschwiegenheitspflicht.
                </p>
                <div className="space-y-3 mb-6">
                  <a href="tel:+492088842871" className="flex items-center gap-3 text-dark-100 hover:text-primary-400 transition-colors">
                    <Phone size={18} className="text-primary-500" />
                    +49 208 / 884 2871
                  </a>
                  <a href="mailto:Uwe.pel@kanzleipel.de" className="flex items-center gap-3 text-dark-100 hover:text-primary-400 transition-colors break-all">
                    <Mail size={18} className="text-primary-500" />
                    Uwe.pel@kanzleipel.de
                  </a>
                </div>
                <button
                  onClick={openForm}
                  className="w-full bg-primary-500 hover:bg-primary-600 text-dark-950 rounded-full px-6 py-3 font-semibold transition-all"
                >
                  Anfrage-Formular ausfüllen
                </button>
              </div>

              <div className="bg-white border-2 border-primary-200 rounded-lg p-6 sm:p-8">
                <p className="text-xl font-bold text-dark-950 mb-4">{relatedTitle}</p>
                <ul className="space-y-3">
                  {related.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="group flex items-start gap-2 text-dark-700 hover:text-primary-700 transition-colors"
                      >
                        <ArrowRight size={16} className="flex-shrink-0 mt-1 text-primary-500 group-hover:translate-x-1 transition-transform" />
                        <span>{link.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* CTA */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-2xl sm:text-4xl font-bold text-white mb-4">Sie benötigen Unterstützung?</p>
          <p className="text-base sm:text-xl text-dark-200 mb-8">
            Kontaktieren Sie uns für eine vertrauliche Ersteinschätzung Ihrer Situation.
          </p>
          <button
            onClick={openForm}
            className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-dark-950 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all hover:shadow-lg hover:shadow-primary-500/30"
          >
            Jetzt vertraulich anfragen
          </button>
        </div>
      </section>
    </article>
  );
}
