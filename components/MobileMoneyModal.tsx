
import React, { useState } from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';
import { MobileIcon } from './icons/MobileIcon';

interface MobileMoneyModalProps {
  onClose: () => void;
  onPaymentSuccess: () => void;
  total: number;
}

export const MobileMoneyModal: React.FC<MobileMoneyModalProps> = ({ onClose, onPaymentSuccess, total }) => {
  const { t, locale } = useTranslation();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Simple check for at least 9 digits, allowing for spaces, dashes, and an optional leading +
    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^\+?\d{9,}$/.test(cleanPhone)) {
      setError(t('payment.phoneError'));
      return;
    }
    setError('');
    setIsProcessing(true);
    setTimeout(() => {
        // Simulate sending a push notification to the user's phone
        onPaymentSuccess();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in" role="dialog" aria-modal="true">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-4 relative p-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-20" aria-label={t('product.close')}>
          <CloseIcon className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">{t('payment.momoTitle')}</h2>
        <p className="text-center text-gray-500 mb-6">{t('payment.momoSub')}</p>
        
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">{t('payment.phone')}</label>
             <div className="relative mt-1">
                <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="block w-full px-3 py-3 pl-12 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    placeholder="7X XXX XX XX"
                    required
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <MobileIcon className="w-6 h-6" />
                </div>
            </div>
            <p className="text-xs text-gray-500 mt-1 pl-1">{t('payment.phoneHint')}</p>
          </div>
          
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <div className="pt-4">
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:bg-orange-300"
            >
              {isProcessing ? t('payment.momoProcessing') : t('payment.pay', { amount: formatPrice(total, locale) })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
