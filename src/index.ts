/**
 * Calculates the variance of a geometric distribution.
 *
 * @param p The success probability.
 * @returns The variance of a geometric distribution with success probability
 *   `p`.
 *
 * @example
 * ```ts
 * geometricVariance(0.5);
 * // => 2
 * ```
 */
export function geometricVariance(p: number): number {
  return (1 - p) / p ** 2;
}
