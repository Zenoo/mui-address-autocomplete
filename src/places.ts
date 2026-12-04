import { importLibrary, setOptions } from '@googlemaps/js-api-loader';
import type { AddressAutocompleteRequestOptions, AddressAutocompleteValue, PlaceType } from '../dist/AddressAutocomplete.js';

export interface PlaceOption extends PlaceType {
  prediction?: google.maps.places.PlacePrediction;
}

let loaderConfigured = false;

export async function loadPlaces(apiKey?: string): Promise<google.maps.PlacesLibrary> {
  const maps = globalThis.google?.maps;
  if (maps?.importLibrary) {
    return maps.importLibrary('places');
  }
  if (!apiKey) {
    throw new Error('Provide an API key or load the Google Maps JavaScript API before mounting AddressAutocomplete.');
  }
  if (!loaderConfigured) {
    setOptions({ key: apiKey, v: 'weekly' });
    loaderConfigured = true;
  }
  return importLibrary('places');
}

export function getAutocompleteRequest(
  options: AddressAutocompleteRequestOptions,
  input: string,
  sessionToken: google.maps.places.AutocompleteSessionToken,
): google.maps.places.AutocompleteRequest {
  const {
    componentRestrictions, types, offset, bounds, location, radius,
    language, region, locationBias, locationRestriction, ...request
  } = options;
  const country = componentRestrictions?.country;
  const includedRegionCodes = typeof country === 'string' ? [country] : country;
  const circle = location && radius !== undefined ? { center: location, radius } : undefined;

  return {
    ...request,
    input,
    sessionToken,
    inputOffset: request.inputOffset ?? offset,
    includedRegionCodes: request.includedRegionCodes ?? includedRegionCodes,
    includedPrimaryTypes: request.includedPrimaryTypes ?? types,
    language: language ?? undefined,
    region: region?.toLowerCase() === 'uk' ? 'gb' : region ?? undefined,
    locationBias: locationRestriction ? undefined : locationBias ?? bounds ?? circle,
    locationRestriction: locationRestriction ?? undefined,
  };
}

export function toPlaceOption(prediction: google.maps.places.PlacePrediction): PlaceOption {
  const description = prediction.text.toString();
  const mainText = prediction.mainText ?? prediction.text;
  const mainTextString = mainText.toString();
  // Google uses Unicode character offsets. The highlighter uses JavaScript string indices.
  const characters = Array.from(mainTextString);
  const matches = mainText.matches.map(({ startOffset, endOffset }) => ({
    offset: characters.slice(0, startOffset).join('').length,
    length: characters.slice(startOffset, endOffset).join('').length,
  }));
  return {
    prediction,
    description,
    place_id: prediction.placeId,
    structured_formatting: {
      main_text: mainTextString,
      secondary_text: prediction.secondaryText?.toString() ?? '',
      main_text_matched_substrings: matches,
    },
  };
}

const fieldAliases: Readonly<Record<string, readonly string[]>> = {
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
  wheelchair_accessible_entrance: ['accessibilityOptions'],
};

export function getDetailFields(fields: string[]): string[] {
  return [...new Set([
    'addressComponents',
    'formattedAddress',
    ...fields.flatMap((field) => Object.hasOwn(fieldAliases, field) ? fieldAliases[field] : [field]),
  ])];
}

export function toAddressValue(option: PlaceOption, place: google.maps.places.Place): AddressAutocompleteValue {
  const formattedAddress = place.formattedAddress ?? undefined;
  const addressComponents = place.addressComponents?.map((component) => ({
    long_name: component.longText ?? '',
    short_name: component.shortText ?? '',
    types: component.types,
  }));
  const groupedComponents = new Map<string, AddressAutocompleteValue['components'][string]>();
  for (const { long_name, short_name, types } of addressComponents ?? []) {
    for (const type of types) {
      const entries = groupedComponents.get(type) ?? [];
      entries.push({ long_name, short_name });
      groupedComponents.set(type, entries);
    }
  }

  return {
    place,
    place_id: place.id,
    description: option.description,
    structured_formatting: {
      main_text: formattedAddress ?? '',
      secondary_text: place.displayName ?? '',
      main_text_matched_substrings: formattedAddress ? [{ offset: 0, length: formattedAddress.length }] : [],
    },
    components: Object.fromEntries(groupedComponents),
    address_components: addressComponents,
    formatted_address: formattedAddress,
    geometry: place.location || place.viewport ? {
      location: place.location ?? undefined,
      viewport: place.viewport ?? undefined,
    } : undefined,
    name: place.displayName ?? undefined,
    types: place.types,
    url: place.googleMapsURI ?? undefined,
    website: place.websiteURI ?? undefined,
    formatted_phone_number: place.nationalPhoneNumber ?? undefined,
    international_phone_number: place.internationalPhoneNumber ?? undefined,
    rating: place.rating ?? undefined,
    user_ratings_total: place.userRatingCount ?? undefined,
    utc_offset_minutes: place.utcOffsetMinutes ?? undefined,
  };
}
