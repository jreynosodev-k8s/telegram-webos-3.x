'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { parseRange, isAllowed, parseList } = require('../lib/net');

test('sin Range devuelve el archivo completo', () => {
    assert.deepStrictEqual(parseRange(undefined, 100), { start: 0, end: 99, partial: false });
});
test('rango cerrado, abierto y sufijo', () => {
    assert.deepStrictEqual(parseRange('bytes=10-19', 100), { start: 10, end: 19, partial: true });
    assert.deepStrictEqual(parseRange('bytes=90-', 100), { start: 90, end: 99, partial: true });
    assert.deepStrictEqual(parseRange('bytes=-5', 100), { start: 95, end: 99, partial: true });
    assert.deepStrictEqual(parseRange('bytes=0-999', 100), { start: 0, end: 99, partial: true });
});
test('rango imposible', () => {
    assert.strictEqual(parseRange('bytes=100-', 100), null);
    assert.strictEqual(parseRange('bytes=20-10', 100), null);
});
test('lista de IPs permitidas', () => {
    const list = parseList(' 192.0.2.10, 192.0.2.11 ');
    assert.ok(isAllowed('::ffff:192.0.2.10', list));
    assert.ok(isAllowed('127.0.0.1', list));
    assert.ok(!isAllowed('192.0.2.99', list));
    assert.ok(isAllowed('192.0.2.99', []));
});
