import {build} from '/Users/masha/Developer/shapeshift-nov30/node_modules/esbuild/lib/main.js'
import fs from 'node:fs'
const root='/Users/masha/Developer/shapeshift-nov30/packages/swap-widget'
const peers=Object.keys(JSON.parse(fs.readFileSync(root+'/package.json')).peerDependenciesMeta)
const result=await build({entryPoints:[root+'/dist/index.js'],bundle:true,write:false,platform:'browser',logLevel:'silent',plugins:[{name:'consumer-without-optional-peers',setup(b){b.onResolve({filter:/.*/},a=>{if(a.kind==='entry-point'||a.path.startsWith('.'))return;const absent=peers.find(p=>a.path===p||a.path.startsWith(p+'/'));return absent?{errors:[{text:`Optional peer is absent: ${a.path}`}]}:{path:a.path,external:true}})}}]}).then(()=>({unexpectedSuccess:true}),e=>({errors:e.errors.map(x=>x.text)}))
console.log('Published-entry bundle consumer simulation: only optional peers absent; other dependencies external.');console.log(JSON.stringify(result,null,2));if(result.unexpectedSuccess)process.exitCode=1
