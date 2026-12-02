import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const root = dirname(fileURLToPath(import.meta.url));

export default {
  entry: './src/index.js',
  output: { path: resolve(root, 'dist'), publicPath: '/', clean: true },
  module: { rules: [{ test: /\.css$/, use: ['style-loader', 'css-loader'] }, { test: /\.jpg$/, type: 'asset/resource' }] },
  plugins: [new HtmlWebpackPlugin({ template: './public/index.html' })],
  performance: { hints: false }
};
