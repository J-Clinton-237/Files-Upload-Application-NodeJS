import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import { allowTCP, writeLog } from './utils/utils.js';
import { routeRequest } from './Routes/mainRoute.js';

const options = {
    key : fs.readFileSync('./key.pem'),
    cert: fs.readFileSync('./cert.pem')
}

const server = https.createServer(options, async (req, res) => {
    allowTCP(req, res);//Handles CORS preflight
    try {
         routeRequest(req, res);
    } catch (error) {
        console.log('Thats an Error: ', error.message);
    }
});

server.listen(3000, () => {
    writeLog('Server Started at port 3000');
    console.log('server listening at https://localhost:3000/');
});