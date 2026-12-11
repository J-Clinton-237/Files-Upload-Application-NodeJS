import { serveFiles } from "../Services/landingPage.js";

export function files(req,res){
    serveFiles(req, res);
}