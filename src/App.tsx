import { ArrowLeft } from 'lucide-react';
import { RouterProvider, useRouter, Link } from './components/RouterLink';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ForBrandsPage } from './pages/ForBrandsPage';
import { ForCreatorsPage } from './pages/ForCreatorsPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustryPage } from './pages/IndustryPage';
import { InsightsPage } from './pages/InsightsPage';
import { ArticlePage } from './pages/ArticlePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function PageSwitch() {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/for-brands') return <ForBrandsPage />;
  if (pathname === '/for-creators') return <ForCreatorsPage />;
  if (pathname === '/services') return <ServicesPage />;
  if (pathname === '/industries/technology') return <IndustryPage vertical="technology" />;
  if (pathname === '/industries/gaming') return <IndustryPage vertical="gaming" />;
  if (pathname === '/insights') return <InsightsPage />;
  if (pathname.startsWith('/insights/')) {
    const slug = pathname.slice('/insights/'.length);
    return <ArticlePage slug={slug} />;
  }
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/privacy') return <LegalPage type="privacy" />;
  if (pathname === '/terms') return <LegalPage type="terms" />;

  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-24 space-y-6">
      <p className="bb-eyebrow text-[var(--color-cobalt)]">Page not found</p>
      <h1 className="bb-h1 text-[var(--color-ink)]">We could not find that page.</h1>
      <p className="text-[1rem] text-[var(--color-slate-blue)] max-w-md">
        The link may have moved or been mistyped. Head back home or explore our pathways for brands and creators.
      </p>
      <div className="flex flex-wrap gap-3.5 pt-2">
        <Link to="/" className="bb-btn-primary">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return home</span>
        </Link>
        <Link to="/contact" className="bb-btn-secondary">
          <span>Contact BrandBramble</span>
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[var(--color-ivory)] text-[var(--color-ink)]">
        <Header />
        <main className="flex-1">
          <PageSwitch />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
