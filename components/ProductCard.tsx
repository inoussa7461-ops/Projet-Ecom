
import React from 'react';
import { Product } from '../types';
import { ShoppingCartIcon } from './ShoppingCartIcon';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onCardClick: (product: Product) => void;
  showSalePrice: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onCardClick, showSalePrice }) => {
  const { t, getLocalized, locale } = useTranslation();
  
  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Empêche l'événement de se propager au conteneur parent
    onAddToCart(product);
  };
  
  const localizedProductName = getLocalized(product.name);

  return (
    <div 
      className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer flex flex-col"
      onClick={() => onCardClick(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onCardClick(product)}
      aria-label={t('product.viewDetailsFor', { name: localizedProductName })}
    >
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={localizedProductName}
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
         {product.salePrice && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg">
            {t('product.promo')}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm text-gray-500 mb-1 capitalize">{t(`categories.${product.category}`)}</h3>
        <h2 className="text-lg font-semibold text-gray-800 truncate" title={localizedProductName}>
          {localizedProductName}
        </h2>
        <div className="flex items-center my-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">{t('product.reviews', { count: product.reviews })}</span>
        </div>
        <div className="flex justify-between items-center mt-auto pt-2">
          <div>
            {product.salePrice && showSalePrice ? (
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-orange-600">{formatPrice(product.salePrice, locale)}</span>
                <span className="text-sm font-medium text-gray-500 line-through">{formatPrice(product.price, locale)}</span>
              </div>
            ) : (
              <span className="text-xl font-bold text-gray-900">{formatPrice(product.price, locale)}</span>
            )}
          </div>
          <button
            onClick={handleAddToCartClick}
            className="flex items-center justify-center bg-orange-500 text-white rounded-full p-2 transform transition-transform duration-300 hover:bg-orange-600 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            aria-label={`${t('product.addToCart')} - ${localizedProductName}`}
          >
            <ShoppingCartIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};