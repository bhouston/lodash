/* Built-in method references for those with the same name as other `lodash` methods. */
var nativeFloor = Math.floor,
    nativeRandom = Math.random;

/**
 * The base implementation of `_.random` without support for returning
 * floating-point numbers.
 *
 * @private
 * @param {number} lower The lower bound.
 * @param {number} upper The upper bound.
 * @returns {number} Returns the random number.
 */
/**
 * VerifyScript contract. It is not verified: `@trusted` makes VerifyScript assume it.
 *
 * @trusted
 * @param {int} lower
 * @param {int} upper
 * @returns {int}
 * @requires 0 <= lower && lower <= upper && upper <= 4294967295
 * @ensures lower <= result && result <= upper
 */
function baseRandom(lower, upper) {
  return lower + nativeFloor(nativeRandom() * (upper - lower + 1));
}

export default baseRandom;
