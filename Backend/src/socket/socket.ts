import { Server } from 'socket.io'
import type { Server as HttpServer } from 'http'

const socketserver = (httpserver: HttpServer) => {
  const io = new Server(httpserver)

  io.on('connection', (socket) => {
    console.log('socket connected', socket.id)
  })
}

export default socketserver