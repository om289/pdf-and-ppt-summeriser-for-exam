'use client';

import { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';

export default function Home() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setError('');
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.ms-powerpoint'];
    if (validTypes.includes(selectedFile.type) || selectedFile.name.match(/\.(pdf|pptx)$/i)) {
      setFile(selectedFile);
    } else {
      setError('Invalid file type. Please upload a PDF or PPTX.');
    }
  };

  const handleProcess = async () => {
    if (!file) return;
    
    setLoading(true);
    setSummary('');
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process file');
      }

      setSummary(data.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem 0', display: 'flex', flexDirection: 'column', gap: '2rem', flex: 1 }}>
      
      {!summary && (
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Master Your Exams</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            Upload your PDF study guides or PowerPoint slides. Our AI will automatically extract key concepts, answer built-in questions, and summarize the material for you.
          </p>
        </div>
      )}

      {/* Upload Zone */}
      {!summary && !loading && (
        <div 
          className="glass-panel"
          style={{ 
            padding: '4rem 2rem', 
            textAlign: 'center', 
            borderStyle: 'dashed', 
            borderWidth: '2px', 
            borderColor: dragActive ? 'var(--primary-color)' : 'rgba(255,255,255,0.2)',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            accept=".pdf,.pptx" 
            onChange={handleChange} 
            style={{ display: 'none' }} 
          />
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
          <h3 style={{ margin: '0 0 1rem 0' }}>
            {file ? file.name : "Drag & Drop your PDF or PPTX here"}
          </h3>
          <p>{file ? "Click 'Generate Study Guide' to begin" : "or click to browse your device"}</p>
          
          {file && (
            <button 
              className="btn" 
              style={{ marginTop: '2rem', padding: '1rem 2rem', fontSize: '1.1rem' }}
              onClick={(e) => { e.stopPropagation(); handleProcess(); }}
            >
              Generate Study Guide ✨
            </button>
          )}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center' }}>
          <div className="spinner" style={{ fontSize: '3rem', animation: 'spin 2s linear infinite', marginBottom: '1rem', display: 'inline-block' }}>⚙️</div>
          <h3>Analyzing Document...</h3>
          <p>Extracting text, finding questions, and searching the cloud for concepts...</p>
          <style>{`
            @keyframes spin { 100% { transform: rotate(360deg); } }
          `}</style>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: 'var(--radius-md)', border: '1px solid rgba(239, 68, 68, 0.2)', textAlign: 'center' }}>
          {error}
        </div>
      )}

      {/* Summary View */}
      {summary && !loading && (
        <div className="glass-panel summary-container" style={{ padding: '3rem', position: 'relative' }}>
          
          <div style={{ position: 'absolute', top: '2rem', right: '2rem', display: 'flex', gap: '1rem' }}>
            <button 
              className="btn"
              style={{ background: 'var(--bg-accent)' }}
              onClick={() => { setSummary(''); setFile(null); }}
            >
              Upload Another
            </button>
            <button 
              className="btn"
              style={{ background: 'var(--primary-color)' }}
              onClick={async () => {
                 // Dynamically import to avoid Next.js Server Components issues with window objects
                 const html2pdf = (await import('html2pdf.js')).default;
                 const element = document.getElementById('summary-content');
                 const opt = {
                   margin:       0.5,
                   filename:     (file ? file.name.split('.')[0] : 'exam') + '-study-guide.pdf',
                   image:        { type: 'jpeg', quality: 0.98 },
                   html2canvas:  { scale: 2 },
                   jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
                 };
                 html2pdf().set(opt).from(element).save();
              }}
            >
              Download PDF 📥
            </button>
          </div>
          
          <div id="summary-content" style={{ padding: '2rem', background: '#ffffff', color: '#111111', borderRadius: '8px' }}>
            <h2 style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '2rem', color: '#1e293b' }}>
              Study Guide
            </h2>
            <div className="markdown-body">
              <ReactMarkdown>{summary}</ReactMarkdown>
            </div>
          </div>

          <style>{`
            .markdown-body {
              color: #1a202c;
              font-size: 1.1rem;
              line-height: 1.7;
            }
            .markdown-body h1, .markdown-body h2, .markdown-body h3 {
              margin-top: 2rem;
              margin-bottom: 1rem;
              color: #2d3748;
              border-bottom: none;
            }
            .markdown-body p {
              color: #2d3748;
              margin-bottom: 1.2rem;
            }
            .markdown-body ul, .markdown-body ol {
              margin-left: 1.5rem;
              margin-bottom: 1.5rem;
              color: #2d3748;
            }
            .markdown-body li {
              margin-bottom: 0.5rem;
            }
            .markdown-body strong {
              color: #1a202c;
              font-weight: 700;
            }
          `}</style>
        </div>
      )}

    </div>
  );
}
