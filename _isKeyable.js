/**
 * Checks if `value` is suitable for use as unique object key.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is suitable, else `false`.
 */
/**
 * RattleScript contract, checked for any value.
 *
 * @param {unknown} value
 * @returns {boolean}
 * @ensures result === (value === null || typeof value === 'number' || typeof value === 'symbol' || typeof value === 'boolean' || (typeof value === 'string' && value !== '__proto__'))
 */
function isKeyable(value) {
  var type = typeof value;
  return (type == 'string' || type == 'number' || type == 'symbol' || type == 'boolean')
    ? (value !== '__proto__')
    : (value === null);
}

export default isKeyable;
