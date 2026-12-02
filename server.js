import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import webpack from 'webpack';
import config from './webpack.config.cjs';

const root = resolve('dist');
const compiler = webpack({ ...config, mode: 'development' });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + path);
    if (file !== root && !file.startsWith(root + sep)) {
      response.writeHead(403).end();
      return;
    }
    if (!extname(file)) file = resolve(root, 'index.html');
    if (!(await stat(file)).isFile()) { response.writeHead(404).end(); return; }
    const content = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    response.end(content);
  } catch {
    response.writeHead(404).end();
  }
});
const watcher = compiler.watch({}, (error, stats) => {
  if (error || stats.hasErrors()) {
    console.error(error || stats.toString({ all: false, errors: true }));
    if (!server.listening) watcher.close(() => { process.exitCode = 1; });
    return;
  }
  if (stats.hasWarnings()) console.warn(stats.toString({ all: false, warnings: true }));
  if (!server.listening) server.listen(Number(process.env.PORT || 3000), 'localhost', () => {
    console.log('Espazzio is running at http://localhost:' + server.address().port);
  });
});
