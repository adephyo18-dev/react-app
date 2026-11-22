import { it, expect, describe } from 'vitest'
import { formatMoney } from './money'

describe('formatMoney', () => {
    it('formats 1999 cents to $19.99', () => {
        expect(formatMoney(1999)).toBe('$19.99');
    });

    it('Displays $0.00 for 0 cents', () => {
        expect(formatMoney(0)).toBe('$0.00');
        expect(formatMoney(12345)).toBe('$123.45');
    });
});

