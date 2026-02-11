const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
const path = require("path");

app.use(express.static(path.join(__dirname)));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

io.on("connection", (socket) => {
    console.log("مستخدم جديد متصل");

    socket.on("chat message", (msg) => {
        io.emit("chat message", msg);
    });

    socket.on("chat file", (fileData) => {
        io.emit("chat file", fileData);
    });

    socket.on("disconnect", () => {
        console.log("مستخدم فصل");
    });
});

http.listen(3000, () => {
    console.log("السيرفر شغال على http://localhost:3000");
});
