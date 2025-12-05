import { NextResponse } from 'next/server';
import { fetchPing } from '@/lib/coingecko';
import packageJson from '../../../../package.json';

export async function GET() {
    const isCoinGeckoUp = await fetchPing();

    const healthStatus = {
        status: isCoinGeckoUp ? 'ok' : 'error',
        version: packageJson.version,
        services: {
            coingecko: isCoinGeckoUp ? 'up' : 'down',
        },
        timestamp: new Date().toISOString(),
    };

    return NextResponse.json(healthStatus, {
        status: 200, // Always return 200 as the app itself is up, even if dependencies are down
    });
}
