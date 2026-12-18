import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { ErrorState } from './components/ErrorState';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Research } from './components/Research';
import { SkeletonLoader } from './components/SkeletonLoader';
import { Skills } from './components/Skills';
import { Teaching } from './components/Teaching';
import { useContent } from './hooks/useContent';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { content, loading, error, retry } = useContent();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-fg)]"
      >
        Skip to main content
      </a>

      <Navbar
        monogram={content?.profile.monogram ?? 'MH'}
        name={content?.profile.name ?? 'Mohammad Muntasir Haque'}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main" className="mx-auto max-w-[1000px] px-5 sm:px-8">
        {loading ? <SkeletonLoader /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={retry} /> : null}
        {!loading && !error && content ? (
          <>
            <Hero profile={content.profile} />
            <About about={content.about} />
            <Teaching teaching={content.teaching} />
            <Research research={content.research} />
            <Projects projects={content.projects} />
            <Experience experience={content.experience} />
            <Education education={content.education} />
            <Skills skills={content.skills} />
            <Certifications certifications={content.certifications} />
            <Contact profile={content.profile} />
          </>
        ) : null}
      </main>

      {content ? <Footer profile={content.profile} /> : null}
    </div>
  );
}

export default App;
