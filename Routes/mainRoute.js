import fs from 'node:fs';
import {path, join, extname}  from 'node:path';
import { defaultPage } from '../Controllers';

let MIMES = {
        'audio/mpeg': '.mp3',
        'video/mp4': '.mp4'
    };
let folder = './Uploads';

export async function routeRequest(req, res){
    let extension = extname(req.url);
    if (!extension) {
        
    
    console.log(req.url);
    if (req.url === '/') {  // Landing Page Route
        defaultPage(req, res)
    } else if(req.url === '/upload') {  //Upload Route
        try {
            fs.mkdir(folder, (err) => {
                if (err) {
                    //console.error(error.message);
                }else{
                    console.log('Folder Created');
                }
            });
            // Trying to pipeline the req body directly to a writable stream
            await pipeline(req, fs.createWriteStream(join(folder, 'FirstTry.mp4')));
            res.end('Success');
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
        res.writeHead(400).end('Currently unavailabe');
    }
    } else{

    }

}