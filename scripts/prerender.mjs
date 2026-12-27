import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App.tsx';

// Ship a complete, readable snapshot. The client mounts the interactive version.
const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error('Missing portfolio root');
const markup = renderToStaticMarkup(createElement(App));
await writeFile(file, html.replace(root, () => `<div id="root">${markup}</div>`));
