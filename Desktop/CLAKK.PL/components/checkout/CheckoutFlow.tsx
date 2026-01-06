"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, MapPin, Truck, CreditCard, Check } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';
import { DeliveryAddress, ShippingMethod, CheckoutStep } from '@/lib/types/checkout';
import { DeliveryAddressSchema } from '@/lib/utils/validation';
import { calculateShipping } from '@/lib/utils/shipping';
import AddressForm from './AddressForm';
import ShippingMethodSelector from './ShippingMethodSelector';
import Image from 'next/image';
import { event } from '@/lib/analytics';
import { trackServerEvent } from '@/app/actions/tracking';
import { useEffect, useRef } from 'react';

const CHECKOUT_STEPS: CheckoutStep[] = [
    { id: 1, name: 'Koszyk', title: 'Przegląd koszyka' },
    { id: 2, name: 'Adres', title: 'Adres dostawy' },
    { id: 3, name: 'Dostawa', title: 'Metoda dostawy' },
    { id: 4, name: 'Płatność', title: 'Podsumowanie' },
];

interface CheckoutFlowProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CheckoutFlow({ isOpen, onClose }: CheckoutFlowProps) {
    const { items, cartTotal, cartSubtotal, cartDiscount, freeItemsCount, clearCart } = useCart();
    const [currentStep, setCurrentStep] = useState(1);
    const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress | null>(null);
    const [shippingMethod, setShippingMethod] = useState<ShippingMethod | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const hasInitiatedCheckout = useRef(false);

    useEffect(() => {
        if (isOpen && !hasInitiatedCheckout.current && items.length > 0) {
            hasInitiatedCheckout.current = true;

            const eventId = crypto.randomUUID();
            const contentIds = items.map(item => item.id);
            const contents = items.map(item => ({
                id: item.id,
                quantity: item.quantity,
                item_price: item.price
            }));

            // 1. Client-side
            event('InitiateCheckout', {
                content_ids: contentIds,
                contents: contents,
                currency: 'PLN',
                value: cartTotal,
                num_items: items.length,
                event_id: eventId
            });

            // 2. Server-side
            trackServerEvent({
                eventName: 'InitiateCheckout',
                eventId: eventId,
                eventUrl: window.location.href,
                customData: {
                    content_ids: contentIds,
                    contents: contents,
                    currency: 'PLN',
                    value: cartTotal,
                    num_items: items.length,
                }
            });
        }

        // Reset ref when closed so it fires again if opened later
        if (!isOpen) {
            hasInitiatedCheckout.current = false;
        }
    }, [isOpen, items, cartTotal]);

    const handleAddressSubmit = (data: DeliveryAddressSchema) => {
        setDeliveryAddress(data as DeliveryAddress);
        setCurrentStep(3);
    };

    const handleShippingSubmit = (method: ShippingMethod) => {
        setShippingMethod(method);
        setCurrentStep(4);
    };

    const handlePayment = async () => {
        if (!deliveryAddress || !shippingMethod) {
            setError('Brak wymaganych danych');
            return;
        }

        setIsProcessing(true);
        setError(null);

        try {
            // Call API to create Stripe Checkout Session
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    items: items.map(item => ({
                        id: item.id,
                        modelName: item.modelName,
                        colorName: item.colorName,
                        hasLED: item.hasLED,
                        price: item.price,
                        quantity: item.quantity,
                        image: item.image,
                    })),
                    deliveryAddress,
                    shippingMethod,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Wystąpił błąd podczas przetwarzania płatności');
            }

            const { sessionUrl } = await response.json();

            // Redirect to Stripe Checkout
            window.location.href = sessionUrl;
        } catch (err) {
            console.error('Checkout error:', err);
            setError(err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd');
            setIsProcessing(false);
        }
    };

