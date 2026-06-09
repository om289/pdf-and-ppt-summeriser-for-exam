import './globals.css';

export const metadata = {
  title: 'ExamPrep AI | Document Summariser',
  description: 'AI-powered study notes and exam preparation from your PDFs and PPTs.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="glass-panel" style={{ borderRadius: 0, borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '1.25rem 2rem' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 0 }}>
            <h2 style={{ margin: 0, fontSize: '1.5rem', background: 'linear-gradient(135deg, #a5b4fc, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              ExamPrep AI
            </h2>
            <nav>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Smart Summaries & Q&A</span>
            </nav>
          </div>
        </header>

        <main className="main-content container">
          {children}
        </main>

        <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} ExamPrep AI. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
