import busboy from 'busboy';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url'
import { writeLog } from '../utils/utils.js';
import { dirname } from 'node:path';


const __fileName = fileURLToPath(import.meta.url);
const __dirName = dirname(__fileName);
let fieldData = {};
// Sample login Info for test
let validUser = { email: 'jeffclin@gmail.com', pwd: 'qwertyuiop' }

// This function handles the Incoming request strictly as an object
function getBody(req, res) {
    return new Promise((resolve, reject) => {
        let data = '';
        req.on('data', chunk => {
            data += chunk;
        })
        req.on('end', () => {
            if (data == '[object Object]') {
                res.end('Convert that req from the frontend to a string first');
                return undefined;
            } else {
                try {
                    resolve(JSON.parse(data));
                } catch (error) {
                    console.log(error);
                }
            }
        })
    })
}

export async function loginAuth(req, res) {
    fieldData = await getBody(req, res);
    /* let bb = busboy({ headers: req.headers });
    // Event for handling incoming form data
    bb.on('field', (Name, Value) => {
        // Fires on field text inputs
        fieldData[Name] = Value;
    });
    bb.on('close', () => {
        writeLog('Busboy finished parsing the Login request')
    })
    req.pipe(bb); // Trying to pipe the request to bb for parsing */

    console.log(fieldData);
    console.log(fieldData === validUser);

    res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ status: 'ok' }));
    return;
}