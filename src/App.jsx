import { Suspense } from 'react';
import Scene from './components/Scene';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';

function App() {
  return (
    <>
      <Suspense fallback={
        <div style={{
          color: 'var(--accent-cyan)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          fontFamily: 'Space Grotesk, sans-serif',
          letterSpacing: '0.2rem',
          textTransform: 'uppercase'
        }}>
          Sequencing DNA Sandbox...
        </div>
      }>
        <Scene />
      </Suspense>

      <main className="layout-container">
        <Hero />
        <Experience />
        <Projects />
        <Education />

        <footer style={{
          textAlign: 'center',
          padding: '4rem 0 2rem 0',
          color: 'var(--text-secondary)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          marginTop: '4rem'
        }}>
          <p style={{ letterSpacing: '0.1em', fontSize: '0.9rem' }}>
            © 2026 Jemsy Albi Maria. Initiating the future of Biotechnology.
          </p>
        </footer>
      </main>
    </>
  );
}

export default App;
