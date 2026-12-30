// node test.js
const assert = require('assert');
const src = require('fs').readFileSync(__dirname + '/index.html', 'utf8');
const core = src.split('// --- core (diuji oleh test.js) ---')[1].split('// --- akhir core ---')[0];
const { rute, pilihan, koordinat } = new Function(core + 'return { rute, pilihan, koordinat };')();

// titik di satu garis lurus, posisi = km 0
const x = [0, 1, 5, 2, 6, -20, -30];
const km = x.map(a => x.map(b => Math.abs(a - b)));
const A = { n: 'A', wajib: false, jemput: 1, antar: 2, tarif: 20000 };
const B = { n: 'B', wajib: false, jemput: 3, antar: 4, tarif: 20000 };
const C = { n: 'C', wajib: false, jemput: 5, antar: 6, tarif: 20000 };

const r = rute(km, [A, B]);
assert.strictEqual(r.km, 6);
assert.deepStrictEqual(r.stops.map(s => s.titik), [1, 3, 2, 4]); // jemput selalu sebelum antar

const p = pilihan(km, [A, B, C], 2, 200);
assert.deepStrictEqual(p[0].ambil.map(o => o.n), ['A', 'B']); // searah menang
assert.ok(p.every(h => h.semua.length <= 2));

// barang sudah dibawa: tidak ada jemput, ikut dihitung sebagai dasar
const bawa = { n: 'X', wajib: true, jemput: null, antar: 2, tarif: 0 };
const q = pilihan(km, [bawa, B], 2, 200);
assert.strictEqual(q[0].tambahKm, 1);
assert.strictEqual(q[0].untung, 19800);
assert.deepStrictEqual(koordinat('-6.2, 106.8'), { lat: -6.2, lon: 106.8 });
assert.deepStrictEqual(koordinat('https://www.google.com/maps/place/X/@-6.1,106.1,17z/data=!3d-6.2!4d106.2'.replace('-6.2!4d106.2', '-6.25!4d106.25')), { lat: -6.25, lon: 106.25 });
assert.strictEqual(koordinat('Jalan Sudirman No 10'), null);
console.log('OK');
