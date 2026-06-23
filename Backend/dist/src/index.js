"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const github_strategy_js_1 = __importDefault(require("./config/github.strategy.js"));
const setuprep_routes_js_1 = __importDefault(require("./routes/setuprep.routes.js"));
const authgithub_routes_1 = __importDefault(require("./routes/authgithub.routes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(github_strategy_js_1.default.initialize());
app.use('/api/setuprepo', setuprep_routes_js_1.default);
app.use('/api/authgithub', authgithub_routes_1.default);
exports.default = app;
// npx tsx cli/index.ts g module chat
