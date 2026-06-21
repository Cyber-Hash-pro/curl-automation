"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const setuprepo = (0, express_1.Router)();
setuprepo.get('/', (_req, res) => {
    res.json({ ok: true, message: 'setup repo route ready' });
});
exports.default = setuprepo;
