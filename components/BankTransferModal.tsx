
import React, { useState } from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { formatPrice } from '../utils/currency';
import { useTranslation } from '../context/i18n';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';

interface BankTransferModalProps {
  onClose: () => void;
  onPaymentSuccess: () => void;
  total: number;
}

export const BankTransferModal: React.FC<BankTransferModalProps> = ({ onClose, onPaymentSuccess, total }) => {
  const { t, locale } = useTranslation();
  const [holderName, setHolderName] = useState('');
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const orderTimestampRef = React.useRef(Date.now());
  const [isCopied, setIsCopied] = useState(false);
  
  const orderReference = t('payment.referenceValue', { timestamp: orderTimestampRef.current });

  const handleCopy = () => {
    navigator.clipboard.writeText(orderReference).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!holderName) {
      setError(t('payment.holderNameError'));
      return;
    }
    if (!reference) {
      setError(t('payment.transactionRefError'));
      return;
    }
    setError('');
    setIsProcessing(true);
    setTimeout(() => {
        onPaymentSuccess();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in" role="dialog" aria-modal="true">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg m-4 relative max-h-[90vh] overflow-y-auto">
         <div className="sticky top-0 bg-white p-6 border-b z-10">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" aria-label={t('product.close')}>
                <CloseIcon className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-center text-gray-800">{t('payment.transferTitle')}</h2>
        </div>

        <div className="p-8">
            <p className="text-center text-gray-500 mb-6">{t('payment.transferSub')}</p>
            
            <div className="bg-gray-50 rounded-lg p-6 my-6 border">
                <h3 className="font-semibold text-lg text-gray-800">{t('payment.accountDetails')}</h3>
                <div className="mt-4 space-y-2 text-gray-600">
                    <p><span className="font-medium text-gray-800">{t('payment.beneficiary')}:</span> BBKshop SARL</p>
                    <p><span className="font-medium text-gray-800">{t('payment.iban')}:</span> SN00 1234 5678 9101 1121 3141 516</p>
                    <p><span className="font-medium text-gray-800">{t('payment.swift')}:</span> BBKSNDA1XXX</p>
                    <p><span className="font-medium text-gray-800">{t('payment.bank')}:</span> Banque Panafricaine de Commerce</p>
                    <p className="mt-4 font-bold"><span className="font-medium text-gray-800">{t('payment.amountToTransfer')}:</span> {formatPrice(total, locale)}</p>
                    <div className="font-bold flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-gray-800">{t('payment.reference')}:</span>
                        <span>{orderReference}</span>
                        <button type="button" onClick={handleCopy} className="p-1 rounded-md hover:bg-gray-200 transition-colors text-sm flex items-center gap-1" aria-label={t('payment.copyReference')}>
                            {isCopied ? <CheckIcon className="w-4 h-4 text-green-500" /> : <ClipboardIcon className="w-4 h-4 text-gray-500" />}
                            {isCopied ? t('payment.copied') : ''}
                        </button>
                    </div>
                </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <label htmlFor="holderName" className="block text-sm font-medium text-gray-700">{t('payment.holderName')}</label>
                    <input
                        id="holderName"
                        type="text"
                        value={holderName}
                        onChange={(e) => setHolderName(e.target.value)}
                        className="mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                </div>
                 <div>
                    <label htmlFor="reference" className="block text-sm font-medium text-gray-700">{t('payment.transactionRef')}</label>
                    <input
                        id="reference"
                        type="text"
                        value={reference}
                        onChange={(e) => setReference(e.target.value)}
                        className="mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    />
                </div>
                 {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                 <p className="text-center text-sm text-gray-500">{t('payment.transferNotice')}</p>
                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:bg-orange-300"
                    >
                        {isProcessing ? t('payment.processing') : t('payment.confirmAndFinalize')}
                    </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};
