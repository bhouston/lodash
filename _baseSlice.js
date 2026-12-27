/**
 * The base implementation of `_.slice` without an iteratee call guard.
 *
 * @private
 * @param {Array} array The array to slice.
 * @param {number} [start=0] The start position.
 * @param {number} [end=array.length] The end position.
 * @returns {Array} Returns the slice of `array`.
 */
/**
 * RattleScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @param {int} start
 * @param {int} end
 * @returns {readonly T[]}
 * @ensures result.length === Math.max(0, (end < 0 ? Math.max(0, array.length + end) : Math.min(end, array.length)) - (start < 0 ? Math.max(0, array.length + start) : start))
 * @ensures forall(0, result.length, (i) => Object.is(result[i], array[(start < 0 ? Math.max(0, array.length + start) : start) + i]))
 */
function baseSlice(array, start, end) {
  var index = -1,
      length = array.length;

  if (start < 0) {
    start = -start > length ? 0 : (length + start);
  }
  end = end > length ? length : end;
  if (end < 0) {
    end += length;
  }
  length = start > end ? 0 : ((end - start) >>> 0);
  start >>>= 0;

  /** @type {T[]} */
  var result = [];
  /**
   * @invariant 0 <= index && index <= length && result.length === index
   * @invariant length === 0 || start + length <= array.length
   * @invariant forall(0, index, (i) => Object.is(result[i], array[start + i]))
   */
  while (++index < length) {
    result.push(array[index + start]);
  }
  return result;
}

export default baseSlice;
