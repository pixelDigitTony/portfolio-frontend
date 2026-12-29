// The same components provide a readable page if JavaScript is disabled or the bundle fails.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { createElement as element } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
try {
  const { Content } = await vite.ssrLoadModule('/src/components/orbit/Content.tsx');
  const { Header } = await vite.ssrLoadModule('/src/components/orbit/Navigation.tsx');
  const { fallbackProjects, fallbackRateCard } = await vite.ssrLoadModule('/src/components/horizon/data.ts');
  const snapshot = (data) => ({ state: 'ready', data });
  const body = renderToStaticMarkup(
    element(
      'div',
      { className: 'orbit orbit-static' },
      element(Header),
      element(Content, { projects: snapshot(fallbackProjects), pricing: snapshot(fallbackRateCard) }),
      element('p', { className: 'static-note' }, 'Saved portfolio summary and dated prices.'),
    ),
  );
  const portrait = (await readdir('dist/assets')).find((name) => name.startsWith('anthony-uy-portrait-'));
  if (!portrait) throw Error('Missing portrait in client build');
  const html = await readFile('dist/index.html', 'utf8');
  const content = body.replace('/src/assets/anthony-uy-portrait.jpg', '/assets/' + portrait);
  if (!html.includes('<div id="root"></div>') || content.includes('/src/assets/'))
    throw Error('Invalid portfolio shell');
  await writeFile(
    'dist/index.html',
    html.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'),
  );
} finally {
  await vite.close();
}
