import assert from 'node:assert/strict'
import {existsSync,writeFileSync,readFileSync,readdirSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {pages} from '../src/data/routes.js'
import {products,features,solutions,productPath} from '../src/data/content.js'
const paths=new Set(pages.map(p=>p.path));assert.equal(paths.size,pages.length,'Duplicate routes')
for(const p of products){assert(paths.has(p.slug));for(const f of features[p.id]){assert(paths.has(productPath(p,f.slug)));assert(f.points.length);assert(f.title&&f.description)}for(const s of solutions[p.id])assert(paths.has(productPath(p,s.slug)))}
function walk(dir){for(const d of readdirSync(dir,{withFileTypes:true})){const path=resolve(dir,d.name);if(d.isDirectory())walk(path);else if(/\.(vue|js)$/.test(d.name)){const text=readFileSync(path,'utf8');for(const m of text.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g))assert(existsSync(resolve(dirname(path),m[1])),`Missing import ${m[1]} in ${path}`);for(const m of text.matchAll(/\bto="(\/[^"{}\s]*)"/g))assert(paths.has(m[1]),`Unknown static route ${m[1]} in ${path}`)}}}
walk('src')
const base='https://veyogo.com';writeFileSync('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p=>!p.noindex).map(p=>`  <url><loc>${base}${p.path==='/'?'/':p.path+'/'}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('ROUTES.md','# Route manifest\n\n'+pages.map(p=>`- \`${p.path}\` — ${p.title} (${p.kind})`).join('\n')+'\n- `/:pathMatch(.*)*` — 404\n')
console.log(`${pages.length} unique routes + 404; feature and solution records, relative imports and static RouterLinks checked.`)
console.log(Object.fromEntries(products.map(p=>[p.id,{features:features[p.id].length,solutions:solutions[p.id].length}])))
