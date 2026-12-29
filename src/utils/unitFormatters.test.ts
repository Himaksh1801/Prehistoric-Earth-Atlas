import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatLength, formatMass, formatCoordinates } from './unitFormatters.ts';

describe('formatLength', () => {
  it('formats metric lengths in short and long styles', () => {
    assert.equal(formatLength(12, 'metric'), '12 m');
    assert.equal(formatLength(12.4, 'metric'), '12.4 m');
    assert.equal(formatLength(12, 'metric', 'long'), '12 meters');
  });

  it('formats imperial lengths in feet', () => {
    assert.equal(formatLength(10, 'imperial'), '32.8 ft');
    assert.equal(formatLength(10, 'imperial', 'long'), '32.8 feet');
  });
});

describe('formatMass', () => {
  it('formats metric masses as kg under 1000 and tonnes at/above 1000', () => {
    assert.equal(formatMass(450, 'metric'), '450 kg');
    assert.equal(formatMass(8400, 'metric'), '8.4 t');
    assert.equal(formatMass(8400, 'metric', 'long'), '8.4 tonnes');
  });

  it('formats imperial masses as lbs under 2000 lbs and short tons at/above 2000 lbs', () => {
    assert.equal(formatMass(10, 'imperial'), '22 lbs');
    assert.equal(formatMass(1000, 'imperial'), '1.1 ST');
    assert.equal(formatMass(1000, 'imperial', 'long'), '1.1 short tons');
  });
});

describe('formatCoordinates', () => {
  it('formats metric decimal degrees and imperial DMS', () => {
    assert.equal(formatCoordinates(47.55, -106.5, 'metric'), '47.55°, -106.50°');
    assert.equal(formatCoordinates(47.5, -106.5, 'imperial'), "47°30'N, 106°30'W");
    assert.equal(formatCoordinates(-38.25, 145.75, 'imperial'), "38°15'S, 145°45'E");
  });
});
