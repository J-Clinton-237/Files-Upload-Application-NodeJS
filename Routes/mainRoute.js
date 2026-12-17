import fs from 'node:fs';
import { join, extname } from 'node:path';
import { defaultPage } from '../Controllers/index.js';
import { upload } from '../Controllers/upload.js';
import { files } from '../Controllers/fileEndpoints.js';
import { writeLog } from '../utils/utils.js';
import { Mime } from 'mime';
import { login } from '../Controllers/authController.js';
import { requestParser } from '../MiddleWare/Inpect.js';
import { requestSessionValidation } from '../MiddleWare/sessionMiddleware.js';

let mime = new Mime;
let MIMES = {
    'audio/mpeg': '.mp3',
    'video/mp4': '.mp4'
};
let folder = './Uploads';

export async function routeRequest(req, res) {
    let extension = extname(req.url);
    //requestParser(req, res);
    //requestSessionValidation(req,res);
    if (!extension) {
         // What happens if extension is undefined (e.g Requesting For A Service)

        if (req.url === '/' && req.method === 'GET') {  
            // Landing Page Route
            defaultPage(req, res);
        } else if (req.url === '/upload' && req.method === 'POST') {  
            //Upload Route ('Still workin on it ...')
            try {
                upload(req, res);
            } catch (error) {
                console.error(error);
            }
        }else if(req.url=='/login' && req.method=='POST'){
            login(req, res);
        }
         else { // Undefined Requests
            console.log(req.url);
            fs.readFile('./static/404.html', 'utf-8', (err, data) => {
                    if (err) {
                        res.writeHead(400, 'Couldn\'t load page correctly.').end('Couldn\'t load');
                        writeLog(`There was an error serving 404 page to the user: ${err.message}`)
                        console.log(err);
                    } else {
                        // Send html contents to font end.
                        res.writeHead(200, { 'Content-Type': mime.getExtension('./static/404.html') }).end(data)
                        writeLog(`${req.headers['user-agent']} got a 404 page, due to a ${req.url}request.`)
                    }
                })
        }
    } else {
        // What happens if extension has a value (Requesting for a file
        files(req, res);
    }

}