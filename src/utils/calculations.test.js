import { describe, it, expect } from 'vitest';
import { calculateTotalSpent, hasCollision } from './calculations';

describe('Expense Calculations', () => {
  it('should correctly sum expenses based on conversion rates to USD', () => {
    const rates = { USD: 1, EUR: 0.92, GBP: 0.79, TRY: 32.50 };
    const expenses = [
      { amount: 100, currency: 'USD' }, // 100
      { amount: 92, currency: 'EUR' },  // 100
      { amount: 3250, currency: 'TRY' } // 100
    ];
    
    // Expect total around 300
    expect(calculateTotalSpent(expenses, rates)).toBeCloseTo(300, 1);
  });
});

describe('Itinerary Collision Detection', () => {
  it('should identify direct time overlap on same day', () => {
    const itemA = { date: '2026-06-15', time: '14:00' };
    const itemB = { date: '2026-06-15', time: '14:00' };
    expect(hasCollision(itemA, itemB)).toBeTruthy();
  });
  
  it('should pass differently scheduled items', () => {
    const itemA = { date: '2026-06-15', time: '14:00' };
    const itemB = { date: '2026-06-15', time: '15:00' };
    expect(hasCollision(itemA, itemB)).toBeFalsy();
  });
});
