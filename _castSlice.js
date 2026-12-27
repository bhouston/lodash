import baseSlice from './_baseSlice.js';

/**
 * Casts `array` to a slice if it's needed.
 *
 * @private
 * @param {Array} array The array to inspect.
 * @param {number} start The start position.
 * @param {number} [end=array.length] The end position.
 * @returns {Array} Returns the cast slice.
 */
/**
 * RattleScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @param {int} start
 * @param {int} [end]
 * @returns {readonly T[]}
 * @ensures result.length === Math.max(0, (end === undefined ? array.length : end < 0 ? Math.max(0, array.length + end) : Math.min(end, array.length)) - (start < 0 ? Math.max(0, array.length + start) : start))
 * @ensures forall(0, result.length, (i) => Object.is(result[i], array[(start < 0 ? Math.max(0, array.length + start) : start) + i]))
 */
function castSlice(array, start, end) {
  var length = array.length;
  end = end === undefined ? length : end;
  return (!start && end >= length) ? array : baseSlice(array, start, end);
}

export default castSlice;
