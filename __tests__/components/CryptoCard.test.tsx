import { act, render, screen } from '@testing-library/react';
import { CryptoCard } from '@/components/crypto-card';
import { Cryptocurrency } from '@/lib/types';
import { describe, it, expect } from 'vitest';

const mockCrypto: Cryptocurrency = {
  id: 'bitcoin',
  symbol: 'btc',
  name: 'Bitcoin',
  image: 'https://example.com/bitcoin.png',
  current_price: 50000,
  market_cap: 1000000000000,
  market_cap_rank: 1,
  price_change_percentage_24h: 5.5,
  sparkline_in_7d: { price: [49000, 50000, 51000] },
  total_volume: 25000000000,
  high_24h: 51000,
  low_24h: 49000,
  ath: 70000,
  ath_change_percentage: -28.57,
  circulating_supply: 20000000,
  max_supply: 21000000,
  last_updated: '2024-01-01T00:00:00.000Z',
};

describe('CryptoCard', () => {
  it('renders cryptocurrency information correctly', () => {
    render(<CryptoCard crypto={mockCrypto} />);

    expect(screen.getByText('Bitcoin')).toBeInTheDocument();
    expect(screen.getByText('btc')).toBeInTheDocument();
    expect(screen.getByText('$50,000.00')).toBeInTheDocument();
    expect(screen.getByText('5.50%')).toBeInTheDocument();
    expect(screen.getByText('#1')).toBeInTheDocument();
  });

  it('shows fallback when image fails to load', () => {
    render(<CryptoCard crypto={{ ...mockCrypto, image: 'invalid-url' }} />);

    const img = screen.getByRole('img');
    act(() => {
      img.dispatchEvent(new Event('error'));
    });

    expect(screen.getByText('bt')).toBeInTheDocument();
  });
});
