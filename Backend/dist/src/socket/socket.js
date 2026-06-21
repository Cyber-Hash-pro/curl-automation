"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const socket_io_1 = require("socket.io");
const socketserver = (httpserver) => {
    const io = new socket_io_1.Server(httpserver);
    io.on('connection', (socket) => {
        console.log('socket connected', socket.id);
    });
};
exports.default = socketserver;
