"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const index_js_1 = __importDefault(require("./src/index.js"));
const socket_js_1 = __importDefault(require("./src/socket/socket.js"));
const httpserver = (0, http_1.createServer)(index_js_1.default);
(0, socket_js_1.default)(httpserver);
httpserver.listen(3000, () => {
    console.log('server run 3000');
});
// npx tsx cli/index.ts g module chat
