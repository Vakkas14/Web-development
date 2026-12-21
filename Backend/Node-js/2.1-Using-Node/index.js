// import the http module
const sever = require("http");

// create server
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("welcome to the Node.js");
})

// listen on pport 3000
server.listen(3000, () =>{
    console.log("Server is running on http://localhost:3000");
})
