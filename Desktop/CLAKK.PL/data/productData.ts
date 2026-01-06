// Product data configuration for CLAKK Antistress & Focus

export interface ColorOption {
    id: string;
    name: string;
    hex: string;
    imageNoLED: string;
    imageLED: string;
    stock: number;
}

export interface ProductConfig {
    colors: ColorOption[];
    prices: {
        noLED: number;
        LED: number;
    };
    currency: string;
    paymentLinks?: {
        noLED: string;
        LED: string;
    };
}

export const productColors: ColorOption[] = [
    {
        id: 'lavender',
        name: 'Fioletowy',
        hex: '#C4A6E0',
        imageNoLED: '/products/CLAKK-NO LED/Sdbbcfcff74274ac981991ec35d553ec30.jpg_960x960q75.jpg_.png',
        imageLED: '/products/CLAKK-LED/S495aa80ed9c4452dbcf172798429f2e60.jpg_960x960q75.jpg_.png',
        stock: 4
    },
    {
        id: 'white',
        name: 'Biały',
        hex: '#F5F5F5',
        imageNoLED: '/products/CLAKK-NO LED/Sf4bd3f753b6841a69c5a0f13266bea2bU.jpg_960x960q75.jpg_.png',
        imageLED: '/products/CLAKK-LED/S251b21caa4c147c6bcc78f6ab4ae9ae9I.jpg_960x960q75.jpg_.png',
        stock: 12
    },
    {
        id: 'baby-pink',
        name: 'Jasny Różowy',
        hex: '#FFB7C5',
        imageNoLED: '/products/CLAKK-NO LED/S7f4cac335d194f439bd20ddd28c981a1F.jpg_960x960q75.jpg_.png',
        imageLED: '/products/CLAKK-LED/S05d52f9e653147579ee3b130e110e8fa6.jpg_960x960q75.jpg_.png',
        stock: 7
    },
    {
        id: 'hot-pink',
        name: 'Ciemny Różowy',
        hex: '#FF748C',
        imageNoLED: '/products/CLAKK-NO LED/Se855406ef13f4ff6b96876d46aaeb75by.jpg_960x960q75.jpg_.png',
        imageLED: '/products/CLAKK-LED/Sb8d0fc73f16a49c1aba912d9367021318.jpg_960x960q75.jpg_.png',
        stock: 3
    },
    {
        id: 'cyan',
        name: 'Błękitny',
        hex: '#88D8E8',
        imageNoLED: '/products/CLAKK-NO LED/S89c1a617822f4ddcad55ea5120886259O.jpg_960x960q75.jpg_.png',
        imageLED: '/products/CLAKK-LED/S6643d8b34054436191b7fe949372487d4.jpg_960x960q75.jpg_.png',
        stock: 9
    },
    {
        id: 'butter-yellow',
        name: 'Kremowy Żółty',
        hex: '#FDFD96',
        imageNoLED: '/products/CLAKK-NO LED/S2d4d5d00e6ea4dacbe56fb2caa062f03N.jpg_960x960q75.jpg_.png',
        imageLED: '/products/CLAKK-LED/S14a9e372c65347e3908fc77f9ab1a79d1.jpg_960x960q75.jpg_.png',
        stock: 5
    }
];

export const productConfig: ProductConfig = {
    colors: productColors,
    prices: {
        noLED: 39.99,
        LED: 49.99
    },
    currency: 'PLN',
    paymentLinks: {
        noLED: "https://buy.stripe.com/test_noLED", // PLACEHOLDER: Replace with your actual Stripe Payment Link for Standard version
        LED: "https://buy.stripe.com/test_LED"       // PLACEHOLDER: Replace with your actual Stripe Payment Link for LED version
    }
};
