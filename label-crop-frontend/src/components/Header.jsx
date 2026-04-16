'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  const tools = [
    { name: 'Meesho Label Crop', href: '/crop/meesho' },
    { name: 'Flipkart Label Crop', href: '/crop/flipkart' },
    { name: 'Amazon Label Crop', href: '/crop/amazon' },
    { name: 'Merge PDF', href: '/merge' },
    { name: 'Image to PDF', href: '/jpg-to-pdf' },
    { name: 'Compress PDF', href: '/compress' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-600">LabelCrop</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
              Home
            </Link>

            {/* Tools Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsToolsOpen(!isToolsOpen)}
                className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium flex items-center"
              >
                Tools
                <svg className={`ml-1 w-4 h-4 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isToolsOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                  <div className="py-1">
                    {tools.map((tool) => (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600"
                        onClick={() => setIsToolsOpen(false)}
                      >
                        {tool.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/#features" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
              Features
            </Link>
            <Link href="/#faq" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
              FAQ
            </Link>
            <Link href="/#contact" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
                Home
              </Link>
              <div className="px-3 py-2 text-sm font-semibold text-gray-500">Tools</div>
              {tools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="pl-6 text-gray-700 hover:text-primary-600 px-3 py-2 text-sm"
                >
                  {tool.name}
                </Link>
              ))}
              <Link href="/#features" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
                Features
              </Link>
              <Link href="/#faq" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
                FAQ
              </Link>
              <Link href="/#contact" className="text-gray-700 hover:text-primary-600 px-3 py-2 font-medium">
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}