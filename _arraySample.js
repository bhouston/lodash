import baseRandom from './_baseRandom.js';

/**
 * A specialized version of `_.sample` for arrays.
 *
 * @private
 * @param {Array} array The array to sample.
 * @returns {*} Returns the random element.
 */
/**
 * RattleScript contract.
 *
 * @param {readonly number[]} array
 * @returns {number | undefined}
 * @ensures array.length === 0 ? result === undefined : array.some((value) => Object.is(value, result))
 */
function arraySample(array) {
  var length = array.length;
  return length ? array[baseRandom(0, length - 1)] : undefined;
}

export default arraySample;
