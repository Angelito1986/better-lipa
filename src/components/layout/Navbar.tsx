import React, { useState } from 'react';
import { X, Menu, ChevronDown, Globe, Search } from 'lucide-react';
import { mainNavigation } from '../../data/navigation';
import type { LanguageType } from '../../types/index';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../../i18n/languages';
import { isMeilisearchEnabled } from '../../lib/meilisearch';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { t, i18n } = useTranslation('common');
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(prev => {
      const next = !prev;
      if (!next) {
        setActiveMenu(null);
      }
      return next;
    });
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveMenu(null);
  };

  const handleMobileItemClick = (item: (typeof mainNavigation)[number]) => {
    if (item.children && item.children.length > 0) {
      setActiveMenu(prev => (prev === item.label ? null : item.label));
      return;
    }

    if (item.href) {
      navigate(item.href);
    }
    closeMenu();
  };

  const changeLanguage = (newLanguage: LanguageType) => {
    i18n.changeLanguage(newLanguage);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 pointer-events-auto">
      {/* Top bar with language switcher and additional links */}
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4 flex justify-end items-center h-10">
          <div className="flex items-center space-x-4">
            <a
              href="https://bettergov.ph/join-us"
              className="text-xs text-primary-600 hover:text-primary-700 font-semibold transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              🚀 Join Us
            </a>
            <a
              href="https://bettergov.ph/about"
              className="text-xs text-gray-800 hover:text-primary-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              About BetterGov
            </a>
            <a
              href="https://www.gov.ph"
              className="text-xs text-gray-800 hover:text-primary-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              Official Gov.ph
            </a>
            <a
              href="https://bettergov.ph/philippines/hotlines"
              className="text-xs text-gray-800 hover:text-primary-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              Hotlines
            </a>
            <div className="hidden md:block">
              <select
                value={i18n.language}
                onChange={e => changeLanguage(e.target.value as LanguageType)}
                className="text-xs border border-gray-300 rounded px-2 py-1 bg-white text-gray-700 hover:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600 focus:border-primary-600"
              >
                {Object.entries(LANGUAGES).map(([code, lang]) => (
                  <option key={code} value={code}>
                    {lang.nativeName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center">
            <Link to="/" onClick={closeMenu} className="flex items-center group">
              <img
                src="/better-lipa-logo.svg"
                alt="Better Lipa Logo"
                className="h-16 md:h-20 w-auto mr-3.5 shrink-0 drop-shadow-sm transition-transform group-hover:scale-105"
              />
              <div>
                <div className="text-gray-900 font-extrabold text-xl md:text-2xl tracking-tight leading-none">
                  {import.meta.env.VITE_GOVERNMENT_NAME || 'Better Lipa'}
                </div>
                <div className="text-xs md:text-sm font-medium text-gray-600 mt-1">
                  {t('site_description')}
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-8 pr-24">
            {mainNavigation.map(item => (
              <div key={item.label} className="relative group">
                <a
                  href={item.href}
                  className="flex items-center px-2.5 py-1.5 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors"
                >
                  {t(`navbar.${item.label.replace(' ', '').toLowerCase()}`)}
                  {item.children && (
                    <ChevronDown className="ml-1 h-4 w-4 text-gray-800 group-hover:text-primary-600 transition-colors" />
                  )}
                </a>
                {item.children && (
                  <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-1" role="menu" aria-orientation="vertical">
                      {item.children.map(child => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className="text-left block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600"
                          role="menuitem"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-5">
            <Link
              to="/about"
              className="flex items-center px-2.5 py-1.5 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors"
            >
              About
            </Link>
            {isMeilisearchEnabled && (
              <Link
                to="/search"
                className="flex items-center px-2.5 py-1.5 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors"
              >
                <Search className="h-4 w-4 mr-1" /> Search
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center p-2.5 rounded-md text-gray-700 hover:text-primary-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 touch-manipulation"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[132px] bottom-0 bg-white border-t border-gray-200 overflow-y-auto z-50 pointer-events-auto">
          <div className="container mx-auto px-3 pt-2 pb-8 space-y-1 bg-white">
            {mainNavigation.map(item => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpanded = hasChildren && activeMenu === item.label;

              return (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleMobileItemClick(item)}
                    aria-expanded={hasChildren ? isExpanded : undefined}
                    className="w-full flex justify-between items-center px-4 py-3.5 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary-500 active:bg-gray-100 rounded-md touch-manipulation"
                  >
                    <span>{t(`navbar.${item.label.replace(' ', '').toLowerCase()}`)}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>
                  {hasChildren && isExpanded && (
                    <div className="pl-6 py-2 space-y-1 bg-gray-50 rounded-md">
                      {item.href && (
                        <Link
                          to={item.href}
                          onClick={closeMenu}
                          className="block px-4 py-3 text-sm font-semibold text-primary-600 hover:bg-gray-100 hover:text-primary-700 active:bg-gray-200 rounded-md touch-manipulation"
                        >
                          View All {t(`navbar.${item.label.replace(' ', '').toLowerCase()}`)}
                        </Link>
                      )}
                      {item.children!.map(child => (
                        <Link
                          key={child.label}
                          to={child.href}
                          onClick={closeMenu}
                          className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary-500 active:bg-gray-200 rounded-md touch-manipulation"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              to="/join-us"
              onClick={closeMenu}
              className="block px-4 py-3.5 text-base font-semibold text-primary-600 hover:bg-primary-50 hover:text-primary-700 active:bg-primary-100 rounded-md touch-manipulation"
            >
              🚀 Join Us
            </Link>
            <Link
              to="/about"
              onClick={closeMenu}
              className="block px-4 py-3.5 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary-500 active:bg-gray-100 rounded-md touch-manipulation"
            >
              About
            </Link>
            {isMeilisearchEnabled && (
              <Link
                to="/search"
                onClick={closeMenu}
                className="block px-4 py-3.5 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary-500 active:bg-gray-100 rounded-md touch-manipulation"
              >
                Search
              </Link>
            )}
            <Link
              to="/sitemap"
              onClick={closeMenu}
              className="block px-4 py-3.5 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary-500 active:bg-gray-100 rounded-md touch-manipulation"
            >
              Sitemap
            </Link>
            <div className="px-4 py-3 border-t border-gray-200">
              <div className="flex items-center">
                <Globe className="h-5 w-5 text-gray-800 mr-2" />
                <select
                  value={i18n.language}
                  onChange={e => changeLanguage(e.target.value as LanguageType)}
                  className="text-sm border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-700 hover:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600 focus:border-primary-600"
                >
                  {Object.entries(LANGUAGES).map(([code, lang]) => (
                    <option key={code} value={code}>
                      {lang.nativeName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
