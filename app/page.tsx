"use client";

import { useState } from "react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans">
      {/* Navigation */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold tracking-tighter">AGENCY.</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#services" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors py-2">Services</a>
              <a href="#work" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors py-2">Work</a>
              <a href="#about" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors py-2">About</a>
            </nav>
            <div className="flex items-center space-x-4">
              <a
                href="#contact"
                className="hidden md:inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2"
              >
                Let&apos;s Talk
              </a>
              {/* Mobile Menu Button - min 44x44px tap target */}
              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center p-3 rounded-md text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-zinc-900"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-zinc-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 rounded-md text-base font-medium text-zinc-900 hover:bg-zinc-50">Services</a>
              <a href="#work" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 rounded-md text-base font-medium text-zinc-900 hover:bg-zinc-50">Work</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 rounded-md text-base font-medium text-zinc-900 hover:bg-zinc-50">About</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 mt-4 rounded-md text-base font-medium bg-zinc-900 text-white text-center">Let&apos;s Talk</a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-32 max-w-7xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-zinc-900 leading-[1.1]">
              We build <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-900">digital</span> experiences.
            </h1>
            <p className="max-w-xl mx-auto md:mx-0 text-lg sm:text-xl text-zinc-600 leading-relaxed">
              An award-winning advertising agency helping brands stand out in the modern world through strategy, design, and technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              {/* Touch friendly buttons */}
              <a
                href="#contact"
                className="inline-flex h-14 items-center justify-center rounded-full bg-zinc-900 px-8 text-base font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 w-full sm:w-auto"
              >
                Start a Project
              </a>
              <a
                href="#work"
                className="inline-flex h-14 items-center justify-center rounded-full border-2 border-zinc-200 px-8 text-base font-medium text-zinc-900 transition-colors hover:border-zinc-900 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 w-full sm:w-auto"
              >
                View Our Work
              </a>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg md:max-w-none relative aspect-square rounded-3xl overflow-hidden bg-zinc-100 mt-10 md:mt-0">
            <div className="absolute inset-0 w-full h-full bg-zinc-200">
              {/* Optional: we can add next/image here when actual images are provided */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400">
                <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-lg font-medium">Hero Image</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="bg-zinc-50 py-20 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6 tracking-tight">What we do</h2>
              <p className="text-lg text-zinc-600">We offer a full suite of digital services to help your business grow and succeed in today&apos;s competitive landscape.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Service Card 1 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-zinc-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-zinc-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 mb-4">Brand Strategy</h3>
                <p className="text-zinc-600 leading-relaxed">Developing unique brand identities and positioning strategies that resonate with your target audience.</p>
              </div>

              {/* Service Card 2 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-zinc-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-zinc-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 mb-4">UI/UX Design</h3>
                <p className="text-zinc-600 leading-relaxed">Creating intuitive, beautiful, and user-centric digital interfaces that drive engagement.</p>
              </div>

              {/* Service Card 3 */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-zinc-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-zinc-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 mb-4">Web Development</h3>
                <p className="text-zinc-600 leading-relaxed">Building fast, scalable, and secure web applications using modern technologies.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-zinc-900 mb-8 tracking-tight">Ready to start a project?</h2>
            <p className="text-lg sm:text-xl text-zinc-600 mb-10 max-w-2xl mx-auto">
              Let&apos;s create something amazing together. Reach out to us and we&apos;ll get back to you within 24 hours.
            </p>
            <a
              href="mailto:hello@agency.com"
              className="inline-flex h-16 items-center justify-center rounded-full bg-zinc-900 px-10 text-lg font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 w-full sm:w-auto shadow-lg shadow-zinc-900/20"
            >
              Contact Us Now
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-400 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <span className="text-2xl font-bold tracking-tighter text-white">AGENCY.</span>
            <p className="text-sm">Making brands matter in culture through creativity and technology.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-white transition-colors py-1 block">About Us</a></li>
              <li><a href="#careers" className="hover:text-white transition-colors py-1 block">Careers</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors py-1 block">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Social</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">LinkedIn</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors py-1 block">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-zinc-800 text-sm text-center sm:text-left flex flex-col sm:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Agency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
