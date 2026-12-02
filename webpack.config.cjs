const path = require('node:path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './app.js',
  output: { path: path.resolve(__dirname, 'dist'), publicPath: '/', clean: true },
  module: { rules: [{ test: /\.css$/, use: ['style-loader', 'css-loader'] }, { test: /\.jpg$/, type: 'asset/resource' }] },
  plugins: [new HtmlWebpackPlugin({ template: './index.html' })],
  performance: { hints: false }
};