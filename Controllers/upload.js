import { uploadFile } from "../Services/landingPage.js";

export function upload(req, res){
    uploadFile(req, res);
}