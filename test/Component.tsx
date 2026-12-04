import React from 'react';
import type { AddressAutocompleteValue } from '../dist/AddressAutocomplete.js';
import AddressAutocomplete from '../src/AddressAutocomplete.js';

declare const __DEMO_API_KEY__: string;

const Component = () => {
  const [value, setValue] = React.useState<AddressAutocompleteValue | null>(null);

  console.log(value);

  const changeValue = (
    _: React.SyntheticEvent<Element, Event>,
    newValue: AddressAutocompleteValue | null
  ) => {
    setValue(newValue);
  };

  return (
    <AddressAutocomplete
      apiKey={__DEMO_API_KEY__}
      fields={[]}
      label="Test"
      onChange={changeValue}
      value={value}
    />
  );
};

export default Component;
