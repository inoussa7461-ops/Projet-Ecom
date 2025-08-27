

import React from 'react';
import { CartItem } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onExploreAll: () => void;
  onShowPromotions: () => void;
  onCheckout: () => void;
}

const EmptyCartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 10h-4c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2l6 26.1c.3 1.3 1.5 2.3 2.8 2.3h22.4c1.4 0 2.5-.9 2.9-2.2L58 16H18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="26" cy="52" r="4" stroke="currentColor" strokeWidth="3"/>
      <circle cx="48" cy="52" r="4" stroke="currentColor" strokeWidth="3"/>
    </svg>
);


export const Cart: React.FC<CartProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onExploreAll,
  onShowPromotions,
  onCheckout,
}) => {
  const { t, getLocalized, locale } = useTranslation();

  const total = cartItems.reduce((sum, item) => {
    const currentPrice = item.salePrice ?? item.price;
    return sum + currentPrice * item.quantity;
  }, 0);

  const handleExploreClick = () => {
    onExploreAll();
    onClose();
  };

  const handlePromotionsClick = () => {
    onShowPromotions();
    onClose();
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-800">{t('cart.title')}</h2>
            <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-800">
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center p-6">
              <EmptyCartIcon className="w-32 h-32 text-gray-300 mb-4" />
              <p className="text-lg font-semibold text-gray-700">{t('cart.empty')}</p>
              <p className="text-sm text-gray-400 mt-2">{t('cart.emptySuggestion')}</p>
              <button
                onClick={onClose}
                className="mt-6 bg-orange-500 text-white font-bold py-2 px-6 rounded-full hover:bg-orange-600 transition-colors"
              >
                {t('cart.continueShopping')}
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6">
              <ul className="space-y-4">
                {cartItems.map((item) => {
                  const currentPrice = item.salePrice ?? item.price;
                  return (
                    <li key={item.id} className="flex items-start space-x-4">
                      <img src={item.imageUrl} alt={getLocalized(item.name)} className="w-20 h-20 object-cover rounded-md" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{getLocalized(item.name)}</h3>
                        <div className="text-sm text-gray-500">
                            {item.salePrice ? (
                                <>
                                <span className="font-bold text-orange-600">{formatPrice(item.salePrice, locale)}</span>
                                <span className="line-through text-gray-400 ml-2">{formatPrice(item.price, locale)}</span>
                                </>
                           ) : (
                                formatPrice(item.price, locale)
                           )}
                        </div>
                        <div className="flex items-center mt-2">
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value, 10))}
                            min="1"
                            className="w-16 text-center border rounded-md"
                          />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{formatPrice(currentPrice * item.quantity, locale)}</p>
                        <button onClick={() => onRemoveItem(item.id)} className="text-red-500 text-sm hover:underline mt-2">
                          {t('cart.remove')}
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="p-6 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium text-gray-700">{t('cart.total')}</span>
                <span className="text-2xl font-bold text-gray-900">{formatPrice(total, locale)}</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full bg-orange-500 text-white font-bold py-3 rounded-full hover:bg-orange-600 transition-colors text-lg">
                {t('cart.checkout')}
              </button>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <h4 className="text-center text-md font-semibold text-gray-700 mb-3">{t('cart.toContinue')}</h4>
                <div className="grid grid-cols-2 gap-3">
                    <button 
                        onClick={handleExploreClick}
                        className="w-full text-center py-2 px-3 text-sm font-medium text-orange-600 bg-orange-100 rounded-full hover:bg-orange-200 focus:outline-none transition-colors"
                    >
                        {t('cart.exploreProducts')}
                    </button>
                    <button 
                        onClick={handlePromotionsClick}
                        className="w-full text-center py-2 px-3 text-sm font-medium text-orange-600 bg-orange-100 rounded-full hover:bg-orange-200 focus:outline-none transition-colors"
                    >
                        {t('cart.viewPromotions')}
                    </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};