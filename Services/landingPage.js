import fs from 'node:fs'
import { dirname, join } from 'node:path';
import { Mime } from 'mime';
import { writeLog } from '../utils/utils.js';
const landingPage = './static/landingPage.html';


let mime = new Mime;
export function deliverLandingPage(req, res) {
    fs.readFile(landingPage, 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(400, 'Couldn\'t load page correctly.').end('Couldn\'t load');
            writeLog(`There was an error serving logging page to user: ${err.message}`);
            console.log(err);
            return;
        } else {
            // Send html contents to font end.
            res.writeHead(200, { 'Content-Type': mime.getExtension(landingPage) }).end(data);
            writeLog(`${req.headers['user-agent']} just requested for the Landing Page`);
            return;
        }
    })
}

// Temporary location
export function serveFiles(req, res, extname){
    // Without a session
    let sessionValid = undefined;
    // default objects like icons static pics etc
    if(!sessionValid){
        
        if(req.url=='static/favicon.ico'){
            res.end('');
        }
        fs.readFile(join('.','static',req.url),(err, data)=>{
            if(err){
                console.log('error fetching file:', err.message);
                writeLog('Error fetching file')
                return;
            } else{
                res.writeHead(200,{'Content-Type':mime.getExtension(req.url)}).end(data)
                return;
            }
        });
        return;
    }
}

