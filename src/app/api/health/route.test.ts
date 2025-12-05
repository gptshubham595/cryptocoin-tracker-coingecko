import { GET } from './route';
import { fetchPing } from '@/lib/coingecko';
import { NextResponse } from 'next/server';

// Mock the coingecko lib
jest.mock('@/lib/coingecko', () => ({
    fetchPing: jest.fn(),
}));

describe('GET /api/health', () => {
    it('should return health status ok when CoinGecko is up', async () => {
        (fetchPing as jest.Mock).mockResolvedValue(true);

        const response = await GET();
        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data.status).toBe('ok');
        expect(data.services.coingecko).toBe('up');
        expect(data).toHaveProperty('version');
        expect(data).toHaveProperty('timestamp');
    });

    it('should return health status error when CoinGecko is down', async () => {
        (fetchPing as jest.Mock).mockResolvedValue(false);

        const response = await GET();
        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data.status).toBe('error');
        expect(data.services.coingecko).toBe('down');
        expect(data).toHaveProperty('version');
        expect(data).toHaveProperty('timestamp');
    });
});
