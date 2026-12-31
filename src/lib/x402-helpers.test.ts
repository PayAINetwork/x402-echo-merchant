import { describe, expect, it } from 'vitest';
import { processPriceToAtomicAmount } from './x402-helpers';

describe('processPriceToAtomicAmount', () => {
  it.each(['abc', '', '$', '$abc'])('rejects the non-numeric price %j', price => {
    expect(processPriceToAtomicAmount(price, 'base')).toEqual({
      error: `Invalid price format: ${price}`,
    });
  });

  it.each(['$0.01', '0.01', 0.01])('converts the valid price %j', price => {
    expect(processPriceToAtomicAmount(price, 'base')).toMatchObject({ amount: '10000' });
  });
});
