'use client';

import { portfolioData } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="py-8 text-center text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm">
          © {new Date().getFullYear()} {portfolioData.personal.name}. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
