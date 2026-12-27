/**
 * Converts an ASCII `string` to an array.
 *
 * @private
 * @param {string} string The string to convert.
 * @returns {Array} Returns the converted array.
 */
/**
 * RattleScript contract.
 *
 * @param {string} string
 * @returns {readonly string[]}
 * @ensures result.length === string.length
 */
function asciiToArray(string) {
  return string.split('');
}

export default asciiToArray;
