
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { ShoppingCartIcon } from './ShoppingCartIcon';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onAddToCart }) => {
  const { t, getLocalized, locale } = useTranslation();
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setActiveImage(product.imageUrl);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCartClick = () => {
    onAddToCart(product);
    onClose();
  }
  
  const localizedProductName = getLocalized(product.name);
  const localizedProductDescription = getLocalized(product.description);
  const allImages = [...new Set([product.imageUrl, ...(product.gallery || [])])];

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-5xl m-4 relative flex flex-col md:flex-row overflow-hidden max-h-[90vh]"
        onClick={e => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-20"
          aria-label={t('product.close')}
        >
          <CloseIcon className="w-8 h-8" />
        </button>

        <div className="w-full md:w-1/2 p-4 flex flex-col items-center justify-center bg-gray-50">
          <div className="w-full h-96 md:h-[500px] mb-4">
             <img src={activeImage || product.imageUrl} alt={localizedProductName} className="w-full h-full object-contain rounded-lg"/>
          </div>
          {allImages.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2">
              {allImages.map((img, index) => (
                <button 
                  key={index} 
                  onClick={() => setActiveImage(img)} 
                  className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 rounded-lg"
                  aria-label={t('product.viewImage', { index: index + 1 })}
                >
                  <img
                    src={img}
                    alt={t('product.imageAlt', { index: index + 1, name: localizedProductName })}
                    className={`w-20 h-20 object-cover rounded-lg border-2 transition-all duration-200 ${activeImage === img ? 'border-orange-500 scale-105' : 'border-gray-200 hover:border-orange-400'}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center overflow-y-auto">
          <h2 id="product-detail-title" className="text-3xl font-bold text-gray-800">{localizedProductName}</h2>
          <p className="text-md text-gray-500 mt-2 capitalize">{t(`categories.${product.category}`)}</p>
          
          <div className="flex items-center my-4">
            <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                ))}
            </div>
            <span className="text-sm text-gray-500 ml-2">{t('product.reviews', { count: product.reviews })}</span>
          </div>

          <p className="text-gray-600 leading-relaxed my-4">{localizedProductDescription}</p>
          
          <div className="flex items-center justify-between mt-6">
             <div>
                {product.salePrice ? (
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold text-gray-400 line-through -mb-1">{formatPrice(product.price, locale)}</span>
                        <span className="text-4xl font-extrabold text-orange-600">{formatPrice(product.salePrice, locale)}</span>
                    </div>
                ) : (
                    <span className="text-4xl font-extrabold text-gray-900">{formatPrice(product.price, locale)}</span>
                )}
            </div>
            <button 
              onClick={handleAddToCartClick}
              className="flex items-center gap-2 bg-orange-500 text-white font-bold py-3 px-6 rounded-full hover:bg-orange-600 transition-colors text-lg shrink-0"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {t('product.addToCart')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
