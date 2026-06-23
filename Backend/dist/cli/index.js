"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// args give me value in cmd  node cli/index.ts --name=John --age=30 console.log(process.argv) outputs the following array: [ 'node', 'cli/index.ts', '--name=John', '--age=30' ]
const args = process.argv.slice(2);
const module_command_1 = __importDefault(require("./commands/module.command"));
console.log(process.argv);
const action = args[0];
const type = args[1];
const module = args[2];
if (action === 'g' && type === 'module') {
    (0, module_command_1.default)(module);
}
