import fs from 'node:fs'
import { dirname } from 'node:path';
import { Mime } from 'mime';
import busboy from 'busboy';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url'
import { writeLog } from '../utils/utils.js';
const __fileName = fileURLToPath(import.meta.url)
const __dirName = dirname(__fileName)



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


export async function uploadFile(req, res) {
    let feildData = {};
    let folder = join(__dirName, '..', 'Storage', 'Uploads')
    fs.mkdir(folder, (err) => {
        if (err) {
            //console.error(error.message);
        } else {
            console.log('Folder Created');
        }
    });
    let bb = busboy({ headers: req.headers })
    bb.on('field', (Name, Value) => {
        // Fires on field text inputs
        feildData[Name] = Value;
    });
    bb.on('file', (Name, FileStream, Info) => {
        const destinationFolder = fs.createWriteStream(join(folder, Info.filename));// Writable stream
        FileStream.pipe(destinationFolder);
        // This lstener detect when all parts of the current stream arrived succesfully 
        destinationFolder.on('close', () => {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('Successful Upload');
            writeLog('File uploaded successfully');
        })
        deliverLandingPage.on('error',(err)=>{
            writeLog(`An error occured ${err.message}`)
            fs.unlink(deliverLandingPage)// Clean up incomplete upload
        })
    })
    bb.on('close', () => {
        writeLog('Busboy finnished parsing the request')
    })

    req.pipe(bb)
    // Trying to pipeline the req body directly to a writable stream
}