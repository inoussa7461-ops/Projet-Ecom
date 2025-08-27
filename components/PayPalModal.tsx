import React, { useState } from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { useTranslation } from '../context/i18n';
import { formatPrice } from '../utils/currency';
import { EmailIcon } from './icons/EmailIcon';
import { LockIcon } from './icons/LockIcon';
import { EyeIcon } from './icons/EyeIcon';
import { EyeOffIcon } from './icons/EyeOffIcon';

interface PayPalModalProps {
  onClose: () => void;
  onPaymentSuccess: () => void;
  total: number;
}

export const PayPalModal: React.FC<PayPalModalProps> = ({ onClose, onPaymentSuccess, total }) => {
  const { t, locale } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        setError(t('payment.emailError'));
        return;
    }

    if (!password) {
        setError(t('payment.passwordError'));
        return;
    }

    setError('');
    setIsProcessing(true);
    setTimeout(() => {
        onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in" role="dialog" aria-modal="true">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm m-4 relative p-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-20" aria-label={t('product.close')}>
          <CloseIcon className="w-6 h-6" />
        </button>
        
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">{t('payment.paypalTitle')}</h2>
        <p className="text-center text-gray-500 mb-6">{t('payment.paypalSub')}</p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
             <div>
                <label htmlFor="paypal-email" className="block text-sm font-medium text-gray-700">{t('payment.email')}</label>
                 <div className="relative mt-1">
                    <input
                        id="paypal-email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="block w-full px-3 py-2 pl-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder={t('authModal.emailPlaceholder')}
                        required
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <EmailIcon className="w-5 h-5" />
                    </div>
                </div>
            </div>
            <div>
                <label htmlFor="paypal-password">{t('payment.password')}</label>
                 <div className="relative mt-1">
                    <input
                        id="paypal-password"
                        type={isPasswordVisible ? 'text' : 'password'}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="block w-full px-3 py-2 pl-10 pr-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder={t('authModal.passwordPlaceholder')}
                        required
                    />
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <LockIcon className="w-5 h-5" />
                    </div>
                     <button
                        type="button"
                        onClick={() => setIsPasswordVisible(prev => !prev)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                        aria-label={isPasswordVisible ? t('authModal.hidePassword') : t('authModal.showPassword')}
                    >
                        {isPasswordVisible ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            
            <div className="pt-4">
                <button
                type="submit"
                disabled={isProcessing}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:bg-blue-400"
                >
                    {isProcessing ? t('payment.processing') : `${t('payment.loginAndPay')} ${formatPrice(total, locale)}`}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};