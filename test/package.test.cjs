const assert = require('node:assert/strict');
const { readdirSync } = require('node:fs');
const { createRequire } = require('node:module');
const { resolve } = require('node:path');
const { test } = require('node:test');
const { pathToFileURL } = require('node:url');

const { PACKAGE_ROOT } = process.env;

test('publishes the built files at the package root', { skip: !PACKAGE_ROOT }, async () => {
  assert.deepEqual(readdirSync(PACKAGE_ROOT).sort(), [
    'AddressAutocomplete.d.ts',
    'AddressAutocomplete.js',
    'AddressAutocompleteResult.d.ts',
    'README.md',
    'index.d.ts',
    'index.js',
    'package.json',
    'places.js',
  ]);

  const requirePackage = createRequire(resolve(PACKAGE_ROOT, 'package.json'));
  const { main, module, types } = requirePackage('mui-address-autocomplete/package.json');
  assert.equal(main, 'index.js');
  assert.equal(module, 'index.js');
  assert.equal(types, 'AddressAutocomplete.d.ts');

  const component = requirePackage('mui-address-autocomplete');
  assert.equal(typeof component, 'function');
  assert.equal(requirePackage('mui-address-autocomplete/index'), component);
  assert.equal(requirePackage('mui-address-autocomplete/dist/index.js'), component);
  assert.equal(requirePackage('mui-address-autocomplete/AddressAutocomplete.js').default, component);
  assert.equal(requirePackage('mui-address-autocomplete/dist/AddressAutocomplete').default, component);
  const { default: esmComponent } = await import(pathToFileURL(resolve(PACKAGE_ROOT, main)).href);
  assert.equal(esmComponent, component);
});
