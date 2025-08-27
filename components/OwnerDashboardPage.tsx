
import React, { useState, useMemo } from 'react';
import { User, Order, Product } from '../types';
import { useTranslation } from '../context/i18n';
import { formatPrice } from '../utils/currency';
import { UserIcon } from './icons/UserIcon';
import { ProductEditModal } from './ProductEditModal';

interface OwnerDashboardPageProps {
  user: User;
  orders: Order[];
  products: Product[];
  customers: User[];
  onBackToShop: () => void;
  onLogout: () => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Omit<Product, 'id' | 'rating' | 'reviews'>) => void;
  onDeleteProduct: (productId: number) => void;
}

type ActiveTab = 'overview' | 'orders' | 'products' | 'customers';

const RevenueIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);
const BoxIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
);
const TagIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
);
const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

const DeleteConfirmationModal: React.FC<{ productName: string; onConfirm: () => void; onCancel: () => void }> = ({ productName, onConfirm, onCancel }) => {
    const { t } = useTranslation();
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in" onClick={onCancel}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-4 p-8 text-center relative" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-gray-800">{t('ownerDashboard.products.deleteModalTitle')}</h3>
                <p className="text-gray-600 my-4">
                    {t('ownerDashboard.products.deleteModalMessage', { name: productName })}
                </p>
                <div className="flex justify-end gap-4 mt-6">
                    <button
                        onClick={onCancel}
                        className="py-2 px-6 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                    >
                        {t('ownerDashboard.products.deleteModalCancel')}
                    </button>
                    <button
                        onClick={onConfirm}
                        className="py-2 px-6 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
                    >
                        {t('ownerDashboard.products.deleteModalConfirm')}
                    </button>
                </div>
            </div>
        </div>
    );
};


