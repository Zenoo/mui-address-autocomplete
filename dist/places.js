"use strict";

require("core-js/modules/esnext.iterator.filter.js");
require("core-js/modules/esnext.iterator.for-each.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getAutocompleteRequest = getAutocompleteRequest;
exports.getDetailFields = getDetailFields;
exports.loadPlaces = loadPlaces;
exports.toAddressValue = toAddressValue;
exports.toPlaceOption = toPlaceOption;
require("core-js/modules/es.symbol.description.js");
require("core-js/modules/es.array.flat-map.js");
require("core-js/modules/es.array.unscopables.flat-map.js");
require("core-js/modules/es.global-this.js");
require("core-js/modules/es.object.from-entries.js");
require("core-js/modules/es.promise.js");
require("core-js/modules/es.regexp.to-string.js");
require("core-js/modules/esnext.iterator.constructor.js");
require("core-js/modules/esnext.iterator.flat-map.js");
require("core-js/modules/esnext.iterator.map.js");
require("core-js/modules/web.dom-collections.iterator.js");
var _jsApiLoader = require("@googlemaps/js-api-loader");
const _excluded = ["componentRestrictions", "types", "offset", "bounds", "location", "radius", "language", "region", "locationBias", "locationRestriction"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
let loaderConfigured = false;
async function loadPlaces(apiKey) {
  var _globalThis$google;
  const maps = (_globalThis$google = globalThis.google) === null || _globalThis$google === void 0 ? void 0 : _globalThis$google.maps;
  if (maps !== null && maps !== void 0 && maps.importLibrary) {
    return maps.importLibrary('places');
  }
  if (!apiKey) {
    throw new Error('Provide an API key or load the Google Maps JavaScript API before mounting AddressAutocomplete.');
  }
  if (!loaderConfigured) {
    (0, _jsApiLoader.setOptions)({
      key: apiKey,
      v: 'weekly'
    });
    loaderConfigured = true;
  }
  return (0, _jsApiLoader.importLibrary)('places');
}
function getAutocompleteRequest(options, input, sessionToken) {
  var _request$inputOffset, _request$includedRegi, _request$includedPrim, _ref;
  const componentRestrictions = options.componentRestrictions,
    types = options.types,
    offset = options.offset,
    bounds = options.bounds,
    location = options.location,
    radius = options.radius,
    language = options.language,
    region = options.region,
    locationBias = options.locationBias,
    locationRestriction = options.locationRestriction,
    request = _objectWithoutProperties(options, _excluded);
  const country = componentRestrictions === null || componentRestrictions === void 0 ? void 0 : componentRestrictions.country;
  const includedRegionCodes = typeof country === 'string' ? [country] : country;
  const circle = location && radius !== undefined ? {
    center: location,
    radius
  } : undefined;
  return _objectSpread(_objectSpread({}, request), {}, {
    input,
    sessionToken,
    inputOffset: (_request$inputOffset = request.inputOffset) !== null && _request$inputOffset !== void 0 ? _request$inputOffset : offset,
    includedRegionCodes: (_request$includedRegi = request.includedRegionCodes) !== null && _request$includedRegi !== void 0 ? _request$includedRegi : includedRegionCodes,
    includedPrimaryTypes: (_request$includedPrim = request.includedPrimaryTypes) !== null && _request$includedPrim !== void 0 ? _request$includedPrim : types,
    language: language !== null && language !== void 0 ? language : undefined,
    region: (region === null || region === void 0 ? void 0 : region.toLowerCase()) === 'uk' ? 'gb' : region !== null && region !== void 0 ? region : undefined,
    locationBias: locationRestriction ? undefined : (_ref = locationBias !== null && locationBias !== void 0 ? locationBias : bounds) !== null && _ref !== void 0 ? _ref : circle,
    locationRestriction: locationRestriction !== null && locationRestriction !== void 0 ? locationRestriction : undefined
  });
}
function toPlaceOption(prediction) {
  var _prediction$mainText, _prediction$secondary, _prediction$secondary2;
  const description = prediction.text.toString();
  const mainText = (_prediction$mainText = prediction.mainText) !== null && _prediction$mainText !== void 0 ? _prediction$mainText : prediction.text;
  const mainTextString = mainText.toString();
  // Google uses Unicode character offsets. The highlighter uses JavaScript string indices.
  const characters = Array.from(mainTextString);
  const matches = mainText.matches.map(_ref2 => {
    let startOffset = _ref2.startOffset,
      endOffset = _ref2.endOffset;
    return {
      offset: characters.slice(0, startOffset).join('').length,
      length: characters.slice(startOffset, endOffset).join('').length
    };
  });
  return {
    prediction,
    description,
    place_id: prediction.placeId,
    structured_formatting: {
      main_text: mainTextString,
      secondary_text: (_prediction$secondary = (_prediction$secondary2 = prediction.secondaryText) === null || _prediction$secondary2 === void 0 ? void 0 : _prediction$secondary2.toString()) !== null && _prediction$secondary !== void 0 ? _prediction$secondary : '',
      main_text_matched_substrings: matches
    }
  };
}
const fieldAliases = {
  address_components: ['addressComponents'],
  formatted_address: ['formattedAddress'],
  geometry: ['location', 'viewport'],
  'geometry.location': ['location'],
  'geometry.viewport': ['viewport'],
  name: ['displayName'],
  place_id: ['id'],
  url: ['googleMapsURI'],
  website: ['websiteURI'],
  formatted_phone_number: ['nationalPhoneNumber'],
  international_phone_number: ['internationalPhoneNumber'],
  user_ratings_total: ['userRatingCount'],
  utc_offset_minutes: ['utcOffsetMinutes'],
  adr_address: ['adrFormatAddress'],
  business_status: ['businessStatus'],
  icon_background_color: ['iconBackgroundColor'],
  opening_hours: ['regularOpeningHours'],
  plus_code: ['plusCode'],
  price_level: ['priceLevel'],
  wheelchair_accessible_entrance: ['accessibilityOptions']
};
function getDetailFields(fields) {
  return [...new Set(['addressComponents', 'formattedAddress', ...fields.flatMap(field => Object.hasOwn(fieldAliases, field) ? fieldAliases[field] : [field])])];
}
function toAddressValue(option, place) {
  var _place$formattedAddre, _place$addressCompone, _place$displayName, _place$location, _place$viewport, _place$displayName2, _place$googleMapsURI, _place$websiteURI, _place$nationalPhoneN, _place$internationalP, _place$rating, _place$userRatingCoun, _place$utcOffsetMinut;
  const formattedAddress = (_place$formattedAddre = place.formattedAddress) !== null && _place$formattedAddre !== void 0 ? _place$formattedAddre : undefined;
  const addressComponents = (_place$addressCompone = place.addressComponents) === null || _place$addressCompone === void 0 ? void 0 : _place$addressCompone.map(component => {
    var _component$longText, _component$shortText;
    return {
      long_name: (_component$longText = component.longText) !== null && _component$longText !== void 0 ? _component$longText : '',
      short_name: (_component$shortText = component.shortText) !== null && _component$shortText !== void 0 ? _component$shortText : '',
      types: component.types
    };
  });
  const groupedComponents = new Map();
  for (const _ref3 of addressComponents !== null && addressComponents !== void 0 ? addressComponents : []) {
    const long_name = _ref3.long_name;
    const short_name = _ref3.short_name;
    const types = _ref3.types;
    for (const type of types) {
      var _groupedComponents$ge;
      const entries = (_groupedComponents$ge = groupedComponents.get(type)) !== null && _groupedComponents$ge !== void 0 ? _groupedComponents$ge : [];
      entries.push({
        long_name,
        short_name
      });
      groupedComponents.set(type, entries);
    }
  }
  return {
    place,
    place_id: place.id,
    description: option.description,
    structured_formatting: {
      main_text: formattedAddress !== null && formattedAddress !== void 0 ? formattedAddress : '',
      secondary_text: (_place$displayName = place.displayName) !== null && _place$displayName !== void 0 ? _place$displayName : '',
      main_text_matched_substrings: formattedAddress ? [{
        offset: 0,
        length: formattedAddress.length
      }] : []
    },
    components: Object.fromEntries(groupedComponents),
    address_components: addressComponents,
    formatted_address: formattedAddress,
    geometry: place.location || place.viewport ? {
      location: (_place$location = place.location) !== null && _place$location !== void 0 ? _place$location : undefined,
      viewport: (_place$viewport = place.viewport) !== null && _place$viewport !== void 0 ? _place$viewport : undefined
    } : undefined,
    name: (_place$displayName2 = place.displayName) !== null && _place$displayName2 !== void 0 ? _place$displayName2 : undefined,
    types: place.types,
    url: (_place$googleMapsURI = place.googleMapsURI) !== null && _place$googleMapsURI !== void 0 ? _place$googleMapsURI : undefined,
    website: (_place$websiteURI = place.websiteURI) !== null && _place$websiteURI !== void 0 ? _place$websiteURI : undefined,
    formatted_phone_number: (_place$nationalPhoneN = place.nationalPhoneNumber) !== null && _place$nationalPhoneN !== void 0 ? _place$nationalPhoneN : undefined,
    international_phone_number: (_place$internationalP = place.internationalPhoneNumber) !== null && _place$internationalP !== void 0 ? _place$internationalP : undefined,
    rating: (_place$rating = place.rating) !== null && _place$rating !== void 0 ? _place$rating : undefined,
    user_ratings_total: (_place$userRatingCoun = place.userRatingCount) !== null && _place$userRatingCoun !== void 0 ? _place$userRatingCoun : undefined,
    utc_offset_minutes: (_place$utcOffsetMinut = place.utcOffsetMinutes) !== null && _place$utcOffsetMinut !== void 0 ? _place$utcOffsetMinut : undefined
  };
}