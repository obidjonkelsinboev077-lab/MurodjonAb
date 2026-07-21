import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'A Father\'s Legacy - Premium Tribute Website',
  description: 'An award-winning, cinematic tribute dedicated to the man who built our foundation.',
  keywords: 'tribute, legacy, father, family, memorial',
  openGraph: {
    title: 'A Father\'s Legacy',
    description: 'An award-winning, cinematic tribute dedicated to your father.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@300;400;500;600;700&display=swap" rel="preload" as="style" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-dark text-white antialiased">
        {children}
      </body>
    </html>
  );
}
