#!/usr/bin/env node
/**
 * Writes a static HTML file for every route from the SSR bundle, with the
 * page's own title, meta description, canonical, H1, copy, FAQ and JSON-LD in
 * the initial HTML. The client bundle then hydrates the same tree in place.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = resolve(root, 'dist')
const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
const { render, routes } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry.js')).href)

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
const ROOT_DIV = /<div id="root"><\/div>/

function buildPage(route) {
  const { html, head } = render(route)
  if (!SEO_BLOCK.test(template)) throw new Error('index.html is missing the <!--seo:start--> / <!--seo:end--> markers')
  if (!ROOT_DIV.test(template)) throw new Error('index.html is missing the empty <div id="root"></div>')
  return template
    .replace(SEO_BLOCK, () => `<!--seo:start-->\n    ${head}\n    <!--seo:end-->`)
    .replace(ROOT_DIV, () => `<div id="root">${html}</div>`)
}

const pages = new Map()
for (const route of routes) {
  const file = route === '/' ? resolve(dist, 'index.html') : resolve(dist, route.slice(1), 'index.html')
  pages.set(file, buildPage(route))
}
pages.set(resolve(dist, '404.html'), buildPage('/404'))

for (const [file, content] of pages) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content, 'utf8')
}

console.log(`Prerendered ${routes.length} routes plus 404.html`)
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