    const shippingCost = shippingMethod ? calculateShipping(shippingMethod.type, cartTotal) : 0;
    const totalAmount = cartTotal + shippingCost;

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="space-y-4">
                        {/* Cart Items */}
                        <div className="space-y-3 max-h-[180px] sm:max-h-[250px] overflow-y-auto">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-3 p-3 rounded-xl bg-white/5 border border-white/5"
                                >
                                    <div className="relative w-16 h-16 flex-shrink-0 bg-white/5 rounded-lg overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.modelName}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-white text-sm">{item.modelName}</h4>
                                        <p className="text-xs text-white/50">{item.colorName}</p>
                                        <div className="flex items-center justify-between mt-1">
                                            <span className="text-xs text-white/60">Ilość: {item.quantity}</span>
                                            <span className="font-bold text-neon-blue text-sm">
                                                {(item.price * item.quantity).toFixed(2)} zł
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                            <div className="flex justify-between text-white/60 text-sm">
                                <span>Suma częściowa</span>
                                <span>{cartSubtotal.toFixed(2)} zł</span>
                            </div>

                            {/* Show promotion discount if applicable */}
                            {cartDiscount > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 font-medium">
                                        Promocja 2+1
                                        {freeItemsCount > 0 && (
                                            <span className="text-xs ml-1">
                                                ({freeItemsCount} {freeItemsCount === 1 ? 'gratis' : 'gratis'})
                                            </span>
                                        )}
                                    </span>
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 font-bold">
                                        -{cartDiscount.toFixed(2)} zł
                                    </span>
                                </div>
                            )}

                            <div className="flex justify-between text-xl font-bold text-white pt-2 border-t border-white/10">
                                <span>Razem</span>
                                <span>{cartTotal.toFixed(2)} zł</span>
                            </div>
                        </div>

                        {/* Continue Button */}
                        <motion.button
                            onClick={() => setCurrentStep(2)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold"
                        >
                            Dalej
                        </motion.button>
                    </div>
                );

            case 2:
                return (
                    <AddressForm
                        onSubmit={handleAddressSubmit}
                        onBack={() => setCurrentStep(1)}
                        initialData={deliveryAddress || undefined}
                    />
                );

            case 3:
                return (
                    <ShippingMethodSelector
                        onSubmit={handleShippingSubmit}
                        onBack={() => setCurrentStep(2)}
                        initialMethod={shippingMethod || undefined}
                    />
                );

            case 4:
                return (
                    <div className="space-y-6">
                        {/* Delivery Address Summary */}
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                Adres dostawy
                            </h3>
                            <div className="text-sm text-white/60 space-y-1">
                                <p>{deliveryAddress?.fullName}</p>
                                <p>{deliveryAddress?.street}</p>
                                <p>{deliveryAddress?.postalCode} {deliveryAddress?.city}</p>
                                <p>{deliveryAddress?.province}</p>
                                <p>{deliveryAddress?.email}</p>
                                <p>{deliveryAddress?.phone}</p>
                            </div>
                            <button
                                onClick={() => setCurrentStep(2)}
                                className="mt-2 text-xs text-neon-blue hover:underline"
                            >
                                Edytuj adres
                            </button>
                        </div>

                        {/* Shipping Method Summary */}
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                                <Truck className="w-4 h-4" />
                                Metoda dostawy
                            </h3>
                            <div className="text-sm text-white/60">
                                <p>{shippingMethod?.name}</p>
                                {shippingMethod?.paczkomatName && (
                                    <div className="mt-2 p-2 rounded-lg bg-white/5">
                                        <p className="text-neon-blue font-semibold">📍 {shippingMethod.paczkomatName}</p>
                                        {shippingMethod.paczkomatAddress && (
                                            <p className="text-xs mt-1">{shippingMethod.paczkomatAddress}</p>
                                        )}
                                    </div>
                                )}
                                <p className="text-green-400 font-medium mt-1">Darmowa dostawa</p>
                                <p className="text-xs mt-1">Dostawa: {shippingMethod?.estimatedDays}</p>
                            </div>
                            <button
                                onClick={() => setCurrentStep(3)}
                                className="mt-2 text-xs text-neon-blue hover:underline"
                            >
                                Zmień metodę dostawy
                            </button>
                        </div>

                        {/* Order Summary */}
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                            <div className="flex justify-between text-white/60 text-sm">
                                <span>Produkty ({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
                                <span>{cartSubtotal.toFixed(2)} zł</span>
                            </div>

                            {/* Show promotion discount if applicable */}
                            {cartDiscount > 0 && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 font-medium">
                                        Promocja 2+1
                                        {freeItemsCount > 0 && (
                                            <span className="text-xs ml-1">
                                                ({freeItemsCount} {freeItemsCount === 1 ? 'gratis' : 'gratis'})
                                            </span>
                                        )}
                                    </span>
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 font-bold">
                                        -{cartDiscount.toFixed(2)} zł
                                    </span>
                                </div>
                            )}

                            <div className="flex justify-between text-green-400 text-sm">
                                <span>Dostawa</span>
                                <span>Gratis</span>
                            </div>
                            <div className="flex justify-between text-2xl font-bold text-white pt-3 border-t border-white/10">
                                <span>Do zapłaty</span>
                                <span>{totalAmount.toFixed(2)} zł</span>
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                                <p className="text-sm text-red-400">{error}</p>
                            </div>
                        )}

                        {/* Payment Button */}
                        <div className="space-y-3">
                            <motion.button
                                onClick={handlePayment}
                                disabled={isProcessing}
                                whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                                whileTap={{ scale: isProcessing ? 1 : 0.98 }}
                                className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isProcessing ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Przekierowanie...
                                    </>
                                ) : (
                                    <>
                                        <CreditCard className="w-5 h-5" />
                                        Zapłać bezpiecznie
                                    </>
                                )}
                            </motion.button>
                            <p className="text-center text-white/30 text-xs">
                                🔒 Płatność zabezpieczona przez Stripe
                            </p>
                        </div>

                        {/* Back Button */}
                        <button
                            onClick={() => setCurrentStep(3)}
                            disabled={isProcessing}
                            className="w-full px-6 py-3 rounded-xl border border-white/10 text-white/80 hover:bg-white/5 transition-colors disabled:opacity-50"
                        >
                            Wstecz
                        </button>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay Container - Centers modal properly */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6"
                    >
                        {/* Backdrop - Click to close */}
                        <div
                            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                            onClick={onClose}
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-2xl max-h-[90vh] bg-[#050816] rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 flex-shrink-0">
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">Finalizacja zamówienia</h2>
                                    <p className="text-sm text-white/50 mt-1">
                                        Krok {currentStep} z {CHECKOUT_STEPS.length}
                                    </p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/5 rounded-full text-white/60 hover:text-white transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Progress Indicator */}
                            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 flex-shrink-0">
                                <div className="flex items-center justify-between">
                                    {CHECKOUT_STEPS.map((step, index) => (
                                        <div key={step.id} className="flex items-center flex-1">
                                            <div className="flex flex-col items-center">
                                                <div
                                                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all ${currentStep >= step.id
                                                        ? 'bg-neon-blue text-white'
                                                        : 'bg-white/5 text-white/30'
                                                        }`}
                                                >
                                                    {currentStep > step.id ? (
                                                        <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                                                    ) : (
                                                        step.id
                                                    )}
                                                </div>
                                                <span
                                                    className={`text-[10px] sm:text-xs mt-1 sm:mt-2 ${currentStep >= step.id ? 'text-white' : 'text-white/30'
                                                        }`}
                                                >
                                                    {step.name}
                                                </span>
                                            </div>
                                            {index < CHECKOUT_STEPS.length - 1 && (
                                                <div
                                                    className={`flex-1 h-0.5 mx-1 sm:mx-2 transition-all ${currentStep > step.id ? 'bg-neon-blue' : 'bg-white/10'
                                                        }`}
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto p-4 sm:p-6 min-h-0">
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">
                                    {CHECKOUT_STEPS[currentStep - 1].title}
                                </h3>
                                {renderStepContent()}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
