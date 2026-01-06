export type PixelEventName =
    | 'PageView'
    | 'ViewContent'
    | 'AddToCart'
    | 'InitiateCheckout'
    | 'Purchase'
    | 'Contact'
    | 'Lead';

export type EventParams = {
    content_name?: string;
    content_ids?: string[];
    content_type?: string;
    value?: number;
    currency?: string;
    [key: string]: any;
};

// Global window extensions for pixels
declare global {
    interface Window {
        fbq: any;
        ttq: any;
    }
}

export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
export const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;

export const pageview = () => {
    if (typeof window !== 'undefined') {
        // Facebook
        if (window.fbq) window.fbq('track', 'PageView');
        // TikTok
        if (window.ttq) window.ttq.page();
    }
};

export const event = (name: PixelEventName, params: EventParams = {}) => {
    if (typeof window !== 'undefined') {
        // Facebook
        if (window.fbq) {
            // Facebook uses 'track' for standard events
            window.fbq('track', name, params);
        }

        // TikTok
        if (window.ttq) {
            // Map common events to TikTok equivalents if needed, or pass through
            // TikTok API is generally .track('EventName', { properties })
            window.ttq.track(name, params);
        }
    }
};
