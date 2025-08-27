
import React from 'react';
import { useTranslation } from '../context/i18n';
import { PayPalIcon } from './icons/PayPalIcon';
import { User } from '../types';

interface FooterProps {
    onAdminLoginClick: () => void;
    currentUser: User | null;
}

const SocialIcon: React.FC<{ href: string; children: React.ReactNode; 'aria-label': string }> = ({ href, children, 'aria-label': ariaLabel }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className="text-gray-400 hover:text-orange-500 transition-colors">
        {children}
    </a>
);

const VisaIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="pi-visa">
        <title id="pi-visa">Visa</title>
        <path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#fff" />
        <path d="M28.1 18.2h2.9L25.1 6h-2.9l-5.9 12.2h2.9l1-2.5h5.1l.5 2.5zm-5.6-4.9l2-5.3 2 5.3h-4zM12.3 6h-2.2l-2.1 12.2h2.9l.4-2.5h2.9l-1.9 2.5H15l3.2-12.2h-2.9l-1.9 8.8.4-3.6-1-5.2z" fill="#142688" />
    </svg>
);

const MastercardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="pi-mastercard">
        <title id="pi-mastercard">Mastercard</title>
        <path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.4 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.4-3-3-3z" fill="#fff" />
        <circle cx="15" cy="12" r="7" fill="#EB001B" />
        <circle cx="23" cy="12" r="7" fill="#F79E1B" />
        <path d="M22 12c0-2.4-1.2-4.5-3-5.7-1.8 1.3-3 3.4-3 5.7s1.2 4.5 3 5.7c1.8-1.2 3-3.3 3-5.7z" fill="#FF5F00" />
    </svg>
);

export const Footer: React.FC<FooterProps> = ({ onAdminLoginClick, currentUser }) => {
  const { t } = useTranslation();
  
  const handlePlaceholderClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert(t('footer.linkAction'));
  };

  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <h1 className="text-2xl font-bold text-orange-500">BBK<span className="text-white">shop</span></h1>
            <p className="text-gray-400 mt-2 text-sm">{t('footer.slogan')}</p>
          </div>
          <div>
            <h3 className="font-bold tracking-wider uppercase">{t('footer.customerService')}</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.helpAndFaq')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.trackOrder')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.returns')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.contactUs')}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold tracking-wider uppercase">{t('footer.about')}</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.ourStory')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.careers')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.press')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.sustainability')}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold tracking-wider uppercase">{t('footer.legal')}</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.terms')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.privacy')}</a></li>
              <li><a href="#" onClick={handlePlaceholderClick} className="hover:text-orange-500">{t('footer.imprint')}</a></li>
            </ul>
          </div>
           <div>
            <h3 className="font-bold tracking-wider uppercase">{t('footer.followUs')}</h3>
            <div className="flex mt-4 space-x-4">
                <SocialIcon href="https://facebook.com" aria-label="Facebook">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z" /></svg>
                </SocialIcon>
                <SocialIcon href="https://instagram.com" aria-label="Instagram">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664 4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z" /></svg>
                </SocialIcon>
                <SocialIcon href="https://twitter.com" aria-label="Twitter">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.793 4.649-.65.177-1.336.216-2.029.175.616 1.924 2.396 3.256 4.505 3.3-1.625 1.27-3.667 2.022-5.881 2.022-.379 0-.753-.022-1.124-.066 2.099 1.35 4.596 2.134 7.275 2.134 8.718 0 13.483-7.229 13.483-13.483 0-.205-.005-.409-.013-.612.928-.669 1.723-1.503 2.353-2.438z" /></svg>
                </SocialIcon>
            </div>
          </div>
        </div>
      </div>
       <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center sm:flex-row sm:justify-between border-t border-gray-700 pt-6">
          <p className="font-semibold text-gray-300 mb-4 sm:mb-0">{t('footer.paymentMethods')}</p>
          <div className="flex items-center space-x-2">
            <VisaIcon className="h-8" />
            <MastercardIcon className="h-8" />
            <div className="bg-white rounded-md p-1">
              <PayPalIcon className="h-6 text-[#003087]" />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-900 py-4">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-center gap-2">
            <p className="text-gray-500 text-sm">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
            {!currentUser && (
                <a href="#" onClick={(e) => { e.preventDefault(); onAdminLoginClick(); }} className="text-sm text-gray-400 hover:text-orange-500 transition-colors">
                    {t('footer.adminLogin')}
                </a>
            )}
        </div>
      </div>
    </footer>
  );
};
