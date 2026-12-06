import fs from 'node:fs'

export function deliverLandingPage(req, res){
       fs.readFile('./static/index.html', 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(400, 'Couldn\'t load page correctly.').end('Couldn\'t load');
            console.log(err);
        } else {
            res.writeHead(200, {
                'Content-Type': 'text/html'
            })
            res.end(data) // Send html contents to font end
        }
    })
}