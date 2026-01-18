const path = require('path');
const webpack = require('webpack');
module.exports = {
  mode: 'development',
  entry: './src/assets/js/main.js',
  output: {
    filename: 'bundle.js',
    path: path.join(__dirname, 'public/assets/js'),
  },
  devtool: 'source-map',
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader',
        options: {
          esModule: true,
        },
      },
      {
        test: /\.scss$/,
        use: ['vue-style-loader', 'css-loader', 'sass-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['*', '.ts', '.vue', '.json', 'scss', '.js'],
    alias: {
      vue$: 'vue/dist/vue.esm-browser.js',
    },
  },
  plugins: [
  ],
};
