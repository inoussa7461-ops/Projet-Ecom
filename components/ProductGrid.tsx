
import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './ProductCardSkeleton';
import { useTranslation } from '../context/i18n';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  isLoading: boolean;
  showSalePrice: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart, onProductClick, isLoading, showSalePrice }) => {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 9 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    );
  }
  
  if (products.length === 0) {
    return (
        <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-700">{t('productGrid.noProducts')}</h2>
            <p className="text-gray-500 mt-2">{t('productGrid.noProductsSuggestion')}</p>
        </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart}
            onCardClick={onProductClick}
            showSalePrice={showSalePrice}
        />
      ))}
    </div>
  );
};