export const OwnerDashboardPage: React.FC<OwnerDashboardPageProps> = (props) => {
  const { user, orders, products, customers, onBackToShop, onLogout, onUpdateOrderStatus, onUpdateProduct, onAddProduct, onDeleteProduct } = props;
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | 'new' | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const { t, getLocalized, locale } = useTranslation();

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, order) => order.status !== 'Cancelled' ? sum + order.total : sum, 0);
    const totalOrders = orders.length;
    return { totalRevenue, totalOrders, totalProducts: products.filter(p => !p.isArchived).length, totalCustomers: customers.length };
  }, [orders, products, customers]);

  const handleConfirmDelete = () => {
    if (productToDelete) {
      onDeleteProduct(productToDelete.id);
      setProductToDelete(null);
    }
  };

  const NavItem: React.FC<{ tab: ActiveTab; label: string; }> = ({ tab, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`w-full text-left px-4 py-3 rounded-lg text-md font-medium transition-colors ${
        activeTab === tab ? 'bg-orange-500 text-white shadow' : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 animate-fade-in">
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">{t('ownerDashboard.title')}</h1>
          <button onClick={onBackToShop} className="bg-orange-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-orange-600 transition-colors">
            {t('ownerDashboard.menu.backToShop')}
          </button>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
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
                <h2 className="font-bold text-lg text-gray-800 truncate">{t('ownerDashboard.welcome', { name: user.name.split(' ')[0] })}</h2>
                <p className="text-sm text-gray-500 truncate">{user.email}</p>
              </div>
              <nav className="space-y-2">
                <NavItem tab="overview" label={t('ownerDashboard.menu.overview')} />
                <NavItem tab="orders" label={t('ownerDashboard.menu.orders')} />
                <NavItem tab="products" label={t('ownerDashboard.menu.products')} />
                <NavItem tab="customers" label={t('ownerDashboard.menu.customers')} />
                <button onClick={onLogout} className="w-full text-left px-4 py-3 rounded-lg text-md font-medium text-gray-600 hover:bg-gray-100">
                  {t('ownerDashboard.menu.logout')}
                </button>
              </nav>
            </div>
          </aside>

          <div className="w-full md:w-3/4 lg:w-4/5">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-sm min-h-[70vh]">
              {activeTab === 'overview' && <OverviewStats stats={stats} />}
              {activeTab === 'orders' && <OrdersManagement orders={orders} onUpdateStatus={onUpdateOrderStatus} />}
              {activeTab === 'products' && <ProductsManagement products={products} onEdit={setEditingProduct} onAdd={() => setEditingProduct('new')} onDelete={setProductToDelete} />}
              {activeTab === 'customers' && <CustomersManagement customers={customers} />}
            </div>
          </div>
        </div>
      </main>
      
      {(editingProduct) && (
        <ProductEditModal
          product={editingProduct === 'new' ? null : editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={(data) => {
            if (editingProduct === 'new') {
                const newProduct = {
                    ...data,
                    name: { fr: data.name_fr, en: data.name_en, es: data.name_en, de: data.name_en },
                    description: { fr: data.description_fr, en: data.description_en, es: data.description_en, de: data.description_en },
                };
                onAddProduct(newProduct);
            } else {
                onUpdateProduct({
                    ...editingProduct,
                    name: { fr: data.name_fr, en: data.name_en, es: data.name_en, de: data.name_en },
                    description: { fr: data.description_fr, en: data.description_en, es: data.description_en, de: data.description_en },
                    price: data.price,
                    salePrice: data.salePrice,
                    stock: data.stock,
                    category: data.category,
                    imageUrl: data.imageUrl,
                });
            }
            setEditingProduct(null);
          }}
        />
      )}
       {productToDelete && (
        <DeleteConfirmationModal
            productName={getLocalized(productToDelete.name)}
            onConfirm={handleConfirmDelete}
            onCancel={() => setProductToDelete(null)}
        />
      )}
    </div>
  );
};

// Sub-components for clarity
const OverviewStats: React.FC<{ stats: ReturnType<typeof useMemo<any>> }> = ({ stats }) => {
  const { t, locale } = useTranslation();
  const statCards = [
    { title: t('ownerDashboard.overview.totalRevenue'), value: formatPrice(stats.totalRevenue, locale), icon: <RevenueIcon className="w-7 h-7 text-green-600" />, bgColor: 'bg-green-100' },
    { title: t('ownerDashboard.overview.totalOrders'), value: stats.totalOrders, icon: <BoxIcon className="w-7 h-7 text-blue-600" />, bgColor: 'bg-blue-100' },
    { title: t('ownerDashboard.overview.totalProducts'), value: stats.totalProducts, icon: <TagIcon className="w-7 h-7 text-purple-600" />, bgColor: 'bg-purple-100' },
    { title: t('ownerDashboard.overview.totalCustomers'), value: stats.totalCustomers, icon: <UsersIcon className="w-7 h-7 text-yellow-600" />, bgColor: 'bg-yellow-100' },
  ];

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('ownerDashboard.overview.title')}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {statCards.map(card => (
          <div key={card.title} className="p-5 rounded-lg bg-gray-50 flex items-center gap-5 border border-gray-200">
            <div className={`flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-full ${card.bgColor}`}>
                {card.icon}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const OrdersManagement: React.FC<{ orders: Order[], onUpdateStatus: (id: string, status: Order['status']) => void }> = ({ orders, onUpdateStatus }) => {
  const { t, locale } = useTranslation();
  const orderStatuses: Order['status'][] = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('ownerDashboard.orders.title')}</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.orders.orderId')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.orders.customer')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.orders.date')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.orders.total')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.orders.status')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map(order => (
              <tr key={order.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatPrice(order.total, locale)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <select
                    value={order.status}
                    onChange={(e) => onUpdateStatus(order.id, e.target.value as Order['status'])}
                    className="p-1 rounded-md border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  >
                    {orderStatuses.map(s => <option key={s} value={s}>{t(`dashboard.status.${s}`)}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ProductsManagement: React.FC<{ products: Product[], onEdit: (p: Product) => void, onAdd: () => void, onDelete: (p: Product) => void }> = ({ products, onEdit, onAdd, onDelete }) => {
  const { t, getLocalized, locale } = useTranslation();
  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">{t('ownerDashboard.products.title')}</h3>
            <button onClick={onAdd} className="bg-green-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
                {t('ownerDashboard.products.addProduct')}
            </button>
        </div>
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.products.product')}</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.products.price')}</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.products.stock')}</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.products.actions')}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {products.filter(p => !p.isArchived).map(p => (
                        <tr key={p.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10">
                                        <img className="h-10 w-10 rounded-md object-cover" src={p.imageUrl} alt={getLocalized(p.name)} />
                                    </div>
                                    <div className="ml-4">
                                        <div className="text-sm font-medium text-gray-900">{getLocalized(p.name)}</div>
                                        <div className="text-sm text-gray-500">{t(`categories.${p.category}`)}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatPrice(p.price, locale)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{p.stock}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                <button onClick={() => onEdit(p)} className="text-indigo-600 hover:text-indigo-900">{t('ownerDashboard.products.edit')}</button>
                                <button onClick={() => onDelete(p)} className="text-red-600 hover:text-red-900">{t('ownerDashboard.products.delete')}</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};

const CustomersManagement: React.FC<{ customers: User[] }> = ({ customers }) => {
    const { t } = useTranslation();
    return (
        <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('ownerDashboard.customers.title')}</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.customers.customer')}</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.customers.email')}</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('ownerDashboard.customers.role')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {customers.map(customer => (
                        <tr key={customer.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 h-10 w-10">
                                        {customer.avatarUrl ? (
                                            <img className="h-10 w-10 rounded-full object-cover" src={customer.avatarUrl} alt={customer.name} />
                                        ) : (
                                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                <UserIcon className="h-6 w-6 text-gray-500" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="ml-4">
                                        <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{customer.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{customer.role}</td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};