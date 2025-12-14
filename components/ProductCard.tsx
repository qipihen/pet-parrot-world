
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../lib/context';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [showNotice, setShowNotice] = useState(false);
  const { t } = useLanguage();

  const handleClick = (e: React.MouseEvent) => {
    if (!product.stock) {
      e.preventDefault(); // Stop navigation
      setShowNotice(true);
      // Hide the notice after 2 seconds
      setTimeout(() => setShowNotice(false), 2000);
    }
  };

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group block h-full relative select-none"
      onClick={handleClick}
    >
      {/* Toast Notification Overlay (Appears on click when out of stock) */}
      {showNotice && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in zoom-in duration-200">
           <div className="bg-navy/95 backdrop-blur-md text-white px-4 py-3 rounded-xl shadow-2xl text-center transform scale-100 border border-white/10">
             <span className="font-bold text-sm block mb-1">{t('comingSoon')}</span>
             <span className="text-xs text-white/90">{t('stayTuned')}</span>
           </div>
        </div>
      )}

      <div className={`h-full bg-white rounded-lg sm:rounded-xl border border-gray-100 hover:border-brand-light shadow-sm hover:shadow-xl hover:shadow-brand/5 transition-all duration-300 flex flex-col overflow-hidden ${!product.stock ? 'opacity-85' : ''}`}>
        {/* Image - Aspect Square */}
        <div className="relative aspect-square overflow-hidden bg-paper">
          <img 
            src={product.image} 
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-500 ${product.stock ? 'group-hover:scale-105' : 'grayscale filter contrast-75'}`}
          />
          
          {/* Stock Status Badge (Visual Indicator) */}
          {!product.stock && (
             <div className="absolute top-3 left-3 bg-gray-900/90 backdrop-blur text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-sm">
                {t('comingSoon')}
             </div>
          )}

          {/* Cart Icon - Only show if in stock */}
          {product.stock && (
            <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur p-2 rounded-full shadow-sm text-brand opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all z-10 hidden sm:block">
                <ShoppingCart className="w-5 h-5" />
            </div>
          )}
        </div>
        
        {/* Content - Compact padding for mobile */}
        <div className="p-3 sm:p-5 flex flex-col flex-grow">
          {/* Tags - Hidden on small screens to save space */}
          <div className="hidden sm:flex gap-1 mb-2.5 flex-wrap">
            {product.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-brand-light text-olive rounded-sm">
                {tag}
              </span>
            ))}
          </div>
          
          {/* Title - Smaller font on mobile, line clamp 2 */}
          <h3 className={`text-sm sm:text-h5 font-bold mb-1.5 line-clamp-2 transition-colors leading-snug min-h-[2.5em] sm:min-h-0 ${!product.stock ? 'text-gray-400' : 'text-heading group-hover:text-olive'}`}>
            {product.name}
          </h3>
          
          {/* Reviews - Simplified on mobile */}
          <div className="flex items-center gap-1 mb-2 sm:mb-4 opacity-80">
            <Star className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${product.stock ? 'fill-brand text-brand' : 'fill-gray-300 text-gray-300'}`} />
            <span className="text-xs sm:text-sm font-bold text-heading">{product.rating}</span>
            <span className="text-[10px] sm:text-xs text-body">({product.reviews})</span>
          </div>
          
          {/* Price & Action */}
          <div className="mt-auto flex items-end justify-between">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                <span className={`text-base sm:text-h4 font-bold ${!product.stock ? 'text-gray-400' : 'text-navy'}`}>${product.price}</span>
                {/* Optional Sales Count for "Pinduoduo" feel */}
                <span className="text-[10px] text-gray-400 sm:hidden">{product.reviews * 3}+ {t('sold')}</span>
            </div>
            
            {product.stock ? (
               <>
                <span className="hidden sm:inline text-xs font-bold text-brand group-hover:underline">{t('viewDetails')}</span>
                {/* Mobile Cart Icon */}
                <div className="sm:hidden bg-brand/10 p-1.5 rounded-full text-brand">
                    <ShoppingCart className="w-3.5 h-3.5" />
                </div>
               </>
            ) : (
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wide border border-gray-200 px-2 py-0.5 rounded">
                  {t('restocking')}
                </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
