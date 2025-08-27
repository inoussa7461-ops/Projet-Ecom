
import React from 'react';
import { useTranslation } from '../context/i18n';

interface HeroProps {
  onShopNowClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNowClick }) => {
    const { t } = useTranslation();

    return (
        <div 
            className="relative bg-cover bg-center rounded-lg overflow-hidden h-[60vh] min-h-[400px] flex items-center justify-center text-center text-white"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1920&h=1080&fit=crop')" }}
            role="banner"
        >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative z-10 p-4 animate-fade-in">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                    {t('hero.title')}
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl drop-shadow-md">
                    {t('hero.subtitle')}
                </p>
                <button
                    onClick={onShopNowClick}
                    className="mt-8 bg-orange-500 text-white font-bold py-3 px-8 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                    {t('hero.button')}
                </button>
            </div>
        </div>
    );
};
