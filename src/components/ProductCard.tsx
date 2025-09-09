'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '../../database/products';
import { Button } from './ui/Button';
import { useCart } from '@/context/CartContext';
import { HeartIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface ProductCardProps {
  product: Product;
  className?: string;
  style?: React.CSSProperties;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '', style }) => {
  const { addToCart } = useCart();
  const [isLiked, setIsLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  // Handle add to cart with animation
  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking the button inside the Link
    e.stopPropagation();
    
    setIsAdding(true);
    
    // Add a small delay for better UX
    setTimeout(() => {
      addToCart(product);
      setIsAdding(false);
    }, 300);
  };

  // Handle like toggle
  const handleLikeToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <div className={`group relative overflow-hidden ${className}`} style={style}>
      <Link href={`/products/${product.id}`}>
        <div className="relative rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          {/* Product Image Container */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl bg-gradient-to-br from-cream-50 to-blush-50">
            {/* Placeholder for product image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-r from-blush-200 to-accent-200 flex items-center justify-center">
                  <ShoppingBagIcon className="w-8 h-8 text-blush-600" />
                </div>
                <p className="text-xs text-neutral-500 font-medium">
                  {product.name.split(' ').slice(0, 2).join(' ')}
                </p>
              </div>
            </div>
            
            {/* New Badge */}
            {product.isNew && (
              <div className="absolute top-3 left-3 z-10">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent-100 text-accent-800 border border-accent-200">
                  New
                </span>
              </div>
            )}

            {/* Featured Badge */}
            {product.isFeatured && (
              <div className="absolute top-3 right-3 z-10">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 border border-primary-200">
                  ⭐
                </span>
              </div>
            )}

            {/* Like Button */}
            <button
              onClick={handleLikeToggle}
              className="absolute bottom-3 right-3 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-200 hover:scale-110"
            >
              {isLiked ? (
                <HeartSolidIcon className="w-4 h-4 text-accent-500" />
              ) : (
                <HeartIcon className="w-4 h-4 text-neutral-600 hover:text-accent-500" />
              )}
            </button>

            {/* Overlay that appears on hover */}
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Product Information */}
          <div className="p-4 space-y-3">
            {/* Product Name */}
            <h3 className="font-display font-semibold text-neutral-900 text-base leading-tight group-hover:text-primary-700 transition-colors duration-200">
              {product.name}
            </h3>

            {/* Product Description - truncated */}
            <p className="text-neutral-600 text-sm leading-relaxed line-clamp-2">
              {product.description}
            </p>

            {/* Category */}
            <div className="flex items-center">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-sage-100 text-sage-800 capitalize">
                {product.category}
              </span>
            </div>

            {/* Price and Add to Cart */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex flex-col">
                <span className="text-lg font-bold text-neutral-900">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-xs text-neutral-500">
                  {product.sizes.length > 1 ? `${product.sizes.length} sizes` : product.sizes[0]}
                </span>
              </div>

              <Button
                variant="soft"
                size="sm"
                rounded="full"
                loading={isAdding}
                onClick={handleAddToCart}
                className="transform transition-transform hover:scale-105"
              >
                {isAdding ? (
                  'Adding...'
                ) : (
                  <>
                    <ShoppingBagIcon className="w-4 h-4" />
                    Add
                  </>
                )}
              </Button>
            </div>

            {/* Available Colors Preview */}
            {product.colors.length > 0 && (
              <div className="flex items-center space-x-1 pt-1">
                <span className="text-xs text-neutral-500 mr-2">Colors:</span>
                <div className="flex space-x-1">
                  {product.colors.slice(0, 3).map((color, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full border border-neutral-300 ${
                        color === 'blush' ? 'bg-blush-300' :
                        color === 'sage' ? 'bg-sage-300' :
                        color === 'cream' ? 'bg-cream-300' :
                        color === 'white' ? 'bg-white' :
                        color === 'light blue' ? 'bg-blue-200' :
                        'bg-neutral-300'
                      }`}
                      title={color}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <span className="text-xs text-neutral-400">+{product.colors.length - 3}</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};
