'use client';

import React, { useState, useMemo } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { products } from '../../../database/products';
import { 
  AdjustmentsHorizontalIcon,
  MagnifyingGlassIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const categories = ['all', 'tops', 'bottoms', 'dresses', 'swimwear', 'outerwear'];
const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A-Z' },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
        default:
          return b.isNew ? 1 : -1;
      }
    });

    return filtered;
  }, [selectedCategory, sortBy, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('newest');
  };

  const hasActiveFilters = selectedCategory !== 'all' || searchQuery !== '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-blush-50">
      
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blush-50 to-sage-50 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="font-display text-4xl font-bold text-neutral-900 sm:text-5xl mb-4">
              Our Collection
            </h1>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8">
              Discover your next favorite piece from our carefully curated selection of thrift treasures.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-neutral-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for your perfect find..."
                className="block w-full pl-10 pr-4 py-3 border border-neutral-200 rounded-full bg-white/80 backdrop-blur-sm focus:bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200 text-neutral-900 placeholder-neutral-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        
        {/* Filters and Sort Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          
          {/* Mobile Filter Toggle */}
          <div className="flex items-center justify-between sm:hidden">
            <h2 className="text-lg font-semibold text-neutral-900">
              {filteredAndSortedProducts.length} Products
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden"
            >
              <AdjustmentsHorizontalIcon className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Category Filters - Desktop */}
          <div className={`${showFilters ? 'block' : 'hidden'} sm:block`}>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 capitalize ${
                    selectedCategory === category
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-primary-50 hover:border-primary-200'
                  }`}
                >
                  {category === 'all' ? 'All Items' : category}
                </button>
              ))}
            </div>
          </div>

          {/* Sort and Results Count */}
          <div className={`flex items-center justify-between gap-4 ${showFilters ? 'block' : 'hidden'} sm:flex`}>
            <div className="hidden sm:block text-sm text-neutral-600">
              {filteredAndSortedProducts.length} products
            </div>
            
            <div className="flex items-center gap-4">
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-neutral-600 hover:text-neutral-800"
                >
                  <XMarkIcon className="w-4 h-4 mr-1" />
                  Clear filters
                </Button>
              )}
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 text-sm border border-neutral-200 rounded-lg bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAndSortedProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product}
                className={`animate-fade-in`}
                style={{ animationDelay: `${index * 50}ms` }}
              />
            ))}
          </div>
        ) : (
          /* No Results State */
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blush-100 to-sage-100 rounded-full flex items-center justify-center">
              <MagnifyingGlassIcon className="w-8 h-8 text-blush-400" />
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">
              No products found
            </h3>
            <p className="text-neutral-600 mb-6">
              Try adjusting your search or filters to find what you&apos;re looking for.
            </p>
            <Button variant="soft" onClick={clearFilters}>
              Clear all filters
            </Button>
          </div>
        )}

        {/* Load More Button (for future pagination) */}
        {filteredAndSortedProducts.length > 12 && (
          <div className="text-center mt-16">
            <Button 
              variant="outline" 
              size="lg"
              className="group"
            >
              Load More Products
              <span className="ml-2 group-hover:translate-y-0.5 transition-transform duration-200">
                ↓
              </span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
