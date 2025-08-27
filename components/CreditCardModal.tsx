
import React, { useState } from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { LockIcon } from './icons/LockIcon';

interface CreditCardModalProps {
  onClose: () => void;
  onPaymentSuccess: () => void;
  total: number;
}

export const CreditCardModal: React.FC<CreditCardModalProps> = ({ onClose, onPaymentSuccess, total }) => {
  const { t, locale } = useTranslation();
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const formattedValue = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
    if (formattedValue.length <= 19) {
      setCardNumber(formattedValue);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    let formattedValue = value;
    if (value.length > 2) {
      formattedValue = `${value.slice(0, 2)} / ${value.slice(2, 4)}`;
    }
    setExpiry(formattedValue);
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as {
        name: string;
        address: string;
        city: string;
        zip: string;
        cvc: string;
    };

    // Basic validation
    if (!data.name || !data.address || !data.city || !data.zip || !cardNumber || !expiry || !data.cvc) {
        setError(t('payment.error'));
        return;
    }

    // Card Number validation (simple regex for 16 digits, allows spaces)
    const cleanedCardNumber = cardNumber.replace(/\s/g, '');
    if (!/^\d{16}$/.test(cleanedCardNumber)) {
        setError(t('payment.cardNumberError'));
        return;
    }

    // Expiry date validation
    const expiryMatch = expiry.match(/^(\d{2})\s*\/\s*(\d{2})$/);
    if (!expiryMatch) {
      setError(t('payment.expiryError'));
      return;
    }
    const [, monthStr, yearStr] = expiryMatch;
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;

    if (month < 1 || month > 12 || year < currentYear || (year === currentYear && month < currentMonth)) {
        setError(t('payment.expiryError'));
        return;
    }

    // CVC validation
    if (!/^\d{3,4}$/.test(data.cvc)) {
        setError(t('payment.cvcError'));
        return;
    }

    setError('');
    setIsProcessing(true);
    setTimeout(() => {
        onPaymentSuccess();
    }, 2000); // Simulate API call
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in" role="dialog" aria-modal="true">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg m-4 relative max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white p-6 border-b z-10">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" aria-label={t('product.close')}>
                <CloseIcon className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-center text-gray-800">{t('payment.cardTitle')}</h2>
        </div>
        
        <form onSubmit={handleSubmit} noValidate className="p-8 space-y-6">
          {/* Shipping Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('payment.shippingAddress')}</h3>
            <div className="space-y-4">
              <input name="name" type="text" placeholder={t('payment.fullName')} className="w-full p-3 border rounded-md focus:ring-orange-500 focus:border-orange-500" required />
              <input name="address" type="text" placeholder={t('payment.address')} className="w-full p-3 border rounded-md focus:ring-orange-500 focus:border-orange-500" required />
              <div className="grid grid-cols-2 gap-4">
                <input name="city" type="text" placeholder={t('payment.city')} className="w-full p-3 border rounded-md focus:ring-orange-500 focus:border-orange-500" required />
                <input name="zip" type="text" placeholder={t('payment.zip')} className="w-full p-3 border rounded-md focus:ring-orange-500 focus:border-orange-500" required />
              </div>
            </div>
          </div>
          
          {/* Payment Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">{t('payment.paymentInfo')}</h3>
            <div className="space-y-4">
              <div>
                <div className="relative">
                    <input name="cardNumber" type="tel" inputMode="numeric" placeholder="XXXX XXXX XXXX XXXX" value={cardNumber} onChange={handleCardNumberChange} className="w-full p-3 pl-12 border rounded-md focus:ring-orange-500 focus:border-orange-500" required />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <CreditCardIcon className="w-6 h-6" />
                    </div>
                </div>
                 <p className="text-xs text-gray-500 mt-1 pl-1">{t('payment.cardNumberHint')}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <div className="relative">
                        <input name="expiry" type="tel" inputMode="numeric" placeholder={t('payment.expiry')} value={expiry} onChange={handleExpiryChange} className="w-full p-3 pl-12 border rounded-md focus:ring-orange-500 focus:border-orange-500" required />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <CalendarIcon className="w-6 h-6" />
                        </div>
                    </div>
                     <p className="text-xs text-gray-500 mt-1 pl-1">{t('payment.expiryHint')}</p>
                </div>
                <div>
                     <div className="relative">
                        <input name="cvc" type="tel" inputMode="numeric" placeholder={t('payment.cvc')} maxLength={4} className="w-full p-3 pl-12 border rounded-md focus:ring-orange-500 focus:border-orange-500" required />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <LockIcon className="w-6 h-6" />
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 pl-1">{t('payment.cvcHint')}</p>
                </div>
              </div>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <div className="pt-4">
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:bg-orange-300"
            >
              {isProcessing ? t('payment.processing') : t('payment.pay', { amount: formatPrice(total, locale) })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
