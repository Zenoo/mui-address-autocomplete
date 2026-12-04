import LocationOn from '@mui/icons-material/LocationOn';
import { Autocomplete, Box, Paper, TextField, Typography } from '@mui/material';
import type { AutocompleteChangeReason, AutocompleteInputChangeReason, PaperProps } from '@mui/material';
import parse from 'autosuggest-highlight/parse';
import throttle from 'lodash.throttle';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { AddressAutocompleteProps, AddressAutocompleteValue, PlaceType } from '../dist/AddressAutocomplete.js';
import { getAutocompleteRequest, getDetailFields, loadPlaces, toAddressValue, toPlaceOption } from './places.js';
import type { PlaceOption } from './places.js';

const defaultFields: string[] = [];
const defaultRequestOptions = {};

const SuggestionPaper = React.forwardRef<HTMLDivElement, PaperProps>(({ children, ...props }, ref) => (
  <Paper {...props} ref={ref}>
    {children}
    <Typography sx={{ px: 1.5, py: 0.75, textAlign: 'right' }}>Google Maps</Typography>
  </Paper>
));
SuggestionPaper.displayName = 'SuggestionPaper';

const getOptionLabel = (option: PlaceType) => option.description;
const getOptionKey = (option: PlaceType) => option.place_id ?? option.description;
const isOptionEqualToValue = (option: PlaceType, value: PlaceType) => (
  option === value || (option.place_id !== undefined && option.place_id === value.place_id)
);
const filterOptions = (options: PlaceType[]) => options;

const renderOption = (
  { key, ...props }: React.HTMLAttributes<HTMLLIElement> & { key: React.Key },
  option: PlaceType,
) => {
  const { main_text: mainText, secondary_text: secondaryText, main_text_matched_substrings: matches } = option.structured_formatting;
  const parts = parse(mainText, matches.map(({ offset, length }) => [offset, offset + length]));
  let textOffset = 0;

  return (
    <Box component="li" key={key} {...props}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}>
        <LocationOn />
        <Box>
          {parts.map(({ text, highlight }) => {
            const offset = textOffset;
            textOffset += text.length;
            return <span key={offset} style={{ fontWeight: highlight ? 700 : 400 }}>{text}</span>;
          })}
          <Typography variant="body2">{secondaryText}</Typography>
        </Box>
      </Box>
    </Box>
  );
};

const AddressAutocomplete = ({
  apiKey,
  fields = defaultFields,
  label,
  onChange,
  onInputChange,
  value,
  requestOptions = defaultRequestOptions,
  renderInput,
  slots,
  ...rest
}: AddressAutocompleteProps) => {
  const [addressOptions, setAddressOptions] = useState<PlaceOption[]>([]);
  const [addressValue, setAddressValue] = useState<AddressAutocompleteValue | null>(value);
  const [input, setInput] = useState('');
  const [places, setPlaces] = useState<google.maps.PlacesLibrary | null>(null);
  const session = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const selectionVersion = useRef(0);

  useEffect(() => {
    setAddressValue(value);
    return () => { selectionVersion.current += 1; };
  }, [value]);

  useEffect(() => {
    let active = true;
    setPlaces(null);
    loadPlaces(apiKey).then(
      (library) => { if (active) setPlaces(library); },
      (error) => { if (active) console.error(error); },
    );
    return () => { active = false; };
  }, [apiKey]);

  const fetchSuggestions = useMemo(() => throttle((
    autocomplete: typeof google.maps.places.AutocompleteSuggestion,
    request: google.maps.places.AutocompleteRequest,
    receive: (options: PlaceOption[]) => void,
    reportError: (error: unknown) => void,
  ) => {
    autocomplete.fetchAutocompleteSuggestions(request).then(({ suggestions }) => {
      receive(suggestions.flatMap(({ placePrediction }) => placePrediction ? [toPlaceOption(placePrediction)] : []));
    }).catch(reportError);
  }, 200), []);

  useEffect(() => () => fetchSuggestions.cancel(), [fetchSuggestions]);

  useEffect(() => {
    if (!places || !input.trim()) {
      fetchSuggestions.cancel();
      setAddressOptions([]);
      return undefined;
    }

    let active = true;
    session.current ??= requestOptions.sessionToken ?? new places.AutocompleteSessionToken();
    const request = getAutocompleteRequest(requestOptions, input, session.current);
    fetchSuggestions(places.AutocompleteSuggestion, request, (options) => {
      if (active) setAddressOptions(options);
    }, (error) => {
      if (active) {
        setAddressOptions([]);
        console.error(error);
      }
    });
    return () => { active = false; };
  }, [fetchSuggestions, input, places, requestOptions]);

  const selectAddress = async (
    event: React.SyntheticEvent,
    option: PlaceOption | null,
    reason: AutocompleteChangeReason,
  ) => {
    const version = ++selectionVersion.current;
    session.current = null;
    setInput('');
    if (!option) {
      setAddressValue(null);
      onChange(event, null, reason);
      return;
    }
    if (!places || !option.place_id) return;

    try {
      // toPlace() carries the prediction's session token into its first details request.
      const place = option.prediction?.toPlace() ?? new places.Place({ id: option.place_id });
      await place.fetchFields({ fields: getDetailFields(fields) });
      if (version === selectionVersion.current) {
        const address = toAddressValue(option, place);
        setAddressValue(address);
        onChange(event, address, reason);
      }
    } catch (error) {
      if (version === selectionVersion.current) console.error(error);
    }
  };

  const searchAddress = (event: React.SyntheticEvent, text: string, reason: AutocompleteInputChangeReason) => {
    if (reason === 'input') {
      selectionVersion.current += 1;
      setInput(text);
    } else {
      setInput('');
    }
    if (!text.trim() || reason === 'blur') session.current = null;
    onInputChange?.(event, text, reason);
  };

  const options = addressValue
    ? [addressValue, ...addressOptions.filter((option) => !isOptionEqualToValue(option, addressValue))]
    : addressOptions;

  return (
    <Autocomplete<PlaceType, false, boolean, false>
      autoComplete
      filterOptions={filterOptions}
      filterSelectedOptions
      fullWidth
      getOptionKey={getOptionKey}
      getOptionLabel={getOptionLabel}
      includeInputInList
      isOptionEqualToValue={isOptionEqualToValue}
      onChange={selectAddress}
      onInputChange={searchAddress}
      options={options}
      renderInput={renderInput ?? ((params) => <TextField {...params} fullWidth label={label} />)}
      renderOption={renderOption}
      slots={{ paper: SuggestionPaper, ...slots }}
      value={addressValue}
      {...rest}
    />
  );
};

export default AddressAutocomplete;
