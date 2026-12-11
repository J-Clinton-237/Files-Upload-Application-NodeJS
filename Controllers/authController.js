import { loginAuth } from "../Services/auth.js";

export function login(req, res){
    loginAuth(req, res);
}