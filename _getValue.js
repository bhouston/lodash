/**
 * Gets the value at `key` of `object`.
 *
 * @private
 * @param {Object} [object] The object to query.
 * @param {string} key The key of the property to get.
 * @returns {*} Returns the property value.
 */
/**
 * RattleScript contract, checked for a string, or a missing value, and an index only.
 *
 * @param {string|null|undefined} object
 * @param {int} key
 * @returns {string|undefined}
 * @requires object === null || object === undefined || (0 <= key && key < object.length)
 * @ensures missing: implies(object === null || object === undefined, result === undefined)
 * @ensures present: implies(object !== null && object !== undefined, result === object[key])
 */
function getValue(object, key) {
  return object == null ? undefined : object[key];
}

export default getValue;
