const assert = require('node:assert/strict');
const { test } = require('node:test');
const { getAutocompleteRequest, getDetailFields, toAddressValue, toPlaceOption } = require('../dist/places.js');

test('translates legacy filters while honoring new Places options', () => {
  const restriction = { south: 48, north: 49, west: 2, east: 3 };
  const sessionToken = {};
  const request = getAutocompleteRequest({
    componentRestrictions: { country: 'fr' },
    types: ['restaurant'],
    includedPrimaryTypes: ['cafe'],
    offset: 2,
    bounds: restriction,
    locationRestriction: restriction,
  }, 'Paris', sessionToken);

  assert.equal(request.input, 'Paris');
  assert.equal(request.sessionToken, sessionToken);
  assert.deepEqual(request.includedRegionCodes, ['fr']);
  assert.deepEqual(request.includedPrimaryTypes, ['cafe']);
  assert.equal(request.inputOffset, 2);
  assert.equal(request.locationRestriction, restriction);
  assert.equal(request.locationBias, undefined);
  assert.equal('componentRestrictions' in request, false);
});

test('preserves highlight offsets and the address result shape', () => {
  const option = toPlaceOption({
    placeId: 'paris',
    text: { toString: () => '📍 Paris, France' },
    mainText: {
      toString: () => '📍 Paris',
      matches: [{ startOffset: 2, endOffset: 7 }],
    },
    secondaryText: { toString: () => 'France' },
  });
  assert.deepEqual(option.structured_formatting.main_text_matched_substrings, [{ offset: 3, length: 5 }]);
  assert.deepEqual(getDetailFields(['geometry', 'formatted_address', 'reviews']), [
    'addressComponents', 'formattedAddress', 'location', 'viewport', 'reviews',
  ]);
  const place = {
    id: 'paris',
    addressComponents: [{ longText: 'France', shortText: 'FR', types: ['country', 'political'] }],
    formattedAddress: 'Paris, France',
    location: { lat: () => 48.8566, lng: () => 2.3522 },
  };
  const value = toAddressValue(option, place);
  assert.equal(value.place, place);
  assert.equal(value.place_id, 'paris');
  assert.equal(value.formatted_address, 'Paris, France');
  assert.equal(value.structured_formatting.main_text, 'Paris, France');
  assert.equal(value.geometry.location, place.location);
  assert.deepEqual(value.components.country, [{ long_name: 'France', short_name: 'FR' }]);
  assert.deepEqual(value.components.political, value.components.country);
});
