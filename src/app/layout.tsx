import type { Metadata } from 'next';
import { Barlow, Instrument_Serif } from 'next/font/google';
import './globals.css';
import Navbar from "@/components/shared/Navbar";

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Discover Colleges Intelligently',
  description: 'Compare universities, placements, fees, and outcomes.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${instrument.variable}`}>
      <body className="pt-16 font-sans bg-black text-white antialiased selection:bg-blue-600 selection:text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}