'use strict';

// Interpreta la cabecera Range de un único tramo.
// Devuelve { start, end, partial } o null si el rango no se puede satisfacer.
function parseRange(header, size) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(header || '');
    if (!m || (!m[1] && !m[2])) return { start: 0, end: size - 1, partial: false };
    let start, end = size - 1;
    if (m[1]) {
        start = Number(m[1]);
        if (m[2]) end = Math.min(Number(m[2]), size - 1);
    } else {
        start = Math.max(size - Number(m[2]), 0);
    }
    if (start > end || start >= size) return null;
    return { start: start, end: end, partial: true };
}

// Lista de IPs permitidas. Lista vacía = sin restricción. Localhost siempre pasa.
function isAllowed(address, allowed) {
    if (!allowed.length) return true;
    const ip = String(address || '').replace(/^::ffff:/, '');
    return ip === '127.0.0.1' || ip === '::1' || allowed.indexOf(ip) !== -1;
}

function parseList(value) {
    return String(value || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
}

module.exports = { parseRange: parseRange, isAllowed: isAllowed, parseList: parseList };
