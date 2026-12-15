import { Route, Routes, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import LandingPage from './pages/LandingPage';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';
import { useSeo } from './lib/seo';

function LegalPage({ page }: { page: 'impressum' | 'datenschutz' }) {
  const navigate = useNavigate();
  const title = page === 'impressum' ? 'Impressum' : 'Datenschutzerklärung';

  useSeo({
    title: `${title} | KanzleiPel`,
    description: `${title} der Kanzlei Rechtsanwalt Uwe Pel, Oberhausen.`,
    path: `/${page}`,
  });

  const Page = page === 'impressum' ? Impressum : Datenschutz;
  return (
    <div className="pt-20">
      <Page onBack={() => navigate('/')} />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="impressum" element={<LegalPage page="impressum" />} />
        <Route path="datenschutz" element={<LegalPage page="datenschutz" />} />
        <Route path=":slug" element={<LandingPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
