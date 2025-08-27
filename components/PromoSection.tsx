import React from 'react';
import { useTranslation } from '../context/i18n';

interface PromoSectionProps {
    onCategoryClick: (category: 'Mode Femme' | 'Mode Homme' | 'Accessoires') => void;
}

const PromoCard: React.FC<{
    imageUrl: string;
    title: string;
    onClick: () => void;
}> = ({ imageUrl, title, onClick }) => (
    <div
        onClick={onClick}
        className="relative rounded-lg overflow-hidden h-96 group cursor-pointer shadow-lg"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
    >
        <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-colors duration-300"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-white text-3xl font-bold tracking-wider uppercase drop-shadow-md">{title}</h3>
        </div>
    </div>
);


export const PromoSection: React.FC<PromoSectionProps> = ({ onCategoryClick }) => {
    const { t } = useTranslation();

    const promos = [
        {
            title: t('promo.women'),
            category: 'Mode Femme' as const,
            imageUrl: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=800&h=1000&fit=crop"
        },
        {
            title: t('promo.men'),
            category: 'Mode Homme' as const,
            imageUrl: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=800&h=1000&fit=crop"
        },
        {
            title: t('promo.accessories'),
            category: 'Accessoires' as const,
            imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&h=1000&fit=crop"
        }
    ];

    return (
        <section className="my-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {promos.map(promo => (
                    <PromoCard
                        key={promo.category}
                        imageUrl={promo.imageUrl}
                        title={promo.title}
                        onClick={() => onCategoryClick(promo.category)}
                    />
                ))}
            </div>
        </section>
    );
};