import fs from 'node:fs'
import { dirname } from 'node:path';
import { Mime } from 'mime';
import { writeLog } from '../utils/utils.js';


let mime = new Mime;
export function deliverLandingPage(req, res) {
    fs.readFile('./static/index.html', 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(400, 'Couldn\'t load page correctly.').end('Couldn\'t load');
            writeLog(`There was an error serving logging page to user: ${err.message}`)
            console.log(err);
        } else {
            // Send html contents to font end.
            res.writeHead(200, { 'Content-Type': mime.getExtension('./static/index.html') }).end(data)
            writeLog(`${req.headers['user-agent']} just requested for the Landing Page`)
        }
    })
}


