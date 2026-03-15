import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Jahirul Islam | Professional Chef & Kitchen Helper',
  description: 'Portfolio of Jahirul Islam, a dedicated professional in the culinary industry.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased text-stone-900 bg-stone-50 max-w-[100vw] overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
