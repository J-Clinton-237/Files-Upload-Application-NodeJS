import { appendFile } from "node:fs";
import { join } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from 'node:url';
const __fileName = fileURLToPath(import.meta.url);
const __dirName = dirname(__fileName);
const logDestination = join(__dirName,'..','Logs.log');
// Need to keep directory anchored to this location using __dirName so logDestination path always works

// Responsible for writing logs
export function writeLog(message){
    const timeStamp = new Date().toISOString();// Generate time of calling in ISO format
    appendFile(logDestination,`${timeStamp}:${message}\n`,(err)=>{
        if(err){
            console.log('Logger Experienced an Error', err.message);
        }
    })
}

export function allowTCP(req, res) {
    // Allow TCP connection from all sources
    res.setHeader("Access-Control-Allow-Origin", '*');

    // Preflight option request handling(Deal with browser preflight conditions for POST)
    if (req.method === 'OPTIONS') {
       
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        res.end();
        return;
    }
}