
import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../index.css'; // Importing global styles
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LanguageProvider } from '../lib/context';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pet Parrot World | Premium Supplies, Toys & Organic Food',
  description: 'Pet Parrot World is your premier destination for vet-approved parrot food, durable toys, and spacious cages. Shop organic pellets and enrichment gear today.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-white font-sans text-gray-900 flex flex-col`}>
        <LanguageProvider>
           <Navbar />
           <main className="flex-grow">{children}</main>
           <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
