import { createHash } from 'crypto';

const FB_ACCESS_TOKEN = process.env.FB_ACCESS_TOKEN;
const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
const TIKTOK_ACCESS_TOKEN = process.env.TIKTOK_ACCESS_TOKEN;
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;

// Helper to hash data (SHA256) which is required for CAPI user data
const hashData = (data: string) => {
    if (!data) return null;
    return createHash('sha256').update(data.trim().toLowerCase()).digest('hex');
};

type UserData = {
    clientIp?: string;
    userAgent?: string;
    email?: string;
    phone?: string;
    fbc?: string; // Click ID from cookie
    fbp?: string; // Browser ID from cookie
};

type ServerEventParams = {
    eventName: string;
    eventId: string; // Deduplication ID
    eventUrl: string;
    userData: UserData;
    customData?: Record<string, any>;
};

export async function sendServerEvent(params: ServerEventParams) {
    const results = await Promise.allSettled([
        sendFbEvent(params),
        sendTikTokEvent(params)
    ]);

    // Log errors but don't fail the request
    results.forEach((result, index) => {
        if (result.status === 'rejected') {
            console.error(`CAPI Error (${index === 0 ? 'Meta' : 'TikTok'}):`, result.reason);
        }
    });
}

async function sendFbEvent({ eventName, eventId, eventUrl, userData, customData }: ServerEventParams) {
    if (!FB_ACCESS_TOKEN || !FB_PIXEL_ID) return;

    const currentTimestamp = Math.floor(Date.now() / 1000);

    const payload = {
        data: [
            {
                event_name: eventName,
                event_time: currentTimestamp,
                event_id: eventId,
                event_source_url: eventUrl,
                action_source: 'website',
                user_data: {
                    client_ip_address: userData.clientIp,
                    client_user_agent: userData.userAgent,
                    em: userData.email ? [hashData(userData.email)] : undefined,
                    ph: userData.phone ? [hashData(userData.phone)] : undefined,
                    fbc: userData.fbc,
                    fbp: userData.fbp,
                },
                custom_data: customData,
            },
        ],
        // access_token can be in query param or body? Standard is query param for Graph API usually, but body is safer.
        // Graph API documentation: POST /{pixel_id}/events?access_token={token}
    };

    const response = await fetch(`https://graph.facebook.com/v18.0/${FB_PIXEL_ID}/events?access_token=${FB_ACCESS_TOKEN}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`FB CAPI Failed: ${JSON.stringify(errorData)}`);
    }
}

async function sendTikTokEvent({ eventName, eventId, eventUrl, userData, customData }: ServerEventParams) {
    if (!TIKTOK_ACCESS_TOKEN || !TIKTOK_PIXEL_ID) return;

    // TikTok Event Names might differ slightly, map if necessary
    // Assuming standard standard names match for now or handled by caller

    const payload = {
        pixel_code: TIKTOK_PIXEL_ID,
        event: eventName,
        event_id: eventId,
        timestamp: new Date().toISOString(),
        context: {
            page: {
                url: eventUrl
            },
            user_agent: userData.userAgent,
            ip: userData.clientIp,
            user: {
                email: userData.email ? hashData(userData.email) : undefined,
                phone_number: userData.phone ? hashData(userData.phone) : undefined,
                // ttp cookie logic would go here if we were extracting it
            }
        },
        properties: customData
    };

    const response = await fetch(`https://business-api.tiktok.com/open_api/v1.3/pixel/track/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Access-Token': TIKTOK_ACCESS_TOKEN
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`TikTok CAPI Failed: ${JSON.stringify(errorData)}`);
    }
}
