'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { 
  ShoppingBagIcon, 
  MagnifyingGlassIcon,
  HeartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

export const Navbar: React.FC = () => {
  const { state, toggleCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Shop All', href: '/products' },
    { name: 'New In', href: '/products?filter=new' },
    { name: 'Dresses', href: '/products?category=dresses' },
    { name: 'Tops', href: '/products?category=tops' },
    { name: 'Bottoms', href: '/products?category=bottoms' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-md text-neutral-600 hover:text-primary-600 hover:bg-neutral-100 transition-colors duration-200"
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="w-6 h-6" />
                ) : (
                  <Bars3Icon className="w-6 h-6" />
                )}
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blush-400 to-accent-400 rounded-full flex items-center justify-center">
                  <HeartIcon className="w-5 h-5 text-white" />
                </div>
                <span className="font-display text-xl font-bold text-neutral-900">
                  ThriftWoo
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-neutral-700 hover:text-primary-600 font-medium transition-colors duration-200 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>

            {/* Search Bar - Hidden on mobile */}
            <div className="hidden md:flex flex-1 max-w-sm mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search for cute finds..."
                  className="block w-full pl-10 pr-4 py-2 text-sm border border-neutral-200 rounded-full bg-neutral-50 focus:bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200 placeholder-neutral-500"
                />
              </div>
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              
              {/* Search icon for mobile */}
              <button className="md:hidden p-2 text-neutral-600 hover:text-primary-600 transition-colors duration-200">
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <button className="p-2 text-neutral-600 hover:text-accent-600 transition-colors duration-200 relative">
                <HeartIcon className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full"></span>
              </button>

              {/* Account */}
              <button className="hidden sm:block p-2 text-neutral-600 hover:text-primary-600 transition-colors duration-200">
                <UserIcon className="w-5 h-5" />
              </button>

              {/* Cart */}
              <button
                onClick={toggleCart}
                className="relative p-2 text-neutral-600 hover:text-primary-600 transition-colors duration-200"
              >
                <ShoppingBagIcon className="w-5 h-5" />
                {state.itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium animate-bounce-soft">
                    {state.itemCount > 9 ? '9+' : state.itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200">
            <div className="px-4 pt-4 pb-6 space-y-4">
              
              {/* Mobile Search */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search for cute finds..."
                  className="block w-full pl-10 pr-4 py-3 text-sm border border-neutral-200 rounded-full bg-neutral-50 focus:bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all duration-200 placeholder-neutral-500"
                />
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 text-neutral-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg font-medium transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Mobile Account */}
              <div className="pt-4 border-t border-neutral-200">
                <Link
                  href="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-3 py-2 text-neutral-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg font-medium transition-colors duration-200"
                >
                  <UserIcon className="w-5 h-5" />
                  <span>My Account</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
