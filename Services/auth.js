import busboy from 'busboy';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url'
import { writeLog } from '../utils/utils.js';
import { dirname } from 'node:path';
const __fileName = fileURLToPath(import.meta.url);
const __dirName = dirname(__fileName);
let fieldData = {};

export function loginAuth(req, res) {
    let bb = busboy({ headers: req.headers });

    bb.on('field', (Name, Value) => {
        // Fires on field text inputs
        fieldData[Name] = Value;
    });
    bb.on('close', () => {
        writeLog('Busboy finnished parsing the Login request')
    })

    req.pipe(bb) // Trying to pipe the request to bb for parsing
}