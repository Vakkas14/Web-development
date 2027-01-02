const fs = require("fs");

fs.writeFile("massage.txt", "Welcome to node.js", (err)=>{
    if(err) throw err;
    console.log("File has been save! after writing");
})

fs.readFile("massage.txt","utf-8", (err, data)=>{
    if(err) throw err;
    console.log(data)
})