const assert = require('assert');
const vscp_class = require('./vscp-class.js');

// Constants
assert.strictEqual(vscp_class.VSCP_CLASS1_PROTOCOL, 0);
assert.strictEqual(vscp_class.VSCP_CLASS1_MEASUREMENT, 10);
assert.strictEqual(vscp_class.VSCP_CLASS2_MEASUREMENT_STR, 1040);

// Lookup class token by number
assert.strictEqual(vscp_class(0), 'CLASS1.PROTOCOL');
assert.strictEqual(vscp_class(10), 'CLASS1.MEASUREMENT');
assert.strictEqual(vscp_class(1040), 'CLASS2.MEASUREMENT_STR');
assert.strictEqual(vscp_class(65535), 'CLASS2.VSCPD');
assert.strictEqual(vscp_class(9999), undefined);

console.log('node-vscp-class: all tests passed');
