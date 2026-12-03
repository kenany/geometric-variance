import { geometricVariance } from 'geometric-variance';
import { describe, expect, it } from 'vitest';

describe('geometricVariance', () => {
  it('should be a function', () => {
    expect(geometricVariance).toBeTypeOf('function');
  });

  it('should be correct', () => {
    expect(geometricVariance(1)).toBe(0);
    expect(geometricVariance(0)).toBe(Number.POSITIVE_INFINITY);
    expect(geometricVariance(0.5)).toBe(2);

    // from chromatic-orb's README example
    expect(geometricVariance(0.231_615_981_366_244_62)).toBe(
      14.323_240_336_856_015
    );
  });
});
