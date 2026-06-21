console.log(process.version)
// args give me value in cmd  node cli/index.ts --name=John --age=30 console.log(process.argv) outputs the following array: [ 'node', 'cli/index.ts', '--name=John', '--age=30' ]
const args = process.argv.slice(2)
import fs from 'fs'
console.log(args)

const action = args[0] 
const type = args[1]
const module = args[2]

if (action === 'g' && type === 'module') {
const modulepath = `src/models/${module}.ts`
console.log(modulepath)

fs.mkdirSync(modulepath, { recursive: true })
console.log(`${module} module created`)


}