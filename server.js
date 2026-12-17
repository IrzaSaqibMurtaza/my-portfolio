
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const filePath = path.join(__dirname, "index.html");

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(500);
            res.end("Unable to load portfolio.");
            return;
        }

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log(`Portfolio running on port ${PORT}`);
});
