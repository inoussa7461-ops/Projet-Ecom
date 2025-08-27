

import React from 'react';
import { Order } from '../types';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';

interface OrderConfirmationModalProps {
  order: Order;
  onClose: () => void;
}

const SuccessIllustrationIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 58C46.36 58 58 46.36 58 32C58 17.64 46.36 6 32 6C17.64 6 6 17.64 6 32C6 46.36 17.64 58 32 58Z" stroke="#34D399" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 32.5L28.5 40L43 25" stroke="#34D399" strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M48.83 15.17L46.07 12.41" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.17 48.83L12.41 46.07" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M51 32H54" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 32H13" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M48.83 48.83L46.07 46.07" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.17 15.17L12.41 12.41" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 10V13" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 51V54" stroke="#34D399" strokeWidth="3" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({ order, onClose }) => {
  const { t, locale } = useTranslation();
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in" role="dialog" aria-modal="true">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg m-4 relative p-8 text-center">
        <div className="mx-auto flex items-center justify-center h-24 w-24 mb-4">
            <SuccessIllustrationIcon className="w-full h-full" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{t('payment.orderConfirmTitle')}</h2>
        <p className="text-gray-500 mt-2">{t('payment.orderConfirmSub')}</p>
        
        <div className="bg-gray-50 rounded-lg p-4 my-6 border text-left">
            <p className="text-sm text-gray-600">{t('payment.orderNumber')}: <span className="font-semibold text-gray-800">{order.id}</span></p>
            <p className="text-sm text-gray-600">{t('payment.date')}: <span className="font-semibold text-gray-800">{order.date}</span></p>
            <p className="text-lg text-gray-700 mt-2">{t('payment.total')}: <span className="font-bold text-gray-900">{formatPrice(order.total, locale)}</span></p>
        </div>

        <p className="text-sm text-gray-500">{t('payment.emailNotice')}</p>
        
        <div className="mt-8">
            <button
                onClick={onClose}
                className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-full hover:bg-orange-600 transition-colors"
            >
                {t('payment.continueShopping')}
            </button>
        </div>
      </div>
    </div>
  );
};