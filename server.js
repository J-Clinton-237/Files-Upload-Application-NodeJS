import http from 'node:http';
import { allowTCP, writeLog } from './utils/utils.js';
import { routeRequest } from './Routes/mainRoute.js';

const server = http.createServer(async (req, res) => {
    allowTCP(req, res);//Handles CORS preflight
    try {
         routeRequest(req, res);
    } catch (error) {
        console.log('Thats an Error: ', error.message);
    }
   
})

server.listen(3000, () => {
    writeLog('Server Started at port 3000');
    console.log('server listening at http://localhost:3000/');
})