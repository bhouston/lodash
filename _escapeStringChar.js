/** Used to escape characters for inclusion in compiled string literals. */
const stringEscapes = {
  '\\': '\\',
  "'": "'",
  '\n': 'n',
  '\r': 'r',
  '\u2028': 'u2028',
  '\u2029': 'u2029'
};

/**
 * Used by `_.template` to escape characters for inclusion in compiled string literals.
 *
 * @private
 * @param {string} chr The matched character to escape.
 * @returns {string} Returns the escaped character.
 */
/**
 * @param {"\\" | "'" | "\r" | "\n" | "\u2028" | "\u2029"} chr
 * @returns {string}
 * @ensures result.startsWith("\\")
 * @ensures implies(chr === "\n", result === "\\n")
 * @ensures implies(chr === "\r", result === "\\r")
 * @ensures implies(chr === "\u2028", result === "\\u2028")
 * @ensures implies(chr === "\u2029", result === "\\u2029")
 * @ensures implies(chr === "'" || chr === "\\", result === "\\" + chr)
 */
function escapeStringChar(chr) {
  return '\\' + stringEscapes[chr];
}

export default escapeStringChar;
