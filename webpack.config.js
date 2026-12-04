/* eslint-disable prefer-named-capture-group */
const path = require('path');
const webpack = require('webpack');
const dotenv = require('dotenv');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (env, argv) => {
  const dev = argv.mode === 'development';
  const { parsed } = dotenv.config({ path: path.resolve(__dirname, '.env') });
  const apiKey = parsed?.API_KEY ?? process.env.API_KEY ?? '';

  const plugins = [
    new HtmlWebpackPlugin(),
    new webpack.DefinePlugin({
      __DEMO_API_KEY__: JSON.stringify(apiKey)
    })
  ];

  return {
    entry: './test/index.tsx',
    devtool: dev ? 'source-map' : false,
    module: {
      rules: [
        {
          test: /\.(js|jsx|ts|tsx)$/,
          exclude: /(node_modules|bower_components)/,
          loader: 'babel-loader'
        }
      ]
    },
    resolve: {
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
      extensionAlias: { '.js': ['.js', '.ts', '.tsx'] }
    },
    output: {
      path: path.resolve(__dirname, 'dist2/'),
      filename: 'bundle.js'
    },
    devServer: {
      port: 3000,
    },
    plugins
  };
};
