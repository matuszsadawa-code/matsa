import { z } from 'zod';
import { POLISH_PROVINCES } from '../types/checkout';

// Polish postal code format: XX-XXX (e.g., 00-001)
export const postalCodeRegex = /^\d{2}-\d{3}$/;

// Polish phone number: +48 followed by 9 digits
export const phoneRegex = /^(\+48)?[\s]?\d{3}[\s]?\d{3}[\s]?\d{3}$/;

// Validation error messages in Polish
const errorMessages = {
    required: 'To pole jest wymagane',
    email: 'Nieprawidłowy adres email',
    postalCode: 'Nieprawidłowy kod pocztowy (format: XX-XXX)',
    phone: 'Nieprawidłowy numer telefonu (format: +48 XXX XXX XXX)',
    minLength: (min: number) => `Minimum ${min} znaków`,
};

// Zod schema for delivery address
export const deliveryAddressSchema = z.object({
    fullName: z
        .string()
        .min(3, errorMessages.minLength(3))
        .regex(/^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s-]+$/, 'Nieprawidłowe znaki w nazwisku'),
    email: z
        .string()
        .email(errorMessages.email),
    phone: z
        .string()
        .regex(phoneRegex, errorMessages.phone)
        .transform(val => val.replace(/\s/g, '')), // Remove spaces
    street: z
        .string()
        .min(5, errorMessages.minLength(5)),
    postalCode: z
        .string()
        .regex(postalCodeRegex, errorMessages.postalCode),
    city: z
        .string()
        .min(2, errorMessages.minLength(2))
        .regex(/^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s-]+$/, 'Nieprawidłowe znaki w nazwie miasta'),
    province: z
        .string()
        .refine(
            (val) => POLISH_PROVINCES.includes(val as any),
            { message: 'Wybierz województwo' }
        ),
});

export type DeliveryAddressSchema = z.infer<typeof deliveryAddressSchema>;

// Individual validation functions for real-time validation
export function validatePolishPostalCode(code: string): boolean {
    return postalCodeRegex.test(code);
}

export function validatePolishPhone(phone: string): boolean {
    return phoneRegex.test(phone);
}

export function validateEmail(email: string): boolean {
    return z.string().email().safeParse(email).success;
}

export function validateRequired(value: string, fieldName: string): string | null {
    if (!value || value.trim().length === 0) {
        return errorMessages.required;
    }
    return null;
}
