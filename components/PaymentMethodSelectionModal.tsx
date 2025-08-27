
import React from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { MobileIcon } from './icons/MobileIcon';
import { BankIcon } from './icons/BankIcon';
import { PayPalIcon } from './icons/PayPalIcon';
import { useTranslation } from '../context/i18n';

interface PaymentMethodSelectionModalProps {
    onClose: () => void;
    onSelectMethod: (method: 'card' | 'momo' | 'transfer' | 'paypal') => void;
}

const MethodButton: React.FC<{
    onClick: () => void;
    label: string;
    icon: React.ReactNode;
}> = ({ onClick, label, icon }) => (
    <button
        onClick={onClick}
        className="w-full flex items-center p-4 border rounded-lg hover:bg-gray-50 hover:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all duration-200"
    >
        <div className="text-orange-500 mr-4">{icon}</div>
        <span className="text-lg font-semibold text-gray-700">{label}</span>
    </button>
);

export const PaymentMethodSelectionModal: React.FC<PaymentMethodSelectionModalProps> = ({ onClose, onSelectMethod }) => {
    const { t } = useTranslation();
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in" role="dialog" aria-modal="true">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-4 relative p-8">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-20" aria-label={t('product.close')}>
                    <CloseIcon className="w-6 h-6" />
                </button>
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">{t('payment.selectMethod')}</h2>
                <div className="space-y-4">
                    <MethodButton
                        onClick={() => onSelectMethod('card')}
                        label={t('payment.creditCard')}
                        icon={<CreditCardIcon className="w-8 h-8"/>}
                    />
                    <MethodButton
                        onClick={() => onSelectMethod('momo')}
                        label={t('payment.mobileMoney')}
                        icon={<MobileIcon className="w-8 h-8"/>}
                    />
                    <MethodButton
                        onClick={() => onSelectMethod('transfer')}
                        label={t('payment.bankTransfer')}
                        icon={<BankIcon className="w-8 h-8"/>}
                    />
                    <MethodButton
                        onClick={() => onSelectMethod('paypal')}
                        label={t('payment.paypal')}
                        icon={<PayPalIcon className="w-8 h-8"/>}
                    />
                </div>
            </div>
        </div>
    );
};
