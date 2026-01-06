"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Clock, Check, MapPin } from 'lucide-react';
import { ShippingMethod, ShippingMethodType } from '@/lib/types/checkout';
import { getShippingMethods, formatShippingPrice } from '@/lib/utils/shipping';

interface ShippingMethodSelectorProps {
    onSubmit: (method: ShippingMethod) => void;
    onBack: () => void;
    initialMethod?: ShippingMethod;
}

// Extend window type for InPost Geowidget
declare global {
    interface Window {
        easyPackAsyncInit?: () => void;
        easyPack?: any;
    }
}

export default function ShippingMethodSelector({
    onSubmit,
    onBack,
    initialMethod,
}: ShippingMethodSelectorProps) {
    const shippingMethods = getShippingMethods();
    const [selectedMethod, setSelectedMethod] = useState<ShippingMethod>(
        initialMethod || shippingMethods[0]
    );
    const [selectedPaczkomat, setSelectedPaczkomat] = useState<{
        name: string;
        address: {
            line1: string;
            line2: string;
        };
    } | null>(initialMethod?.paczkomatId ? {
        name: initialMethod.paczkomatName || '',
        address: {
            line1: initialMethod.paczkomatAddress || '',
            line2: '',
        }
    } : null);
    const [isGeowidgetLoaded, setIsGeowidgetLoaded] = useState(false);

    // Load InPost Geowidget script
    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Function called by the widget when ready
        window.easyPackAsyncInit = () => {
            try {
                if (window.easyPack) {
                    window.easyPack.init({
                        defaultLocale: 'pl',
                        mapType: 'osm',
                        searchType: 'osm',
                        points: {
                            types: ['pop', 'pok'], // Paczkomaty i Punkty Obsługi Paczki
                        },
                        map: {
                            initialTypes: ['pop', 'pok'],
                        }
                    });
                }
            } catch (e) {
                console.error('InPost Geowidget Init Error:', e);
            }
            setIsGeowidgetLoaded(true);
        };

        // If already loaded and initialized
        if (window.easyPack && window.easyPack.init) {
            // Re-run init just in case it wasn't configured
            try {
                window.easyPack.init({
                    defaultLocale: 'pl',
                    mapType: 'osm',
                    searchType: 'osm',
                    points: {
                        types: ['pop', 'pok'],
                    },
                    map: {
                        initialTypes: ['pop', 'pok'],
                    }
                });
            } catch (e) {
                // It might be already initialized
            }
            setIsGeowidgetLoaded(true);
        }

        // Check if script is already present
        if (document.querySelector('script[src*="geowidget.easypack24.net"]')) {
            return;
        }

        // Fix for modal z-index to ensure it appears above other elements
        const style = document.createElement('style');
        style.innerHTML = `
            #easypack-map-modal-container {
                z-index: 99999 !important;
            }
            .easypack-modal-map {
                z-index: 99999 !important;
            }
        `;
        document.head.appendChild(style);

        // Load InPost CSS
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://geowidget.easypack24.net/css/easypack.css';
        document.head.appendChild(link);

        // Load the script
        const script = document.createElement('script');
        script.src = 'https://geowidget.easypack24.net/js/sdk-for-javascript.js';
        script.async = true;
        document.body.appendChild(script);

        return () => {
            // Cleanup
        };
    }, []);

    const handleOpenGeowidget = () => {
        if (!isGeowidgetLoaded || !window.easyPack) {
            console.error('InPost Geowidget not loaded yet');
            return;
        }

        window.easyPack.modalMap((point: any, modal: any) => {
            setSelectedPaczkomat(point);
            modal.closeModal();
        }, {
            width: 500,
            height: 600,
            locale: 'pl',
        });
    };

    const handleContinue = () => {
        if (selectedMethod.type === 'paczkomat' && selectedPaczkomat) {
            // Include paczkomat details in the shipping method
            onSubmit({
                ...selectedMethod,
                paczkomatId: selectedPaczkomat.name,
                paczkomatName: selectedPaczkomat.name,
                paczkomatAddress: `${selectedPaczkomat.address.line1}, ${selectedPaczkomat.address.line2}`,
            });
        } else if (selectedMethod.type === 'paczkomat' && !selectedPaczkomat) {
            // Don't allow to continue without selecting paczkomat
            return;
        } else {
            onSubmit(selectedMethod);
        }
    };

    const getIcon = (type: ShippingMethodType) => {
        switch (type) {
            case 'paczkomat':
                return <Package className="w-6 h-6" />;
        }
    };

    const canContinue = selectedMethod.type !== 'paczkomat' || selectedPaczkomat !== null;

    return (
        <div className="space-y-6">
            <div className="space-y-3">
                {shippingMethods.map((method) => {
                    const isSelected = selectedMethod.type === method.type;

                    return (
                        <motion.div
                            key={method.type}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full p-4 rounded-xl border-2 transition-all ${isSelected
                                ? 'border-neon-blue bg-neon-blue/10'
                                : 'border-white/10 bg-white/5 hover:border-white/20'
                                }`}
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedMethod(method)}
                                className="w-full text-left"
                            >
                                <div className="flex items-start gap-4">
                                    {/* Icon */}
                                    <div
                                        className={`p-3 rounded-lg ${isSelected ? 'bg-neon-blue/20 text-neon-blue' : 'bg-white/5 text-white/60'
                                            }`}
                                    >
                                        {getIcon(method.type)}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 text-left">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="font-bold text-white">{method.name}</h3>
                                            {isSelected && (
                                                <div className="w-6 h-6 rounded-full bg-neon-blue flex items-center justify-center">
                                                    <Check className="w-4 h-4 text-white" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-white/60 mb-2">
                                            <Clock className="w-4 h-4" />
                                            <span>{method.estimatedDays}</span>
                                        </div>

                                        <div className="text-lg font-bold text-green-400">
                                            {formatShippingPrice(method.price)}
                                        </div>
                                    </div>
                                </div>
                            </button>

                            {/* Paczkomat Selection */}
                            {method.type === 'paczkomat' && isSelected && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-4 pt-4 border-t border-white/10"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {!selectedPaczkomat ? (
                                        <>
                                            <p className="text-sm text-white/60 mb-3">
                                                📍 Wybierz Paczkomat InPost
                                            </p>
                                            <button
                                                type="button"
                                                onClick={handleOpenGeowidget}
                                                disabled={!isGeowidgetLoaded}
                                                className="w-full px-4 py-2 rounded-lg bg-neon-blue text-white font-semibold hover:bg-neon-blue/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                            >
                                                <MapPin className="w-4 h-4" />
                                                {isGeowidgetLoaded ? 'Wybierz Paczkomat' : 'Ładowanie...'}
                                            </button>
                                        </>
                                    ) : (
                                        <div className="space-y-2">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <p className="text-sm font-semibold text-white flex items-center gap-2">
                                                        <MapPin className="w-4 h-4 text-neon-blue" />
                                                        {selectedPaczkomat.name}
                                                    </p>
                                                    <p className="text-xs text-white/60 mt-1">
                                                        {selectedPaczkomat.address.line1}
                                                    </p>
                                                    {selectedPaczkomat.address.line2 && (
                                                        <p className="text-xs text-white/60">
                                                            {selectedPaczkomat.address.line2}
                                                        </p>
                                                    )}
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={handleOpenGeowidget}
                                                    className="text-xs text-neon-blue hover:underline ml-2"
                                                >
                                                    Zmień
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Info banner */}
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                <p className="text-sm text-green-400 text-center">
                    🎉 Darmowa dostawa na wszystkie zamówienia!
                </p>
            </div>

            {/* Warning if paczkomat not selected */}
            {selectedMethod.type === 'paczkomat' && !selectedPaczkomat && (
                <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                    <p className="text-sm text-yellow-400 text-center">
                        ⚠️ Wybierz Paczkomat InPost, aby kontynuować
                    </p>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
                <button
                    type="button"
                    onClick={onBack}
                    className="flex-1 px-6 py-3 rounded-xl border border-white/10 text-white/80 hover:bg-white/5 transition-colors"
                >
                    Wstecz
                </button>
                <motion.button
                    type="button"
                    onClick={handleContinue}
                    disabled={!canContinue}
                    whileHover={{ scale: canContinue ? 1.02 : 1 }}
                    whileTap={{ scale: canContinue ? 0.98 : 1 }}
                    className={`flex-1 px-6 py-3 rounded-xl font-bold transition-all ${canContinue
                        ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white'
                        : 'bg-white/5 text-white/30 cursor-not-allowed'
                        }`}
                >
                    Przejdź do płatności
                </motion.button>
            </div>
        </div>
    );
}
