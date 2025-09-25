var http = require('http');
var fs = require('fs');

http.createServer(function(req, res) {
    fs.readFile('example.txt', 'utf8', function(err, data) {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.write(err ? 'Error reading file' : data);
        res.end();
    });
}).listen(3000, () => console.log('Server running on http://localhost:3000'));
