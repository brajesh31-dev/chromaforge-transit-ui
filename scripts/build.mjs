import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { components } from './catalog.mjs';
const out=new URL('../dist/',import.meta.url), source=new URL('../',import.meta.url);
let sha=process.env.SOURCE_SHA??process.env.GITHUB_SHA??'';
if(!sha){try{sha=execFileSync('git',['rev-parse','HEAD'],{cwd:source,stdio:['ignore','pipe','ignore']}).toString().trim();}catch{sha='working-tree';}}
if(sha!=='working-tree'&&!/^[a-f0-9]{40}$/.test(sha))throw Error('Expected a full exact commit SHA');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
const {version}=JSON.parse(await readFile(new URL('package.json',source),'utf8'));
const assets=['examples/','CODE_OF_CONDUCT.md','AUTHORS.md','MAINTAINERS.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md','QUICKSTART.md','index.html','chromaforge-transit-ui.js','custom-elements.json','llms.txt','llm.txt','LICENSE','NOTICE','README.md','docs/','gallery.css','SUPPORT.md','SECURITY.md','CONTRIBUTING.md','CHANGELOG.md',...components.flatMap(s=>[s+'/index.html',s+'/'+s+'.js',s+'/README.md',s+'/LICENSE'])];
for(const path of assets) await cp(new URL(path,source),new URL(path,out),{recursive:true});
await writeFile(new URL('version.json',out),JSON.stringify({sha,version,components},null,2)+'\n');
await writeFile(new URL('.nojekyll',out),'');
console.log(assets.length+' routes/files assembled on '+sha);
