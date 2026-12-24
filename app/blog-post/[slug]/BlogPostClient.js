'use client';

import { useEffect, useRef, useState } from 'react';

export default function BlogPostClient({ children }) {
  const containerRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(1200);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);

    const revealElements = containerRef.current?.querySelectorAll('.reveal');
    if (revealElements && revealElements.length > 0) {
      const observerOptions = { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0 };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
          else entry.target.classList.remove('in-view');
        });
      }, observerOptions);

      revealElements.forEach((el) => observer.observe(el));

      return () => {
        window.removeEventListener('resize', handleResize);
        revealElements.forEach((el) => observer.unobserve(el));
      };
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  return (
    <div 
      className="page active" 
      id="pg-blog-post" 
      ref={containerRef}
      style={{ '--dynamic-px': isMobile ? '20px' : 'clamp(38px, 6vw, 80px)' }}
    >
      <style jsx global>{`
        /* Import requested font */
        @import url('https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;600;700&display=swap');

        .article-hero, .article-body {
          padding-left: var(--dynamic-px) !important;
          padding-right: var(--dynamic-px) !important;
          box-sizing: border-box !important;
        }

        /* Enforce Work Sans strictly and apply 760px width constraint from top to bottom */
        .article-wrap, .article-content {
          font-family: 'Work Sans', sans-serif !important;
          font-style: normal !important;
          font-weight: 400 !important;
          width: 100% !important;
          max-width: 760px !important;
          margin: 0 auto !important;
          box-sizing: border-box !important;
          overflow-x: hidden !important; /* Prevents horizontal blowout */
        }

        /* STRIPPED GLOBAL BREAKING: Ensure all children obey normal wrapping rules */
        .article-wrap *, .article-content * {
          box-sizing: border-box !important;
          font-family: 'Work Sans', sans-serif !important;
          white-space: normal !important; 
          word-break: normal !important; 
          overflow-wrap: normal !important;
          -webkit-hyphens: none !important;
          -moz-hyphens: none !important;
          -ms-hyphens: none !important;
          hyphens: none !important;
        }

        /* 
          Target all Quill-injected P tags 
          text-align: justify creates the block paragraph look
        */
        .article-content {
          color: var(--mid, #d1d5db) !important;
        }

        .article-content p,
        .article-content p *,
        .article-content li,
        .article-content li * {
          color: var(--mid, #d1d5db) !important;
        }

        .article-content p {
          text-align: justify;
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 24px;
          width: 100%;
          display: block;
        }

        .article-content p:has(br):empty,
        .article-content p:empty {
          min-height: 1.8em !important;
          margin-bottom: 24px !important;
        }

        .article-wrap h1, .article-content h2, .article-content h3 { 
          font-weight: 700 !important; 
          color: #fff !important;
          text-align: left !important;
        }

        .article-content h2 *,
        .article-content h3 * {
          color: #fff !important;
        }

        .article-content p a,
        .article-content li a {
          color: #60a5fa !important;
        }

        .article-content h2, .article-content h3 {
          font-size: clamp(24px, 4vw, 30px) !important; 
          letter-spacing: -.02em !important; 
          margin: 48px 0 24px !important; 
        }

        .article-content img {
          width: 100% !important; 
          max-width: 100% !important;
          border-radius: 8px !important; 
          height: auto !important;
          display: block !important;
        }

        .article-content img {
          margin: 32px 0 !important; 
        }

        .article-content ul,
        .article-content ol {
          margin: 0 0 24px !important;
          padding-left: 1.5em !important;
        }

        .article-content li {
          margin-bottom: 0.6em;
          padding-left: 0.25em;
          line-height: 1.7;
        }

        .article-content li::marker {
          color: var(--sage, #93c4b3);
          font-size: 1.15em;
          font-weight: 700;
        }

        /* 
          Target Quill's Native Blockquote tool to act exactly as the requested article-callout 
        */
        .article-content blockquote { 
          width: 100% !important; 
          max-width: 100% !important;
          margin: 38px 0 !important; 
          border-left: 3px solid var(--sage, #6c8a7b) !important; 
          padding-left: 20px !important; 
          background: transparent !important;
          display: block !important;
        }
        
        .article-content blockquote p { 
          font-style: italic !important; 
          font-size: 18px !important; 
          color: #fff !important; 
          margin: 0 !important;
          text-align: left !important; /* Quotes look better left-aligned rather than justified */
        }

        /* Support for alignment classes injected by Quill */
        .article-content .ql-align-center { text-align: center !important; }
        .article-content .ql-align-right { text-align: right !important; }
        .article-content .ql-align-justify { text-align: justify !important; }
      `}</style>
      {children}
    </div>
  );
}