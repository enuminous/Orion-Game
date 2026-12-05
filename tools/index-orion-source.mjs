// Optional builder-only inventory; never fetches or executes archived content.
import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const lock=JSON.parse(readFileSync(new URL("../archive/source-lock.json",import.meta.url),"utf8"));
const [, ,checkout,output]=process.argv;
if(!checkout||!output){console.error("Usage: node tools/index-orion-source.mjs /path/to/The-ORION-Project /outside-game/full-inventory.json");process.exit(2)}
const git=(args)=>execFileSync("git",["-C",checkout,...args],{encoding:"utf8",maxBuffer:32*1024*1024});
const commit=git(["rev-parse",lock.commit+"^{commit}"]).trim();
if(commit!==lock.commit)throw Error("Unexpected source commit");
const raw=git(["ls-tree","-r","-l","-z",commit]);
const files=raw.split("\0").filter(Boolean).map(entry=>{
 const tab=entry.indexOf("\t");if(tab<0)throw Error("Invalid tree entry");
 const [mode,type,blob,size]=entry.slice(0,tab).trim().split(/\s+/);
 return {path:entry.slice(tab+1),mode,type,blob,bytes:size==="-"?null:Number(size)};
}).filter(x=>x.type==="blob");
const totals={trackedFiles:files.length,uniqueBlobs:new Set(files.map(x=>x.blob)).size,trackedBytes:files.reduce((n,x)=>n+(x.bytes??0),0)};
for(const k of Object.keys(totals))if(totals[k]!==lock[k])throw Error("Pinned inventory mismatch: "+k);
writeFileSync(output,JSON.stringify({repository:lock.repository,commit,...totals,files},null,2)+"\n",{flag:"wx"});
console.log(JSON.stringify(totals));
