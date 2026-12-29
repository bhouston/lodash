import Symbol from './_Symbol.js';
import getRawTag from './_getRawTag.js';
import objectToString from './_objectToString.js';

/** `Object#toString` result references. */
var nullTag = '[object Null]',
    undefinedTag = '[object Undefined]';

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * The base implementation of `getTag` without fallbacks for buggy environments.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the `toStringTag`.
 */
/**
 * VerifyScript contract. It is not verified: `@trusted` makes VerifyScript assume it.
 *
 * @trusted
 * @param {unknown} value
 * @returns {string}
 * @ensures implies(typeof value === 'number', result === '[object Number]')
 * @ensures implies(typeof value === 'string', result === '[object String]')
 * @ensures implies(typeof value === 'boolean', result === '[object Boolean]')
 * @ensures implies(typeof value === 'symbol', result === '[object Symbol]')
 */
function baseGetTag(value) {
  if (value == null) {
    return value === undefined ? undefinedTag : nullTag;
  }
  return (symToStringTag && symToStringTag in Object(value))
    ? getRawTag(value)
    : objectToString(value);
}

export default baseGetTag;
