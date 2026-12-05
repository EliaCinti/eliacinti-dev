import { AppProvider, useApp } from './contexts/AppContext';
import { ScrollProgress } from './components/ScrollProgress';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ProjectDirectory } from './components/ProjectDirectory';
import { About } from './components/About';
import { ContactFooter } from './components/ContactFooter';

function SiteShell() {
  const { copy } = useApp();

  return (
    <div className="min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)]">
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-on)]"
      >
        {copy.skipToContent}
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <FeaturedProjects />
        <ProjectDirectory />
        <About />
      </main>
      <ContactFooter />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <SiteShell />
    </AppProvider>
  );
}
