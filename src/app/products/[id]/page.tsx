'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getProductById, getFeaturedProducts } from '../../../../database/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/ProductCard';
import { 
  HeartIcon,
  ShoppingBagIcon,
  ArrowLeftIcon,
  CheckIcon,
  TruckIcon,
  ShieldCheckIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  
  const productId = params.id as string;
  const product = getProductById(productId);
  const relatedProducts = getFeaturedProducts().filter(p => p.id !== productId).slice(0, 4);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-blush-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blush-100 to-sage-100 rounded-full flex items-center justify-center">
            <ShoppingBagIcon className="w-8 h-8 text-blush-400" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Product not found</h2>
          <p className="text-neutral-600 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/products">
            <Button variant="soft">
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    // Add a small delay for better UX
    setTimeout(() => {
      addToCart(product, selectedSize, selectedColor);
      setIsAdding(false);
      setShowSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
    }, 500);
  };

  const canAddToCart = product.sizes.length === 0 || selectedSize !== '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-blush-50">
      
      {/* Breadcrumb */}
      <div className="bg-white/50 backdrop-blur-sm border-b border-neutral-200/50">
        <div className="max-w-7xl mx-auto px-6 py-4 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-neutral-600 hover:text-primary-600 transition-colors duration-200">
              Home
            </Link>
            <span className="text-neutral-400">/</span>
            <Link href="/products" className="text-neutral-600 hover:text-primary-600 transition-colors duration-200">
              Products
            </Link>
            <span className="text-neutral-400">/</span>
            <span className="text-neutral-900 font-medium line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:px-8">
        
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-8"
          onClick={() => router.back()}
        >
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-3xl bg-gradient-to-br from-cream-50 to-blush-50 overflow-hidden shadow-soft">
              {/* Placeholder for main product image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blush-200 to-accent-200 flex items-center justify-center">
                    <ShoppingBagIcon className="w-16 h-16 text-blush-600" />
                  </div>
                  <p className="text-lg text-neutral-600 font-medium">
                    {product.name}
                  </p>
                </div>
              </div>

              {/* Badges */}
              <div className="absolute top-6 left-6 space-y-2">
                {product.isNew && (
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-accent-100 text-accent-800 border border-accent-200">
                    New Arrival
                  </span>
                )}
                {product.isFeatured && (
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-primary-100 text-primary-800 border border-primary-200">
                    ⭐ Featured
                  </span>
                )}
              </div>

              {/* Like Button */}
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
              >
                {isLiked ? (
                  <HeartSolidIcon className="w-6 h-6 text-accent-500" />
                ) : (
                  <HeartIcon className="w-6 h-6 text-neutral-600 hover:text-accent-500" />
                )}
              </button>
            </div>

            {/* Thumbnail Images (placeholder) */}
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl bg-gradient-to-br from-sage-100 to-cream-100 border-2 border-transparent hover:border-primary-300 cursor-pointer transition-all duration-200">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-neutral-300 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-sage-100 text-sage-800 capitalize">
                  {product.category}
                </span>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className={`w-4 h-4 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-neutral-300'}`} />
                  ))}
                  <span className="ml-2 text-sm text-neutral-600">(24 reviews)</span>
                </div>
              </div>
              
              <h1 className="font-display text-3xl font-bold text-neutral-900 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-neutral-900">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-lg text-neutral-500 line-through">
                  ${(product.price * 1.4).toFixed(2)}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium bg-secondary-100 text-secondary-800">
                  Save {Math.round((1 - product.price / (product.price * 1.4)) * 100)}%
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-3">Description</h3>
              <p className="text-neutral-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            {product.sizes.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                  Size {selectedSize && <span className="font-normal text-neutral-600">- {selectedSize}</span>}
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all duration-200 ${
                        selectedSize === size
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-primary-300 hover:bg-primary-50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                  Color {selectedColor && <span className="font-normal text-neutral-600 capitalize">- {selectedColor}</span>}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-12 h-12 rounded-full border-4 transition-all duration-200 ${
                        selectedColor === color
                          ? 'border-primary-500 scale-110'
                          : 'border-neutral-200 hover:border-primary-300 hover:scale-105'
                      } ${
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
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <div className="space-y-4">
              <Button
                size="xl"
                variant="default"
                className="w-full shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                onClick={handleAddToCart}
                disabled={!canAddToCart}
                loading={isAdding}
              >
                {isAdding ? (
                  'Adding to Cart...'
                ) : (
                  <>
                    <ShoppingBagIcon className="w-5 h-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>

              {!canAddToCart && (
                <p className="text-sm text-amber-600 text-center">
                  Please select a size to continue
                </p>
              )}

              {showSuccess && (
                <div className="flex items-center justify-center text-secondary-600 text-sm font-medium animate-fade-in">
                  <CheckIcon className="w-4 h-4 mr-1" />
                  Added to cart successfully!
                </div>
              )}

              <Button
                size="lg"
                variant="outline"
                className="w-full"
              >
                <HeartIcon className="w-5 h-5 mr-2" />
                Add to Wishlist
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-neutral-200">
              <div className="flex items-center space-x-3 text-sm text-neutral-600">
                <div className="w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center">
                  <TruckIcon className="w-4 h-4 text-secondary-600" />
                </div>
                <span>Free shipping over $50</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-neutral-600">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <ShieldCheckIcon className="w-4 h-4 text-primary-600" />
                </div>
                <span>Quality guaranteed</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-neutral-600">
                <div className="w-8 h-8 bg-accent-100 rounded-full flex items-center justify-center">
                  <CheckIcon className="w-4 h-4 text-accent-600" />
                </div>
                <span>Easy returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl font-bold text-neutral-900 mb-4">
                You Might Also Like
              </h2>
              <p className="text-lg text-neutral-600">
                More beautiful pieces from our collection
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard 
                  key={relatedProduct.id} 
                  product={relatedProduct} 
                  className="animate-fade-in"
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
