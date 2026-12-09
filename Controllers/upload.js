import uploadFile  from "../Services/fileOperations.js";

export function upload(req, res){
    uploadFile(req, res);
}