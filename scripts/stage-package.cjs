const { copyFileSync, mkdirSync, rmSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

const {
  name, version, description, repository, bugs, homepage, keywords, author, license,
  dependencies, peerDependencies, publishConfig,
} = require('../package.json');
const root = resolve(__dirname, '..');
const staging = resolve(root, 'build/package');
const files = [
  'AddressAutocomplete.d.ts',
  'AddressAutocomplete.js',
  'AddressAutocompleteResult.d.ts',
  'index.d.ts',
  'index.js',
  'places.js',
];

const exportsMap = {
  '.': { types: './AddressAutocomplete.d.ts', default: './index.js' },
  './dist/*': './*',
  './*': './*',
};
for (const file of ['AddressAutocomplete.js', 'AddressAutocompleteResult.d.ts', 'index.js', 'places.js']) {
  const entry = file.replace(/(?:\.d\.ts|\.js)$/, '');
  exportsMap[`./${entry}`] = `./${file}`;
  exportsMap[`./dist/${entry}`] = `./${file}`;
}

const manifest = {
  name,
  version,
  description,
  main: 'index.js',
  module: 'index.js',
  types: 'AddressAutocomplete.d.ts',
  exports: exportsMap,
  typesVersions: { '*': { 'dist/*': ['*'] } },
  repository,
  bugs,
  homepage,
  keywords,
  author,
  license,
  dependencies,
  peerDependencies,
  files,
  publishConfig,
};

rmSync(staging, { recursive: true, force: true });
mkdirSync(staging, { recursive: true });
copyFileSync(resolve(root, 'README.md'), resolve(staging, 'README.md'));
for (const file of files) {
  copyFileSync(resolve(root, 'dist', file), resolve(staging, file));
}
writeFileSync(resolve(staging, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
