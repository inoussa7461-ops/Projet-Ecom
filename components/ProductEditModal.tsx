
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { useTranslation } from '../context/i18n';
import { mockProducts } from '../data/products';

interface ProductEditModalProps {
  product: Product | null;
  onClose: () => void;
  onSave: (data: any) => void;
}

export const ProductEditModal: React.FC<ProductEditModalProps> = ({ product, onClose, onSave }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name_fr: '',
    name_en: '',
    price: 0,
    salePrice: undefined as number | undefined,
    stock: 0,
    category: 'Hauts',
    description_fr: '',
    description_en: '',
    imageUrl: '',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name_fr: product.name.fr,
        name_en: product.name.en,
        price: product.price,
        salePrice: product.salePrice,
        stock: product.stock,
        category: product.category,
        description_fr: product.description.fr,
        description_en: product.description.en,
        imageUrl: product.imageUrl,
      });
    } else {
      // Reset for new product
      setFormData({
        name_fr: '', name_en: '', price: 0, salePrice: undefined, stock: 0, category: 'Hauts',
        description_fr: '', description_en: '', imageUrl: '',
      });
    }
  }, [product]);
  
  const categories = [...new Set(mockProducts.map(p => p.category))];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
        ...prev,
        [name]: (name === 'price' || name === 'stock' || name === 'salePrice') ? parseFloat(value) || 0 : value
    }));
  };
  
  const handleSalePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const value = e.target.value;
     setFormData(prev => ({ ...prev, salePrice: value === '' ? undefined : parseFloat(value) || 0 }));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-40 animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl m-4 relative max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
            <div className="sticky top-0 bg-white p-6 border-b z-10 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">{product ? t('ownerDashboard.editModal.editTitle') : t('ownerDashboard.editModal.addTitle')}</h2>
                <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600" aria-label={t('product.close')}>
                    <CloseIcon className="w-6 h-6" />
                </button>
            </div>
            <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField name="name_fr" label={t('ownerDashboard.editModal.productName')} value={formData.name_fr} onChange={handleChange} />
                    <InputField name="name_en" label={t('ownerDashboard.editModal.productNameEn')} value={formData.name_en} onChange={handleChange} />
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <InputField name="price" label={t('ownerDashboard.editModal.price')} type="number" step="0.01" value={formData.price} onChange={handleChange} />
                    <InputField name="salePrice" label={t('ownerDashboard.editModal.salePrice')} type="number" step="0.01" value={formData.salePrice || ''} onChange={handleSalePriceChange} />
                    <InputField name="stock" label={t('ownerDashboard.editModal.stock')} type="number" value={formData.stock} onChange={handleChange} />
                </div>
                <div>
                     <label className="block text-sm font-medium text-gray-700">{t('ownerDashboard.editModal.category')}</label>
                     <select name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500">
                        {categories.map(cat => <option key={cat} value={cat}>{t(`categories.${cat}`)}</option>)}
                     </select>
                </div>
                <InputField name="imageUrl" label={t('ownerDashboard.editModal.imageUrl')} value={formData.imageUrl} onChange={handleChange} />
                <TextAreaField name="description_fr" label={t('ownerDashboard.editModal.description')} value={formData.description_fr} onChange={handleChange} />
                <TextAreaField name="description_en" label={t('ownerDashboard.editModal.descriptionEn')} value={formData.description_en} onChange={handleChange} />
            </div>
            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 sticky bottom-0">
                <button type="button" onClick={onClose} className="py-2 px-4 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">{t('ownerDashboard.editModal.cancel')}</button>
                <button type="submit" className="py-2 px-4 bg-orange-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-orange-700">{t('ownerDashboard.editModal.save')}</button>
            </div>
        </form>
      </div>
    </div>
  );
};

const InputField = ({ label, ...props }: any) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <input {...props} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500" />
    </div>
);

const TextAreaField = ({ label, ...props }: any) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <textarea {...props} rows={3} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500" />
    </div>
);
