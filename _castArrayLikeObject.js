import isArrayLikeObject from './isArrayLikeObject.js';

/**
 * Casts `value` to an empty array if it's not an array like object.
 *
 * @private
 * @param {*} value The value to inspect.
 * @returns {Array|Object} Returns the cast array-like object.
 */
/**
 * VerifyScript contract, checked for arrays only.
 *
 * @template T
 * @param {readonly T[]} value
 * @returns {readonly T[]}
 * @ensures lengthOrEmpty: result.length === value.length || result.length === 0
 * @ensures sameValues: forall(0, result.length, (i) => Object.is(result[i], value[i]))
 */
function castArrayLikeObject(value) {
  return isArrayLikeObject(value) ? value : [];
}

export default castArrayLikeObject;
