import baseIndexOf from './_baseIndexOf.js';

/**
 * Used by `_.trim` and `_.trimStart` to get the index of the first string symbol
 * that is not found in the character symbols.
 *
 * @private
 * @param {Array} strSymbols The string symbols to inspect.
 * @param {Array} chrSymbols The character symbols to find.
 * @returns {number} Returns the index of the first unmatched string symbol.
 */
/**
 * VerifyScript contract.
 *
 * @param {readonly string[]} strSymbols
 * @param {readonly string[]} chrSymbols
 * @returns {int}
 * @ensures 0 <= result && result <= strSymbols.length
 * @ensures forall(0, result, (i) => chrSymbols.includes(strSymbols[i]))
 * @ensures result === strSymbols.length || !chrSymbols.includes(strSymbols[result])
 */
function charsStartIndex(strSymbols, chrSymbols) {
  var index = -1,
      length = strSymbols.length;

  /**
   * @invariant index >= 0 && index <= length
   * @invariant forall(0, index, (i) => chrSymbols.includes(strSymbols[i]))
   */
  while (++index < length) {
    if (baseIndexOf(chrSymbols, strSymbols[index], 0) === -1) {
      return index;
    }
  }
  return index;
}

export default charsStartIndex;
