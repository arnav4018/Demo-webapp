'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from './ui/Button';
import { 
  XMarkIcon, 
  ShoppingBagIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { Dialog, Transition } from '@headlessui/react';

export const CartDrawer: React.FC = () => {
  const { state, closeCart, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    // For demo purposes, just show an alert
    alert('Checkout functionality would be implemented here!');
  };

  return (
    <Transition show={state.isOpen} as={React.Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeCart}>
        {/* Backdrop */}
        <Transition.Child
          as={React.Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={React.Fragment}
                enter="transform transition ease-in-out duration-500"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto relative w-screen max-w-md">
                  <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    
                    {/* Header */}
                    <div className="flex-1 overflow-y-auto">
                      <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-4 py-6 sm:px-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="flex-shrink-0">
                              <div className="w-8 h-8 bg-gradient-to-r from-blush-400 to-accent-400 rounded-full flex items-center justify-center">
                                <ShoppingBagIcon className="w-5 h-5 text-white" />
                              </div>
                            </div>
                            <div>
                              <Dialog.Title className="text-lg font-semibold text-neutral-900">
                                Shopping Cart
                              </Dialog.Title>
                              <p className="text-sm text-neutral-500">
                                {state.itemCount} {state.itemCount === 1 ? 'item' : 'items'}
                              </p>
                            </div>
                          </div>
                          <div className="ml-3 flex h-7 items-center">
                            <button
                              type="button"
                              className="relative rounded-md bg-white text-neutral-400 hover:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors duration-200"
                              onClick={closeCart}
                            >
                              <span className="absolute -inset-2.5" />
                              <span className="sr-only">Close panel</span>
                              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Cart Items */}
                      <div className="px-4 sm:px-6">
                        {state.items.length === 0 ? (
                          /* Empty Cart State */
                          <div className="py-16 text-center">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blush-100 to-accent-100 rounded-full flex items-center justify-center">
                              <ShoppingBagIcon className="w-8 h-8 text-blush-400" />
                            </div>
                            <h3 className="text-lg font-medium text-neutral-900 mb-2">
                              Your cart is empty
                            </h3>
                            <p className="text-neutral-500 text-sm mb-6">
                              Discover amazing thrift finds and add them to your cart!
                            </p>
                            <Button 
                              variant="soft" 
                              onClick={closeCart}
                              className="mx-auto"
                            >
                              Continue Shopping
                            </Button>
                          </div>
                        ) : (
                          /* Cart Items List */
                          <div className="py-6 space-y-6">
                            {state.items.map((item) => (
                              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="group relative">
                                <div className="flex items-start space-x-4">
                                  
                                  {/* Product Image Placeholder */}
                                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-cream-50 to-blush-50 rounded-lg flex items-center justify-center overflow-hidden">
                                    <div className="w-8 h-8 bg-gradient-to-r from-blush-200 to-accent-200 rounded-full flex items-center justify-center">
                                      <ShoppingBagIcon className="w-4 h-4 text-blush-600" />
                                    </div>
                                  </div>

                                  {/* Product Details */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between">
                                      <div>
                                        <h4 className="text-sm font-medium text-neutral-900 line-clamp-2">
                                          {item.name}
                                        </h4>
                                        <div className="mt-1 flex items-center space-x-2 text-xs text-neutral-500">
                                          {item.selectedSize && (
                                            <span className="bg-neutral-100 px-2 py-0.5 rounded-full">
                                              Size: {item.selectedSize}
                                            </span>
                                          )}
                                          {item.selectedColor && (
                                            <span className="bg-neutral-100 px-2 py-0.5 rounded-full capitalize">
                                              {item.selectedColor}
                                            </span>
                                          )}
                                        </div>
                                        <p className="mt-2 text-sm font-semibold text-neutral-900">
                                          ${item.price.toFixed(2)}
                                        </p>
                                      </div>

                                      {/* Remove Button */}
                                      <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="ml-4 flex-shrink-0 p-1 text-neutral-400 hover:text-red-500 transition-colors duration-200"
                                        title="Remove from cart"
                                      >
                                        <TrashIcon className="w-4 h-4" />
                                      </button>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="mt-4 flex items-center space-x-3">
                                      <div className="flex items-center border border-neutral-200 rounded-lg">
                                        <button
                                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                          className="p-1.5 text-neutral-600 hover:text-neutral-800 hover:bg-neutral-50 rounded-l-lg transition-colors duration-200"
                                          disabled={item.quantity <= 1}
                                        >
                                          <MinusIcon className="w-3 h-3" />
                                        </button>
                                        <span className="px-3 py-1.5 text-sm font-medium text-neutral-900 min-w-[2rem] text-center">
                                          {item.quantity}
                                        </span>
                                        <button
                                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                          className="p-1.5 text-neutral-600 hover:text-neutral-800 hover:bg-neutral-50 rounded-r-lg transition-colors duration-200"
                                        >
                                          <PlusIcon className="w-3 h-3" />
                                        </button>
                                      </div>
                                      
                                      {/* Wishlist Button */}
                                      <button className="p-2 text-neutral-400 hover:text-accent-500 transition-colors duration-200">
                                        <HeartIcon className="w-4 h-4" />
                                      </button>
                                      
                                      {/* Item Total */}
                                      <div className="ml-auto text-right">
                                        <p className="text-sm font-semibold text-neutral-900">
                                          ${(item.price * item.quantity).toFixed(2)}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}

                            {/* Clear Cart Button */}
                            {state.items.length > 0 && (
                              <div className="pt-6 border-t border-neutral-200">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={clearCart}
                                  className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  Clear Cart
                                </Button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer - Checkout Section */}
                    {state.items.length > 0 && (
                      <div className="border-t border-neutral-200 bg-neutral-50 px-4 py-6 sm:px-6">
                        <div className="space-y-4">
                          
                          {/* Order Summary */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm text-neutral-600">
                              <span>Subtotal ({state.itemCount} items)</span>
                              <span>${state.total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-neutral-600">
                              <span>Shipping</span>
                              <span className="text-secondary-600 font-medium">Free</span>
                            </div>
                            <div className="border-t border-neutral-200 pt-2">
                              <div className="flex justify-between text-base font-semibold text-neutral-900">
                                <span>Total</span>
                                <span>${state.total.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>

                          {/* Checkout Button */}
                          <Button
                            variant="default"
                            size="lg"
                            onClick={handleCheckout}
                            className="w-full"
                          >
                            Checkout
                          </Button>

                          <Button
                            variant="outline"
                            size="default"
                            onClick={closeCart}
                            className="w-full"
                          >
                            Continue Shopping
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
