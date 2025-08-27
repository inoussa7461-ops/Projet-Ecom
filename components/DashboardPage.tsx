

import React, { useState, useEffect } from 'react';
import { User, Order } from '../types';
import { useTranslation } from '../context/i18n';
import { formatPrice } from '../utils/currency';
import { UserIcon } from './icons/UserIcon';

interface DashboardPageProps {
  user: User;
  orders: Order[];
  onBackToShop: () => void;
  onLogout: () => void;
  onUpdateProfile: (updatedUser: User) => void;
}

type ActiveTab = 'orders' | 'profile';

const NoOrdersIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 58H14C11.79 58 10 56.21 10 54V10C10 7.79 11.79 6 14 6H38.89C39.42 6 39.93 6.21 40.32 6.58L53.42 19.08C53.79 19.45 54 19.95 54 20.5V54C54 56.21 52.21 58 50 58Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M38 6V20H54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 38H40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 46H32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
    const { t } = useTranslation();
    const statusClasses: Record<Order['status'], string> = {
        Delivered: 'bg-green-100 text-green-800',
        Shipped: 'bg-blue-100 text-blue-800',
        Processing: 'bg-yellow-100 text-yellow-800',
        Cancelled: 'bg-red-100 text-red-800',
    };
    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status]}`}>
            {t(`dashboard.status.${status}`)}
        </span>
    );
};

export const DashboardPage: React.FC<DashboardPageProps> = ({ user, orders, onBackToShop, onLogout, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('orders');
  const { t, getLocalized, locale } = useTranslation();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({ name: user.name, email: user.email, avatarUrl: user.avatarUrl || '' });

  useEffect(() => {
    setProfileData({ name: user.name, email: user.email, avatarUrl: user.avatarUrl || '' });
  }, [user]);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSave = () => {
    onUpdateProfile({ ...user, ...profileData });
    setIsEditingProfile(false);
  };
  
  const handleProfileCancel = () => {
    setProfileData({ name: user.name, email: user.email, avatarUrl: user.avatarUrl || '' });
    setIsEditingProfile(false);
  };
  
  const NavItem: React.FC<{ tab: ActiveTab; label: string; }> = ({ tab, label }) => (
    <button
        onClick={() => setActiveTab(tab)}
        className={`w-full text-left px-4 py-3 rounded-lg text-md font-medium transition-colors ${
            activeTab === tab 
            ? 'bg-orange-500 text-white shadow' 
            : 'text-gray-600 hover:bg-gray-100'
        }`}
    >
        {label}
    </button>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 animate-fade-in">
        <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">{t('dashboard.title')}</h1>
                 <button onClick={onBackToShop} className="bg-orange-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-orange-600 transition-colors">
                    {t('dashboard.menu.backToShop')}
                </button>
            </div>
        </header>

        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="w-full md:w-1/4 lg:w-1/5">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <div className="flex flex-col items-center mb-6">
                            <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mb-3 overflow-hidden">
                                {user.avatarUrl ? (
                                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    <UserIcon className="w-10 h-10 text-orange-500" />
                                )}
                            </div>
                            <h2 className="font-bold text-lg text-gray-800 truncate">{t('dashboard.welcome', { name: user.name.split(' ')[0] })}</h2>
                            <p className="text-sm text-gray-500 truncate">{user.email}</p>
                        </div>
                        <nav className="space-y-2">
                           <NavItem tab="orders" label={t('dashboard.menu.orders')} />
                           <NavItem tab="profile" label={t('dashboard.menu.profile')} />
                           <button
                                onClick={onLogout}
                                className="w-full text-left px-4 py-3 rounded-lg text-md font-medium text-gray-600 hover:bg-gray-100"
                           >
                               {t('dashboard.menu.logout')}
                           </button>
                        </nav>
                    </div>
                </aside>

                {/* Content */}
                <div className="w-full md:w-3/4 lg:w-4/5">
                    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-sm min-h-[60vh]">
                        {activeTab === 'orders' && (
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('dashboard.orders.title')}</h3>
                                {orders.length > 0 ? (
                                    <div className="space-y-6">
                                        {orders.map(order => (
                                            <div key={order.id} className="border border-gray-200 rounded-lg overflow-hidden">
                                                <div className="bg-gray-50 p-4 flex flex-wrap justify-between items-center gap-4">
                                                    <div>
                                                        <p className="font-bold text-gray-800">{t('dashboard.orders.orderId')}{order.id}</p>
                                                        <p className="text-sm text-gray-500">{t('dashboard.orders.date')}: {order.date}</p>
                                                    </div>
                                                    <div><StatusBadge status={order.status} /></div>
                                                </div>
                                                <div className="p-4">
                                                    <ul className="space-y-4">
                                                        {order.items.map(item => (
                                                            <li key={item.id} className="flex items-center gap-4">
                                                                <img src={item.imageUrl} alt={getLocalized(item.name)} className="w-16 h-16 object-cover rounded-md" />
                                                                <div className="flex-grow">
                                                                    <p className="font-semibold text-gray-700">{getLocalized(item.name)}</p>
                                                                    <p className="text-sm text-gray-500">{t('dashboard.orders.quantity')}: {item.quantity}</p>
                                                                </div>
                                                                <p className="font-medium text-gray-800">{formatPrice(item.salePrice ?? item.price, locale)}</p>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div className="bg-gray-50 p-4 text-right">
                                                    <p className="font-bold text-lg">{t('dashboard.orders.total')}: <span className="text-orange-600">{formatPrice(order.total, locale)}</span></p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-10 flex flex-col items-center">
                                        <NoOrdersIcon className="w-32 h-32 text-gray-300 mb-4" />
                                        <p className="text-xl font-semibold text-gray-600">{t('dashboard.orders.noOrders')}</p>
                                        <button onClick={onBackToShop} className="mt-4 bg-orange-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-orange-600 transition-colors">
                                            {t('cart.continueShopping')}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                        {activeTab === 'profile' && (
                           <div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-6">{isEditingProfile ? t('dashboard.profile.editingTitle') : t('dashboard.profile.title')}</h3>
                                <div className="space-y-4 max-w-lg">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">{t('dashboard.profile.fullName')}</label>
                                        <input 
                                          id="name"
                                          name="name"
                                          type="text" 
                                          value={profileData.name}
                                          onChange={handleProfileChange}
                                          disabled={!isEditingProfile} 
                                          className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100 disabled:cursor-not-allowed" 
                                        />
                                    </div>
                                     <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">{t('dashboard.profile.email')}</label>
                                        <input 
                                          id="email"
                                          name="email"
                                          type="email" 
                                          value={profileData.email}
                                          onChange={handleProfileChange}
                                          disabled={!isEditingProfile} 
                                          className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100 disabled:cursor-not-allowed" 
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="avatarUrl" className="block text-sm font-medium text-gray-700">{t('dashboard.profile.avatarUrl')}</label>
                                        <input 
                                          id="avatarUrl"
                                          name="avatarUrl"
                                          type="text" 
                                          value={profileData.avatarUrl}
                                          onChange={handleProfileChange}
                                          disabled={!isEditingProfile} 
                                          className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 disabled:bg-gray-100 disabled:cursor-not-allowed" 
                                          placeholder={t('dashboard.profile.avatarUrlPlaceholder')}
                                        />
                                    </div>
                                    <div className="pt-2 flex items-center space-x-4">
                                        {isEditingProfile ? (
                                            <>
                                                <button
                                                    onClick={handleProfileSave}
                                                    className="bg-green-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-green-600 transition-colors"
                                                >
                                                    {t('dashboard.profile.save')}
                                                </button>
                                                <button
                                                    onClick={handleProfileCancel}
                                                    className="bg-gray-200 text-gray-700 font-semibold py-2 px-6 rounded-full hover:bg-gray-300 transition-colors"
                                                >
                                                    {t('dashboard.profile.cancel')}
                                                </button>
                                            </>
                                        ) : (
                                            <button 
                                              onClick={() => setIsEditingProfile(true)} 
                                              className="bg-orange-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-orange-600 transition-colors">
                                                {t('dashboard.profile.edit')}
                                            </button>
                                        )}
                                    </div>
                                </div>
                           </div>
                        )}
                    </div>
                </div>
            </div>
        </main>

        <Footer />
    </div>
  );
};

// A minimal footer to avoid re-importing the main one and creating dependency cycles.
const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-gray-800 text-white mt-16">
        <div className="bg-gray-900 py-4">
            <p className="text-center text-gray-500 text-sm">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        </div>
    </footer>
  );
};