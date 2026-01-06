"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, User } from 'lucide-react';
import { deliveryAddressSchema, DeliveryAddressSchema } from '@/lib/utils/validation';
import { POLISH_PROVINCES } from '@/lib/types/checkout';

interface AddressFormProps {
    onSubmit: (data: DeliveryAddressSchema) => void;
    onBack: () => void;
    initialData?: Partial<DeliveryAddressSchema>;
}

export default function AddressForm({ onSubmit, onBack, initialData }: AddressFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<DeliveryAddressSchema>({
        resolver: zodResolver(deliveryAddressSchema),
        defaultValues: initialData || {},
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
                {/* Full Name */}
                <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-white/80 mb-2">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            Imię i Nazwisko *
                        </div>
                    </label>
                    <input
                        {...register('fullName')}
                        type="text"
                        id="fullName"
                        placeholder="Jan Kowalski"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.fullName ? 'border-red-500' : 'border-white/10'
                            } text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue transition-colors`}
                    />
                    {errors.fullName && (
                        <p className="mt-1 text-sm text-red-400">{errors.fullName.message}</p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Email *
                        </div>
                    </label>
                    <input
                        {...register('email')}
                        type="email"
                        id="email"
                        placeholder="jan.kowalski@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'
                            } text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue transition-colors`}
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white/80 mb-2">
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            Telefon *
                        </div>
                    </label>
                    <input
                        {...register('phone')}
                        type="tel"
                        id="phone"
                        placeholder="+48 123 456 789"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.phone ? 'border-red-500' : 'border-white/10'
                            } text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue transition-colors`}
                    />
                    {errors.phone && (
                        <p className="mt-1 text-sm text-red-400">{errors.phone.message}</p>
                    )}
                </div>

                {/* Street */}
                <div>
                    <label htmlFor="street" className="block text-sm font-medium text-white/80 mb-2">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Ulica i numer *
                        </div>
                    </label>
                    <input
                        {...register('street')}
                        type="text"
                        id="street"
                        placeholder="ul. Testowa 123"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.street ? 'border-red-500' : 'border-white/10'
                            } text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue transition-colors`}
                    />
                    {errors.street && (
                        <p className="mt-1 text-sm text-red-400">{errors.street.message}</p>
                    )}
                </div>

                {/* Postal Code and City */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="postalCode" className="block text-sm font-medium text-white/80 mb-2">
                            Kod pocztowy *
                        </label>
                        <input
                            {...register('postalCode')}
                            type="text"
                            id="postalCode"
                            placeholder="00-001"
                            maxLength={6}
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.postalCode ? 'border-red-500' : 'border-white/10'
                                } text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue transition-colors`}
                        />
                        {errors.postalCode && (
                            <p className="mt-1 text-sm text-red-400">{errors.postalCode.message}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="city" className="block text-sm font-medium text-white/80 mb-2">
                            Miasto *
                        </label>
                        <input
                            {...register('city')}
                            type="text"
                            id="city"
                            placeholder="Warszawa"
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.city ? 'border-red-500' : 'border-white/10'
                                } text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue transition-colors`}
                        />
                        {errors.city && (
                            <p className="mt-1 text-sm text-red-400">{errors.city.message}</p>
                        )}
                    </div>
                </div>

                {/* Province */}
                <div>
                    <label htmlFor="province" className="block text-sm font-medium text-white/80 mb-2">
                        Województwo *
                    </label>
                    <select
                        {...register('province')}
                        id="province"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.province ? 'border-red-500' : 'border-white/10'
                            } text-white focus:outline-none focus:border-neon-blue transition-colors`}
                    >
                        <option value="" className="bg-[#050816]">Wybierz województwo</option>
                        {POLISH_PROVINCES.map((province) => (
                            <option key={province} value={province} className="bg-[#050816]">
                                {province}
                            </option>
                        ))}
                    </select>
                    {errors.province && (
                        <p className="mt-1 text-sm text-red-400">{errors.province.message}</p>
                    )}
                </div>
            </div>

            {/* Required fields notice */}
            <p className="text-xs text-white/40">
                * Pola wymagane
            </p>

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
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold disabled:opacity-50"
                >
                    {isSubmitting ? 'Sprawdzanie...' : 'Dalej'}
                </motion.button>
            </div>
        </form>
    );
}
