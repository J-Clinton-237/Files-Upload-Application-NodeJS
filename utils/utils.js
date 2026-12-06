export function allowTCP(req, res) {
    // Allow TCP connection from all sources
    res.setHeader("Access-Control-Allow-Origin", '*')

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