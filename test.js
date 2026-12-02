const test = require('node:test');
const assert = require('node:assert');
const { unkinkPolygon } = require('./');

test('a crossed cloth splits into two pieces', () => {
  const cloth = {
    type: 'Feature',
    properties: { name: 'cloth' },
    geometry: { type: 'Polygon', coordinates: [[[0, 0], [2, 2], [2, 0], [0, 2], [0, 0]]] }
  };
  const pieces = unkinkPolygon(cloth);
  assert.equal(pieces.features.length, 2);
  assert.equal(pieces.features[0].properties.name, 'cloth');
});
