import { useState } from 'react';
import { MapPin } from 'lucide-react';

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.682946!2d6.8537!3d51.4852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b8c16b8b8b8b8b%3A0x0!2zRnJpZXNlbnN0cmHDn2UgMTAwLCA0NjE0OSBPYmVyaGF1c2VuLCBHZXJtYW55!5e0!3m2!1sde!2sde!4v1234567890';

const ROUTE_URL =
  'https://www.google.com/maps/search/?api=1&query=Friesenstra%C3%9Fe%20100%2C%2046149%20Oberhausen';

// Google Maps wird erst nach Klick geladen. Vorher geht keine Anfrage an Google.
export default function ConsentMap() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        src={MAP_SRC}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '300px' }}
        className="sm:min-h-[400px] lg:min-h-[500px]"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="KanzleiPel Standort"
      />
    );
  }

  return (
    <div className="h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] flex flex-col items-center justify-center text-center p-8 bg-primary-50">
      <MapPin size={40} className="text-primary-500 mb-4" />
      <p className="font-semibold text-dark-950">Friesenstraße 100, 46149 Oberhausen</p>
      <p className="text-sm text-dark-700 mt-3 mb-6 max-w-sm">
        Wenn Sie die Karte laden, werden Daten wie Ihre IP-Adresse an Google übertragen,
        auch in die USA. Mehr dazu in der{' '}
        <a
          href="https://policies.google.com/privacy?hl=de"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:text-primary-700 underline"
        >
          Datenschutzerklärung von Google
        </a>
        .
      </p>
      <button
        onClick={() => setLoaded(true)}
        className="bg-primary-500 hover:bg-primary-600 text-white rounded-lg px-6 py-3 font-semibold transition-all"
      >
        Karte laden
      </button>
      <a
        href={ROUTE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-sm text-primary-600 hover:text-primary-700 underline"
      >
        In Google Maps öffnen
      </a>
    </div>
  );
}
