import http from 'node:http'

http.createServer((req,res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'})
    res.end("Hello world from node.js")
}).listen(8080, () => console.log(" server is running onhttp://localhost:8080"))
