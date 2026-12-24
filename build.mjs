// Writes a small page for every address the site ever had. Each one sends the browser on to the new site.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const NEW = 'https://joshsmithxrm.github.io/power-platform-developer-suite/';
const OLD_BASE = '/ppds-docs/';
const here = import.meta.dirname;
const out = join(here, 'build');
const { same, moved } = JSON.parse(readFileSync(join(here, 'routes.json'), 'utf8'));

const page = (target, script) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>This page has moved | Power Platform Developer Suite</title>
<link rel="canonical" href="${target}">
<link rel="icon" href="${OLD_BASE}img/ppds-favicon.svg">
<script>${script}</script>
<noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
</head>
<body>
<p>The PPDS documentation has moved: <a href="${target}">${target}</a></p>
</body>
</html>
`;

// A target with a heading of its own keeps it. Otherwise the heading of the old link goes along.
const forward = (target) => {
  const [path, heading] = target.split('#');
  return `location.replace(${JSON.stringify(NEW + path)} + location.search + ${heading ? JSON.stringify('#' + heading) : 'location.hash'});`;
};

rmSync(out, { recursive: true, force: true });
const write = (file, text) => {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), text);
};
for (const [route, target] of [...same.map((r) => [r, r === 'index' ? '' : r]), ...Object.entries(moved)]) {
  write(`${route}.html`, page(NEW + target, forward(target)));
}
// An address that is not in the list, such as one with a slash at its end, keeps its path.
write('404.html', page(NEW, `location.replace(${JSON.stringify(NEW)} + location.pathname.replace(/^\\/ppds-docs\\/?/, '').replace(/\\/$/, '') + location.search + location.hash);`));
cpSync(join(here, 'static'), out, { recursive: true });
cpSync(join(here, 'feeds'), join(out, 'blog'), { recursive: true });
console.log(`${same.length + Object.keys(moved).length} addresses forward to ${NEW}`);
