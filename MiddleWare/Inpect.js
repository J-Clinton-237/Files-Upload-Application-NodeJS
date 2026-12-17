export function requestParser(req, res){
    let reqArray = [];
    reqArray = req.url.split('/').filter(x => x !== '');
    console.log(reqArray);
    return;
}