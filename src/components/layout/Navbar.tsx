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
    <nav className="bg-white shadow-sm sticky top-0 z-50">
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
      <div className="container mx-auto px-4">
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
                  className="flex items-center px-2.5 py-1.5 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg
