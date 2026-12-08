import fs from 'node:fs';
import { join, extname } from 'node:path';
import { defaultPage } from '../Controllers/index.js';
import { upload } from '../Controllers/upload.js';


let MIMES = {
    'audio/mpeg': '.mp3',
    'video/mp4': '.mp4'
};
let folder = './Uploads';

export async function routeRequest(req, res) {
    let extension = extname(req.url);
    if (!extension) {
         // What happens if extension is undefined (Requesting For A Service)

        if (req.url === '/' && req.method === 'GET') {  // Landing Page Route
            defaultPage(req, res);
        } else if (req.url === '/upload' && req.method === 'POST') {  //Upload Route
            try {
                upload(req, res);
            } catch (error) {
                
                console.error(error);
                fs.unlink(join(folder, 'FirstTry.mp4'), (err) => {
                    if (err) {
                        console.log('error amidst cleaning:', err)
                    }
                })
                res.end('Unsuccessful');
            }
        } else {
            res.writeHead(404).end('PAGE NOT FOUND');
        }
    } else {
        // What happens if extension has a value (Requesting for a file)

    }

}