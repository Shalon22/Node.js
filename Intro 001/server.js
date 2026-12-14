import http from 'node:http' //module

http.createServer((req,res) => { //basic setup of a server
    res.writeHead(200, {'Content-Type': 'text/plain'})
    res.end("Hello world from node.js")
}).listen(8080, () => console.log(" server is running on http://localhost:8080"))
