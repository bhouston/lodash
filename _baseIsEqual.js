import baseIsEqualDeep from './_baseIsEqualDeep.js';
import isObjectLike from './isObjectLike.js';

/**
 * The base implementation of `_.isEqual` which supports partial comparisons
 * and tracks traversed objects.
 *
 * @private
 * @param {*} value The value to compare.
 * @param {*} other The other value to compare.
 * @param {boolean} bitmask The bitmask flags.
 *  1 - Unordered comparison
 *  2 - Partial comparison
 * @param {Function} [customizer] The function to customize comparisons.
 * @param {Object} [stack] Tracks traversed `value` and `other` objects.
 * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
 */
/**
 * VerifyScript contract.
 *
 * @param {unknown} value
 * @param {unknown} other
 * @param {number} [bitmask]
 * @param {any} [customizer]
 * @param {any} [stack]
 * @returns {boolean}
 * @ensures implies(value === other, result)
 * @ensures implies(value === null || value === undefined || other === null || other === undefined || (typeof value !== 'object' && typeof other !== 'object'), result === (value === other || (Number.isNaN(value) && Number.isNaN(other))))
 */
function baseIsEqual(value, other, bitmask, customizer, stack) {
  if (value === other) {
    return true;
  }
  if (value == null || other == null || (!isObjectLike(value) && !isObjectLike(other))) {
    return value !== value && other !== other;
  }
  return baseIsEqualDeep(value, other, bitmask, customizer, baseIsEqual, stack);
}

export default baseIsEqual;
