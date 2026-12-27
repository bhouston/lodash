import baseIndexOf from './_baseIndexOf.js';

/**
 * Used by `_.trim` and `_.trimEnd` to get the index of the last string symbol
 * that is not found in the character symbols.
 *
 * @private
 * @param {Array} strSymbols The string symbols to inspect.
 * @param {Array} chrSymbols The character symbols to find.
 * @returns {number} Returns the index of the last unmatched string symbol.
 */
/**
 * RattleScript contract.
 *
 * @param {readonly string[]} strSymbols
 * @param {readonly string[]} chrSymbols
 * @returns {int}
 * @ensures -1 <= result && result < strSymbols.length
 * @ensures forall(result + 1, strSymbols.length, (i) => chrSymbols.includes(strSymbols[i]))
 * @ensures result === -1 || !chrSymbols.includes(strSymbols[result])
 */
function charsEndIndex(strSymbols, chrSymbols) {
  var index = strSymbols.length;

  /**
   * @invariant -1 <= index && index < strSymbols.length
   * @invariant forall(index + 1, strSymbols.length, (i) => chrSymbols.includes(strSymbols[i]))
   */
  while (index--) {
    if (baseIndexOf(chrSymbols, strSymbols[index], 0) === -1) {
      return index;
    }
  }
  return index;
}

export default charsEndIndex;
