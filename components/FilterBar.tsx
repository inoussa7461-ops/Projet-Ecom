
import React from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { useTranslation } from '../context/i18n';

interface FilterBarProps {
  categories: string[];
  currentFilter: string;
  onFilterChange: (category: string) => void;
  currentSort: string;
  onSortChange: (sort: string) => void;
  onClear: () => void;
  isFilterActive: boolean;
}

export const FilterBar: React.FC<FilterBarProps> = ({ 
    categories, 
    currentFilter, 
    onFilterChange,
    currentSort,
    onSortChange,
    onClear,
    isFilterActive
}) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label htmlFor="category-filter" className="text-sm font-medium text-gray-700 mr-2">{t('filterBar.category')}</label>
          <select
            id="category-filter"
            value={currentFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500"
          >
            {categories.map(cat => <option key={cat} value={cat}>{t(`categories.${cat}`)}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="sort-order" className="text-sm font-medium text-gray-700 mr-2">{t('filterBar.sortBy')}</label>
          <select
            id="sort-order"
            value={currentSort}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500"
          >
            <option value="default">{t('filterBar.relevance')}</option>
            <option value="rating_desc">{t('filterBar.rating')}</option>
            <option value="price_asc">{t('filterBar.priceAsc')}</option>
            <option value="price_desc">{t('filterBar.priceDesc')}</option>
          </select>
        </div>
      </div>
      {isFilterActive && (
          <button 
            onClick={onClear} 
            className="flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:text-orange-500 transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
            {t('filterBar.reset')}
          </button>
      )}
    </div>
  );
};
