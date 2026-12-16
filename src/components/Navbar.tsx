'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { getAssetPath, cn } from '@/lib/utils';
import { BUSINESS_INFO, PRIMARY_NAV_ITEMS } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  const isActiveRoute = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname === href.replace(/\/$/, '');
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'h-16 bg-background/90 backdrop-blur-xl border-b border-foreground/10 shadow-lg shadow-black/15'
            : 'h-16 sm:h-20 bg-background/70 backdrop-blur-md border-b border-foreground/5'
        )}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo - always visible & clickable to return home */}
          <Link
            href="/"
            className="flex items-center shrink-0 rounded-md py-1"
            aria-label="PROSMACK Home"
          >
            <Image
              src={getAssetPath('/logo.png')}
              alt="PROSMACK Logo"
              width={132}
              height={28}
              priority
              className="h-5 sm:h-6 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-3.5 py-2 rounded-full text-sm font-medium transition-colors',
                    active
                      ? 'bg-accent text-white'
                      : 'text-foreground/80 hover:text-foreground hover:bg-foreground/[0.06]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Compact Mobile Quick Action */}
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('contact_click', { method: 'whatsapp', location: 'mobile_header' })}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-semibold tracking-wide"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            {/* Desktop Primary CTA */}
            <Link
              href="/contact/"
              onClick={() => trackEvent('contact_click', { method: 'header_cta', location: 'desktop_header' })}
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent/90 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            {/* Theme Toggler */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-foreground/15 bg-foreground/[0.04] hover:bg-foreground/[0.09] transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-accent" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-accent" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-foreground/15 bg-foreground/[0.04] hover:bg-foreground/[0.09] text-foreground cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 md:hidden bg-background/98 backdrop-blur-xl flex flex-col justify-between p-6"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-foreground/10">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center"
                aria-label="PROSMACK Home"
              >
                <Image
                  src={getAssetPath('/logo.png')}
                  alt="PROSMACK Logo"
                  width={120}
                  height={26}
                  className="h-5 w-auto object-contain"
                />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-foreground/15 bg-foreground/[0.05] text-foreground cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Menu Links" className="mt-6 flex flex-col gap-2">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex flex-col px-4 py-3.5 rounded-2xl border transition-colors',
                      active
                        ? 'bg-accent/15 border-accent/40 text-foreground'
                        : 'bg-surface/60 border-foreground/10 text-foreground hover:border-foreground/25'
                    )}
                  >
                    <span className="font-satoshi font-bold text-lg">{item.label}</span>
                    <span className="text-xs text-secondary mt-0.5">{item.description}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-foreground/10 flex flex-col gap-3">
            <Link
              href="/contact/"
              onClick={() => {
                setMobileMenuOpen(false);
                trackEvent('contact_click', { method: 'mobile_drawer_cta', location: 'mobile_menu' });
              }}
              className="w-full py-3.5 px-5 rounded-full bg-accent text-white font-satoshi font-bold text-sm text-center uppercase tracking-wider"
            >
              Tell us about your project
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('contact_click', { method: 'whatsapp', location: 'mobile_menu' })}
                className="py-3 px-4 rounded-full border border-foreground/15 bg-surface text-foreground text-xs font-semibold text-center"
              >
                WhatsApp us
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => trackEvent('contact_click', { method: 'phone', location: 'mobile_menu' })}
                className="py-3 px-4 rounded-full border border-foreground/15 bg-surface text-foreground text-xs font-semibold text-center"
              >
                Call the team
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
