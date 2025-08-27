
import React from 'react';
import { Product, Testimonial } from '../types';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';

const BestSellerCard: React.FC<{ testimonial: Testimonial, product: Product, onProductClick: (product: Product) => void }> = ({ testimonial, product, onProductClick }) => {
    const { t, getLocalized, locale } = useTranslation();
    const localizedProductName = getLocalized(product.name);

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row transition-shadow duration-300 hover:shadow-2xl animate-fade-in">
            {/* Product Side */}
            <div className="w-full md:w-1/2 p-6 flex flex-col items-center justify-center bg-gray-50/50 order-2 md:order-1">
                 <img 
                    src={product.imageUrl} 
                    alt={localizedProductName} 
                    className="w-full max-w-xs h-80 object-cover rounded-lg shadow-md mb-4 cursor-pointer"
                    onClick={() => onProductClick(product)}
                />
                <h3 className="text-xl font-bold text-gray-800 text-center">{localizedProductName}</h3>
                <p className="text-md text-gray-500 capitalize">{t(`categories.${product.category}`)}</p>
                <div className="text-2xl font-bold text-gray-900 my-3">{formatPrice(product.price, locale)}</div>
                <button 
                    onClick={() => onProductClick(product)}
                    className="mt-2 bg-orange-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-orange-600 transition-transform hover:scale-105"
                >
                    {t('bestSellers.viewProduct')}
                </button>
            </div>
            {/* Testimonial Side */}
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-center order-1 md:order-2">
                <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-6 h-6 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    ))}
                </div>
                 <blockquote className="text-gray-700 italic text-lg leading-relaxed flex-grow">
                    <p>"{getLocalized(testimonial.quote)}"</p>
                </blockquote>
                <div className="flex items-center mt-6 pt-6 border-t border-gray-200">
                    <img src={testimonial.customerAvatarUrl} alt={testimonial.customerName} className="w-14 h-14 rounded-full object-cover mr-4 shadow-sm" />
                    <div>
                        <p className="font-bold text-gray-900 text-lg">{testimonial.customerName}</p>
                        <p className="text-sm text-gray-500">{t('bestSellers.verifiedCustomer')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

interface BestSellersPageProps {
  products: Product[];
  testimonials: Testimonial[];
  onProductClick: (product: Product) => void;
}

export const BestSellersPage: React.FC<BestSellersPageProps> = ({ products, testimonials, onProductClick }) => {
    const { getLocalized } = useTranslation();

    const findProductForTestimonial = (testimonial: Testimonial): Product | undefined => {
        return products.find(p => !p.isArchived && getLocalized(p.name) === getLocalized(testimonial.productName));
    };
    
    const bestSellersData = testimonials.map(testimonial => {
        const product = findProductForTestimonial(testimonial);
        return { testimonial, product };
    }).filter((item): item is { testimonial: Testimonial; product: Product } => !!item.product);

  return (
    <div className="space-y-8">
      {bestSellersData.map(({ testimonial, product }) => (
        <BestSellerCard 
            key={testimonial.id} 
            testimonial={testimonial} 
            product={product} 
            onProductClick={onProductClick}
        />
      ))}
    </div>
  );
};
