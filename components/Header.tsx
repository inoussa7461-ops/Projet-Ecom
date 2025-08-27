import React, { useState, useRef, useEffect } from 'react';
import { SearchIcon } from './icons/SearchIcon';
import { ShoppingCartIcon } from './ShoppingCartIcon';
import { UserIcon } from './icons/UserIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { User, LocalizedString } from '../types';
import { useTranslation, supportedLanguages } from '../context/i18n';
import { MicrophoneIcon } from './icons/MicrophoneIcon';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onVoiceAssistantClick: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavCategoryClick: (category: string) => void;
  onResetToHome: () => void;
  onShowBestSellers: () => void;
  onShowPromotions: () => void;
  categories: string[];
  currentUser: User | null;
  onLogout: () => void;
  onShowDashboard: () => void;
  showShopIcons: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  cartItemCount,
  onCartClick,
  onVoiceAssistantClick,
  searchQuery,
  setSearchQuery,
  onNavCategoryClick,
  onResetToHome,
  onShowBestSellers,
  onShowPromotions,
  categories,
  currentUser,
  onLogout,
  onShowDashboard,
  showShopIcons,
}) => {
    const { t, language, setLanguage } = useTranslation();
    const [isNewArrivalsOpen, setIsNewArrivalsOpen] = useState(false);
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
    const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
    
    const newArrivalsDropdownRef = useRef<HTMLDivElement>(null);
    const categoriesDropdownRef = useRef<HTMLDivElement>(null);
    const accountMenuRef = useRef<HTMLDivElement>(null);
    const languageMenuRef = useRef<HTMLDivElement>(null);

    const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    };
    
    const handleDropdownCategoryClick = (category: string) => {
        onNavCategoryClick(category);
        setIsNewArrivalsOpen(false);
    }

    const handleResetAndCloseDropdown = () => {
        onResetToHome();
        setIsNewArrivalsOpen(false);
    }
    
    const handleCategoryMenuClick = (category: string) => {
        if (category === 'Toutes') {
            onResetToHome();
        } else {
            onNavCategoryClick(category);
        }
        setIsCategoriesOpen(false);
    };
    
    const handleLogoutClick = () => {
        onLogout();
        setIsAccountMenuOpen(false);
    }

    const handleDashboardClick = () => {
        onShowDashboard();
        setIsAccountMenuOpen(false);
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (newArrivalsDropdownRef.current && !newArrivalsDropdownRef.current.contains(event.target as Node)) setIsNewArrivalsOpen(false);
            if (categoriesDropdownRef.current && !categoriesDropdownRef.current.contains(event.target as Node)) setIsCategoriesOpen(false);
            if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) setIsAccountMenuOpen(false);
            if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) setIsLanguageMenuOpen(false);
        };
        const handleEscapeKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsNewArrivalsOpen(false);
                setIsCategoriesOpen(false);
                setIsAccountMenuOpen(false);
                setIsLanguageMenuOpen(false);
            }
        };

        if (isNewArrivalsOpen || isCategoriesOpen || isAccountMenuOpen || isLanguageMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscapeKey);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, [isNewArrivalsOpen, isCategoriesOpen, isAccountMenuOpen, isLanguageMenuOpen]);

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex justify-between items-center py-2 text-xs text-gray-500">
          <div className="flex items-center space-x-4">
            <span>{t('header.sellOn')}</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative" ref={languageMenuRef}>
              <button
                onClick={() => setIsLanguageMenuOpen(prev => !prev)}
                className="flex items-center space-x-1 hover:text-orange-500 transition-colors"
                aria-haspopup="true"
                aria-expanded={isLanguageMenuOpen}
              >
                <span>{supportedLanguages[language]}</span>
                <ChevronDownIcon className="w-4 h-4" />
              </button>
              {isLanguageMenuOpen && (
                <div
                  className="absolute top-full right-0 mt-2 w-40 bg-white rounded-md shadow-lg z-50 py-1 ring-1 ring-black ring-opacity-5"
                  role="menu"
                  aria-orientation="vertical"
                >
                  {Object.entries(supportedLanguages).map(([langCode, langName]) => (
                     <button key={langCode} onClick={() => { setLanguage(langCode as keyof LocalizedString); setIsLanguageMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500">{langName}</button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative" ref={accountMenuRef}>
              {currentUser ? (
                <div>
                  <button onClick={() => setIsAccountMenuOpen(prev => !prev)} className="flex items-center space-x-2 hover:text-orange-500 transition-colors">
                    {currentUser.avatarUrl ? (
                        <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-6 h-6 rounded-full object-cover"/>
                    ) : (
                        <UserIcon className="w-5 h-5" />
                    )}
                    <span>{t('header.account.hello', { name: currentUser.name.split(' ')[0] })}</span>
                    <ChevronDownIcon className="w-4 h-4" />
                  </button>
                  {isAccountMenuOpen && (
                     <div 
                        className="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 py-1 ring-1 ring-black ring-opacity-5"
                        role="menu"
                        aria-orientation="vertical"
                      >
                         {currentUser.role === 'owner' && (
                             <span className="block px-4 py-2 text-xs text-orange-500 font-bold uppercase">{t('header.account.adminMode')}</span>
                         )}
                        <button role="menuitem" onClick={handleDashboardClick} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500">{t('header.account.myDashboard')}</button>
                        <button role="menuitem" onClick={handleLogoutClick} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500">{t('header.account.logout')}</button>
                      </div>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <hr/>

        {/* Main Header */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 onClick={onResetToHome} className="text-3xl font-bold text-orange-500 cursor-pointer">BBK<span className="text-gray-800">shop</span></h1>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
              <form onSubmit={handleSearchSubmit} className="flex w-full">
              <div className="relative w-full">
                  <input
                  type="search"
                  placeholder={t('header.searchPlaceholder')}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-l-full focus:outline-none focus:border-orange-500 transition-colors"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <SearchIcon className="w-5 h-5 text-gray-400" />
                  </div>
              </div>
              <button
                  type="submit"
                  className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-r-full hover:bg-orange-600 transition-colors"
              >
                  {t('header.searchButton')}
              </button>
              </form>
          </div>

          {showShopIcons ? (
            <div className="flex items-center space-x-2 sm:space-x-4">
                <button
                  onClick={onVoiceAssistantClick}
                  className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label={t('header.voiceAssistant')}
                >
                  <MicrophoneIcon className="w-7 h-7 text-gray-600" />
                </button>
                <button
                  onClick={onCartClick}
                  className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label={t('header.cartLabel')}
                >
                  <ShoppingCartIcon className="w-7 h-7 text-gray-600" />
                  {cartItemCount > 0 && (
                      <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">
                      {cartItemCount}
                      </span>
                  )}
                </button>
            </div>
          ) : (
             <div className="w-[104px] h-[44px] flex-shrink-0"></div> // Placeholder to maintain layout
          )}
        </div>
        
        {/* Navigation bar */}
        <nav className="flex items-center space-x-8 py-2 text-sm font-medium text-gray-600">
          <div 
              className="relative"
              ref={categoriesDropdownRef}
          >
              <button 
                  onClick={() => setIsCategoriesOpen(prev => !prev)}
                  className="flex items-center space-x-1 hover:text-orange-500 transition-colors focus:outline-none"
                  aria-haspopup="true"
                  aria-expanded={isCategoriesOpen}
                  id="categories-button"
              >
              <span>{t('header.categories')}</span>
              <ChevronDownIcon className="w-4 h-4"/>
              </button>
              {isCategoriesOpen && (
              <div 
                  className="absolute top-full -left-4 mt-2 w-56 bg-white rounded-md shadow-lg z-50 py-1 ring-1 ring-black ring-opacity-5 max-h-96 overflow-y-auto"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="categories-button"
              >
                  {categories.map((category) => (
                  <button 
                      key={category}
                      role="menuitem" 
                      onClick={() => handleCategoryMenuClick(category)} 
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500 capitalize"
                  >
                      {t(`categories.${category}`)}
                  </button>
                  ))}
              </div>
              )}
          </div>
          <div 
              className="relative"
              ref={newArrivalsDropdownRef}
          >
              <button 
                  onClick={() => setIsNewArrivalsOpen(prev => !prev)}
                  className="flex items-center space-x-1 hover:text-orange-500 transition-colors focus:outline-none"
                  aria-haspopup="true"
                  aria-expanded={isNewArrivalsOpen}
                  id="new-arrivals-button"
              >
              <span>{t('header.newArrivals')}</span>
              <ChevronDownIcon className="w-4 h-4" />
              </button>
              {isNewArrivalsOpen && (
              <div 
                  className="absolute top-full -left-4 mt-2 w-48 bg-white rounded-md shadow-lg z-50 py-1 ring-1 ring-black ring-opacity-5"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="new-arrivals-button"
              >
                  <button role="menuitem" onClick={handleResetAndCloseDropdown} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500">{t('header.newArrivalsDropdown.viewAll')}</button>
                  <button role="menuitem" onClick={() => handleDropdownCategoryClick('Mode Femme')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500">{t('header.newArrivalsDropdown.women')}</button>
                  <button role="menuitem" onClick={() => handleDropdownCategoryClick('Mode Homme')} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-orange-500">{t('header.newArrivalsDropdown.men')}</button>
              </div>
              )}
          </div>
          <button onClick={onShowBestSellers} className="hover:text-orange-500 transition-colors">{t('header.bestSellers')}</button>
          <button onClick={onShowPromotions} className="hover:text-orange-500 transition-colors">{t('header.promotions')}</button>
        </nav>
      </div>
    </header>
  );
};