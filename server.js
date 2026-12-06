import http from 'node:http'
import path, { dirname, join } from 'node:path'
import { pipeline } from 'node:stream/promises'
import fs from 'node:fs'
import { allowTCP } from './utils/utils.js'
import { routeRequest } from './Routes/mainRoute.js'




const server = http.createServer(async (req, res) => {
    allowTCP(req, res);//Handles CORS preflight
    routeRequest(req, res);
})

server.listen(3000, () => {
    console.log('server listening at http://localhost:3000/');
})