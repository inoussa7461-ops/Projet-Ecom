import React, { useState, useEffect } from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { useTranslation } from '../context/i18n';
import { EyeIcon } from './icons/EyeIcon';
import { EyeOffIcon } from './icons/EyeOffIcon';

interface AuthModalProps {
  isOpen: boolean;
  view: 'login' | 'signup';
  role: 'client' | 'owner';
  error: string | null;
  isProcessing: boolean;
  onClose: () => void;
  onSwitchView: (view: 'login' | 'signup') => void;
  onSubmit: (data: { name?: string; email: string; password?: string, rememberMe?: boolean }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ 
  isOpen, 
  view,
  role,
  error,
  isProcessing,
  onClose, 
  onSwitchView,
  onSubmit 
}) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Reset fields when modal opens or view changes
      setPassword('');
      setName('');
      setIsPasswordVisible(false);
      
      if (view === 'login') {
        const rememberedEmail = localStorage.getItem('bbkshop_remembered_email');
        if (rememberedEmail) {
          setEmail(rememberedEmail);
          setRememberMe(true);
        } else {
            setEmail('');
            setRememberMe(false);
        }
      } else {
          setEmail('');
      }
    }
  }, [isOpen, view]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, email, password, rememberMe });
  };

  const handleForgotPassword = () => {
    alert(t('authModal.forgotPasswordAction'));
  };

  if (!isOpen) return null;

  const isLoginView = view === 'login';

  const getTitle = () => {
    if (isLoginView) {
        return role === 'owner' ? t('authModal.loginTitleOwner') : t('authModal.loginTitle');
    }
    return role === 'owner' ? t('authModal.signupTitleOwner') : t('authModal.signupTitle');
  }

  const getSubTitle = () => {
    if (isLoginView) {
        return role === 'owner' ? t('authModal.loginSubOwner') : t('authModal.loginSub');
    }
    return role === 'owner' ? t('authModal.signupSubOwner') : t('authModal.signupSub');
  }

  // Owner cannot sign up, only login
  const canShowSignupFields = role === 'client' || (role === 'owner' && view === 'signup');

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-4" onClick={e => e.stopPropagation()}>
        <div className="p-8 relative">
            <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-20"
                aria-label={t('product.close')}
            >
                <CloseIcon className="w-6 h-6" />
            </button>
            <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-gray-800">
                    {getTitle()}
                </h2>
                <p className="text-gray-500 mt-1">
                    {getSubTitle()}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {!isLoginView && canShowSignupFields && (
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">{t('authModal.fullName')}</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                            placeholder={t('authModal.fullNamePlaceholder')}
                            required
                        />
                    </div>
                )}
                 <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">{t('authModal.email')}</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                        placeholder={t('authModal.emailPlaceholder')}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">{t('authModal.password')}</label>
                    <div className="relative mt-1">
                        <input
                            id="password"
                            type={isPasswordVisible ? 'text' : 'password'}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                            placeholder={t('authModal.passwordPlaceholder')}
                            required
                        />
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
                
                {isLoginView && (
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                {t('authModal.rememberMe')}
                            </label>
                        </div>
                        {role === 'client' && (
                             <div className="text-sm">
                                <a href="#" onClick={(e) => { e.preventDefault(); handleForgotPassword(); }} className="font-medium text-orange-600 hover:text-orange-500">
                                    {t('authModal.forgotPassword')}
                                </a>
                            </div>
                        )}
                    </div>
                )}
                
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:bg-orange-300 disabled:cursor-not-allowed"
                >
                    {isProcessing ? t('payment.processing') : (isLoginView ? t('authModal.loginButton') : t('authModal.signupButton'))}
                </button>
            </form>

            {role === 'client' && (
              <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                      {isLoginView ? t('authModal.noAccount') : t('authModal.hasAccount')}
                      <button
                          type="button"
                          onClick={() => onSwitchView(isLoginView ? 'signup' : 'login')}
                          className="font-medium text-orange-600 hover:text-orange-500 ml-1"
                      >
                          {isLoginView ? t('authModal.signupNow') : t('authModal.loginNow')}
                      </button>
                  </p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};