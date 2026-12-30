'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from './Magnetic';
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
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
        <div
          className={cn(
            'max-w-7xl mx-auto h-14 sm:h-16 px-4 sm:px-6 rounded-full flex items-center justify-between gap-4 pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] border',
            isScrolled
              ? 'bg-background/85 backdrop-blur-2xl border-foreground/15 shadow-[0_14px_40px_rgba(0,0,0,0.35)]'
              : 'bg-background/60 backdrop-blur-xl border-foreground/10 shadow-[0_8px_24px_rgba(0,0,0,0.18)]'
          )}
        >
          {/* Logo */}
          <Magnetic range={40} speed={0.55}>
            <Link
              href="/"
              className="flex items-center shrink-0 rounded-full py-1 px-1 transition-transform active:scale-95"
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
          </Magnetic>

          {/* Desktop Navigation with Sliding Active Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-foreground/[0.04] border border-foreground/10"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors duration-200',
                    active ? 'text-white' : 'text-foreground/75 hover:text-foreground'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent shadow-[0_4px_16px_rgba(234,13,35,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('contact_click', { method: 'whatsapp', location: 'mobile_header' })}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-semibold tracking-wide active:scale-95 transition-transform"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <Magnetic range={40} speed={0.55}>
              <Link
                href="/contact/"
                onClick={() => trackEvent('contact_click', { method: 'header_cta', location: 'desktop_header' })}
                className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent/90 text-white text-xs font-satoshi font-bold uppercase tracking-wider shadow-[0_6px_20px_rgba(234,13,35,0.35)] transition-transform active:scale-95"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-foreground/15 bg-foreground/[0.04] hover:bg-foreground/[0.09] active:scale-90 transition-all cursor-pointer overflow-hidden"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ y: -10, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: 10, opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  className="flex items-center justify-center"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-accent" aria-hidden="true" />
                  ) : (
                    <Moon className="w-4 h-4 text-accent" aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-foreground/15 bg-foreground/[0.04] hover:bg-foreground/[0.09] text-foreground active:scale-90 transition-transform cursor-pointer"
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

      {/* Accessible Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-50 md:hidden bg-background/95 backdrop-blur-2xl flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-foreground/10">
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
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-foreground/15 bg-foreground/[0.05] text-foreground cursor-pointer active:scale-90 transition-transform"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Menu Links" className="mt-6 flex flex-col gap-2.5">
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const active = isActiveRoute(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.04, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'flex flex-col px-4 py-3.5 rounded-2xl border transition-colors',
                          active
                            ? 'bg-accent/15 border-accent/45 text-foreground'
                            : 'bg-surface/80 border-foreground/10 text-foreground hover:border-foreground/25'
                        )}
                      >
                        <span className="font-satoshi font-bold text-lg">{item.label}</span>
                        <span className="text-xs text-secondary mt-0.5">{item.description}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <div className="pt-5 border-t border-foreground/10 flex flex-col gap-3">
              <Link
                href="/contact/"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackEvent('contact_click', { method: 'mobile_drawer_cta', location: 'mobile_menu' });
                }}
                className="w-full py-3.5 px-5 rounded-full bg-accent text-white font-satoshi font-bold text-sm text-center uppercase tracking-wider shadow-lg shadow-accent/30"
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
