export default function(interpolator, n) {
  var samples = new Array(n);
  for (var i = 0; i < n; ++i) samples[i] = copy(interpolator(i / (n - 1)));
  return samples;
}

// Interpolators deliberately reuse a single mutable result for performance, so
// consecutive calls return the same array (or object, or date) mutated in place.
// Snapshot each sample so that it does not change as later samples are computed.
function copy(value) {
  return ArrayBuffer.isView(value) ? value.slice()
      : Array.isArray(value) ? copyArray(value)
      : value instanceof Date ? new Date(+value)
      : isPlainObject(value) ? copyObject(value)
      : value;
}

function copyArray(array) {
  for (var i = 0, n = array.length, c = new Array(n); i < n; ++i) c[i] = copy(array[i]);
  return c;
}

function copyObject(object) {
  var c = Object.create(Object.getPrototypeOf(object));
  for (var k in object) c[k] = copy(object[k]);
  return c;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") return false;
  var p = Object.getPrototypeOf(value);
  return p === null || p === Object.prototype;
}
