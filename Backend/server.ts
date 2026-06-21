import { createServer } from 'http'
import app from './src/index.js'
import socketserver from './src/socket/socket.js'

const httpserver = createServer(app)

socketserver(httpserver)

httpserver.listen(3000, () => {
  console.log('server run 3000')
})

// npx tsx cli/index.ts g module chat