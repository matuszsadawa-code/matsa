'use server';

import { headers } from 'next/headers';
import { sendServerEvent } from '@/lib/analytics/server';

type TrackServerEventParams = {
    eventName: string;
    eventId: string;
    eventUrl: string;
    userData?: {
        email?: string;
        phone?: string;
        fbc?: string;
        fbp?: string;
    };
    customData?: Record<string, any>;
};

export async function trackServerEvent(params: TrackServerEventParams) {
    try {
        const headersList = await headers();
        const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || '127.0.0.1';
        const userAgent = headersList.get('user-agent') || '';

        // Separate IP string if multiple IPs are present (x-forwarded-for can be a list)
        const clientIp = ip.split(',')[0].trim();

        await sendServerEvent({
            eventName: params.eventName,
            eventId: params.eventId,
            eventUrl: params.eventUrl,
            userData: {
                clientIp,
                userAgent,
                email: params.userData?.email,
                phone: params.userData?.phone,
                fbc: params.userData?.fbc,
                fbp: params.userData?.fbp,
            },
            customData: params.customData,
        });

        return { success: true };
    } catch (error) {
        console.error('trackServerEvent error:', error);
        // Don't throw to client, just return false
        return { success: false, error: 'Tracking failed' };
    }
}
