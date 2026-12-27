import baseIndexOf from './_baseIndexOf.js';

/**
 * A specialized version of `_.includes` for arrays without support for
 * specifying an index to search from.
 *
 * @private
 * @param {Array} [array] The array to inspect.
 * @param {*} target The value to search for.
 * @returns {boolean} Returns `true` if `target` is found, else `false`.
 */
/**
 * RattleScript contract.
 *
 * @param {readonly unknown[]} array
 * @param {unknown} value
 * @returns {boolean}
 * @ensures implies(array.length === 0, !result)
 * @ensures implies(!Number.isNaN(value), result === array.includes(value))
 */
function arrayIncludes(array, value) {
  var length = array == null ? 0 : array.length;
  return !!length && baseIndexOf(array, value, 0) > -1;
}

export default arrayIncludes;
