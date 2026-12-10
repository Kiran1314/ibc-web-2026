import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import Script from 'next/script';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;600;700;800;900&family=Work+Sans:wght@400;500;600&display=swap';

// Combined both head and body theme initialization into a single script
const THEME_SCRIPT = `try{if(localStorage.getItem('ibc-theme')==='light'){document.documentElement.classList.add('theme-light');document.body.classList.add('theme-light');}}catch(e){}`;

const ANALYTICS_SCRIPT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EMS7QSYGCS');`;

export const metadata = {
  title: 'Brand Listening: How AI is Changing Market Research | IBC Studio',
  description: 'IBC Studio is a Dubai media production house.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={FONTS} rel="stylesheet" />
        
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>
        {/* Pass inline scripts as children to next/script to prevent React DOM warnings */}
        <Script id="theme-init-script">
          {THEME_SCRIPT}
        </Script>

        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=G-EMS7QSYGCS" 
          strategy="afterInteractive" 
        />
        <Script id="google-analytics">
          {ANALYTICS_SCRIPT}
        </Script>
        
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}