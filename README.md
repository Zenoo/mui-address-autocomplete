# MUI Address Autocomplete

![GitHub package.json dependency version (prod)](https://img.shields.io/github/package-json/dependency-version/zenoo/mui-address-autocomplete/@mui/material)
![GitHub package.json dependency version (prod)](https://img.shields.io/github/package-json/dependency-version/zenoo/mui-address-autocomplete/react)

A simple, straight-forward address autocomplete component for MUI.

## Demo

![](https://i.imgur.com/xT77nFw.png)

## Installation
```
npm i mui-address-autocomplete @mui/material@^9.6.0 @emotion/react @emotion/styled
```

Use React and React DOM 18 or 19. Enable Maps JavaScript API and Places API (New) in your Google Cloud project.

## Development

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
pnpm test:unit
pnpm test
```

`pnpm test` serves the demo at `http://localhost:3000`. Set `API_KEY=your-google-maps-browser-key` in the project-root `.env` file before starting the server. Restart the server after changing the key. Use a browser key restricted to the demo's origin.

### Publishing

Merging a Release Please PR triggers a build and npm publication from the release tag. In the npm package settings, register the GitHub Actions trusted publisher for owner `Zenoo`, repository `mui-address-autocomplete`, and workflow `release-please.yml`. Allow `npm publish` and leave the environment field empty. See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).

## Props
```ts
interface AddressAutocompleteProps extends AutocompleteProps {
  apiKey?: string;
  fields?: string[];
  label: string;
  renderInput?: (params: AutocompleteRenderInputParams) => React.ReactNode;
  onChange: (
    event: React.SyntheticEvent<Element, Event>,
    value: AddressAutocompleteValue | null,
    reason: AutocompleteChangeReason
  ) => void;
  value: AddressAutocompleteValue | null;
  requestOptions?: AddressAutocompleteRequestOptions;
}
```

## Usage

```jsx
import AddressAutocomplete from 'mui-address-autocomplete';

<AddressAutocomplete
  apiKey="googlePlacesApiKeyHere"
  label="Address"
  fields={['geometry']}
  onChange={(_, value) => {
    console.log(value);
  }}
/>
```

The component forwards MUI's [Autocomplete props](https://mui.com/material-ui/api/autocomplete/), and manages options and selection for you. Custom `renderInput` functions receive the MUI v9 parameters, including `slotProps`.

`requestOptions` accepts [Places autocomplete request options](https://developers.google.com/maps/documentation/javascript/reference/autocomplete-data#AutocompleteRequest), such as `includedRegionCodes`, `includedPrimaryTypes`, and `locationRestriction`. Existing `componentRestrictions.country`, `types`, `offset`, and location-bias options are translated. Use primary types supported by Places API (New). The component generates a session token unless you supply one.

## Result type

`onChange` receives the selected address or `null` after clearing it. The selected value includes `place_id`, `description`, `formatted_address`, and `address_components`. Address components are also grouped by type for convenient access.

```ts
value?.components.street_number?.[0]?.long_name
```

The component always requests address components and the formatted address. Add [Place fields](https://developers.google.com/maps/documentation/javascript/reference/place#Place) through `fields` and read the results from `value.place`. Common legacy fields such as `geometry` and `name` remain available when requested. Use `value.place` for details such as reviews, photos, and opening hours.

## More examples

### Default value

```jsx
const [value, setValue] = useState<AddressAutocompleteValue | null>({
  place_id: "ChIJD7fiBh9u5kcRYJSMaMOCCwQ",
  description: "Paris, France",
  components: {},
  structured_formatting: {
    main_text: "Paris",
    secondary_text: "France",
    main_text_matched_substrings: []
  }
});

return (
  <AddressAutocomplete
    apiKey="googlePlacesApiKeyHere"
    label="Address"
    onChange={(_, value) => {
      setValue(value);
    }}
    value={value}
  />
);
```

## Release package

To preview the npm tarball used by Release Please:

```sh
pnpm run stage-package
npm pack ./build/package --dry-run
```

The build writes to `dist/`. The release workflow checks that the npm tarball
contains the compiled JavaScript, declarations, README, and manifest at its root.
