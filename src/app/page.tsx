import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/ProductCard';
import { getFeaturedProducts, getNewArrivals } from '../../database/products';
import { 
  HeartIcon,
  SparklesIcon,
  ShoppingBagIcon,
  ArrowRightIcon,
  StarIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  const featuredProducts = getFeaturedProducts().slice(0, 6);
  const newArrivals = getNewArrivals().slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-50 via-blush-50 to-sage-50 px-6 py-24 sm:py-32 lg:px-8">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blush-200/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-sage-200/30 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-accent-200/30 rounded-full blur-3xl animate-pulse delay-500" />
        </div>
        
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-primary-700 ring-1 ring-primary-300 bg-primary-50/80 backdrop-blur-sm">
              ✨ New arrivals every week.{' '}
              <Link href="/products?filter=new" className="font-semibold text-primary-600 hover:text-primary-500">
                <span className="absolute inset-0" aria-hidden="true" />
                Shop now <ArrowRightIcon className="inline w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
          
          <h1 className="font-display text-5xl font-bold tracking-tight text-neutral-900 sm:text-7xl">
            <span className="gradient-text">Curated Finds,</span>
            <br />
            <span className="text-neutral-800">Just for You</span>
          </h1>
          
          <p className="mt-8 text-lg leading-8 text-neutral-600 max-w-2xl mx-auto">
            Discover vintage treasures and unique pieces that speak to your soul. 
            From dreamy dresses to perfect accessories, find your style story with our 
            carefully curated thrift collection.
          </p>
          
          <div className="mt-12 flex items-center justify-center gap-x-6">
            <Button 
              size="xl" 
              variant="default" 
              rounded="full"
              className="shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              Shop Collection
            </Button>
            
            <Button 
              size="xl" 
              variant="outline" 
              rounded="full"
              className="backdrop-blur-sm bg-white/80"
            >
              <HeartIcon className="w-5 h-5" />
              View Wishlist
            </Button>
          </div>
          
          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 sm:gap-16">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600 font-display">500+</div>
              <div className="text-sm text-neutral-600">Unique Pieces</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-600 font-display">50+</div>
              <div className="text-sm text-neutral-600">New Weekly</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary-600 font-display">1K+</div>
              <div className="text-sm text-neutral-600">Happy Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <StarIcon className="w-6 h-6 text-primary-500 mr-2" />
              <span className="text-sm font-medium text-primary-600 uppercase tracking-wider">
                Featured Collection
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold text-neutral-900 mb-4">
              Staff Picks & Favorites
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Hand-selected pieces that caught our eye. These beauties won&apos;t last long!
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                className="animate-fade-in"
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/products">
              <Button 
                variant="outline" 
                size="lg" 
                rounded="full"
                className="group"
              >
                View All Products
                <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Just Dropped Section */}
      <section className="py-20 px-6 lg:px-8 bg-gradient-to-r from-sage-50 to-cream-50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <SparklesIcon className="w-6 h-6 text-accent-500 mr-2" />
              <span className="text-sm font-medium text-accent-600 uppercase tracking-wider">
                Just Dropped
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold text-neutral-900 mb-4">
              Fresh Arrivals
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              The latest additions to our collection. Be the first to snag these gems!
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                className={`animate-fade-in delay-${index * 100}`}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/products?filter=new">
              <Button 
                variant="soft" 
                size="lg" 
                rounded="full"
                className="group bg-accent-100 hover:bg-accent-200 text-accent-800"
              >
                Shop New Arrivals
                <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="bg-gradient-to-r from-blush-100 via-accent-50 to-sage-100 rounded-3xl p-8 sm:p-12">
            <HeartIcon className="w-12 h-12 text-accent-500 mx-auto mb-6" />
            <h2 className="font-display text-3xl font-bold text-neutral-900 mb-4">
              Stay in the Loop
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              Be the first to know about new arrivals, exclusive sales, and styling tips!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full border border-neutral-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200 bg-white/80 backdrop-blur-sm"
              />
              <Button 
                variant="accent" 
                size="default" 
                rounded="full"
                className="px-8"
              >
                Subscribe
              </Button>
            </div>
            
            <p className="text-sm text-neutral-500 mt-4">
              No spam, just style. Unsubscribe anytime. 💕
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
