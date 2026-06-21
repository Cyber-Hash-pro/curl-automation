// args give me value in cmd  node cli/index.ts --name=John --age=30 console.log(process.argv) outputs the following array: [ 'node', 'cli/index.ts', '--name=John', '--age=30' ]
const args = process.argv.slice(2)
import generateModule  from './commands/module.command'
console.log(process.argv)

const action = args[0] 
const type = args[1]
const module = args[2]

if (action === 'g' && type === 'module') {
    generateModule(module)

}