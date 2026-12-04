/// <reference types="google.maps" />

import type { AutocompleteChangeReason, AutocompleteProps, AutocompleteRenderInputParams } from '@mui/material';
import type { ReactNode, SyntheticEvent, JSX } from 'react';


interface MainTextMatchedSubstrings {
  offset: number;
  length: number;
}
interface StructuredFormatting {
  main_text: string;
  secondary_text: string;
  main_text_matched_substrings: readonly MainTextMatchedSubstrings[];
}

export interface PlaceType {
  description: string;
  structured_formatting: StructuredFormatting;
  place_id?: string;
}

export interface AddressAutocompleteResultComponent {
  long_name: string;
  short_name: string;
}

export interface AddressAutocompleteValue extends PlaceType, Pick<google.maps.places.PlaceResult,
  'address_components' | 'formatted_address' | 'geometry' | 'name' | 'types' | 'url' | 'website'
  | 'formatted_phone_number' | 'international_phone_number' | 'rating' | 'user_ratings_total' | 'utc_offset_minutes'
> {
  components: Record<string, AddressAutocompleteResultComponent[]>;
  place?: google.maps.places.Place;
}

export interface AddressAutocompleteRequestOptions extends Omit<google.maps.places.AutocompleteRequest,
  'input' | 'sessionToken' | 'language' | 'region' | 'locationBias' | 'locationRestriction'
> {
  language?: string | null;
  region?: string | null;
  locationBias?: google.maps.places.LocationBias | null;
  locationRestriction?: google.maps.places.LocationRestriction | null;
  componentRestrictions?: { country?: string | string[] };
  types?: string[];
  offset?: number;
  bounds?: google.maps.LatLngBounds | google.maps.LatLngBoundsLiteral;
  location?: google.maps.LatLng;
  radius?: number;
  sessionToken?: google.maps.places.AutocompleteSessionToken;
}

export interface AddressAutocompleteProps extends Omit<
  AutocompleteProps<PlaceType, false, boolean, false>, 'options' | 'renderInput' | 'onChange' | 'value'
> {
  apiKey?: string;
  fields?: string[];
  label: string;
  renderInput?: (params: AutocompleteRenderInputParams) => ReactNode;
  onChange: (
    event: SyntheticEvent<Element, Event>,
    value: AddressAutocompleteValue | null,
    reason: AutocompleteChangeReason
  ) => void;
  value: AddressAutocompleteValue | null;
  requestOptions?: AddressAutocompleteRequestOptions;
}

/**
 *
 * Demo:
 *
 * - [AddressAutocomplete](https://github.com/Zenoo/mui-address-autocomplete#usage)
 *
 * MUI's Autocmplete props:
 *
 * - [Autocomplete API](https://mui.com/api/autocomplete/)
 */
declare const AddressAutocomplete: (props: AddressAutocompleteProps) => JSX.Element;

export default AddressAutocomplete;
