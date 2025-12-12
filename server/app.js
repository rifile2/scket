import express from 'express';
import { Server } from "socket.io";
import {createServer} from "http";
import cors from "cors";
const app = express();
const port = 3000

const server  = createServer(app);
const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        method:["GET","POST"],
        credentials:true,

    },
})
app.use(
    cors({
        origin:"http://localhost:5173",
        method:["GET","POST"],
        credentials:true,
    })
);
app.get("/", (req, res) => {
    res.send("Hello World!");
})
io.on("connection",(socket)=>{
    console.log("User connected");
    console.log("ID",socket.id);
    socket.on("message",(data)=>{
        console.log(data);
    })
    socket.on('disconnect',(socket)=>{
        console.log("User disconnected");
    })
});
server.listen(port,()=>{
    console.log(`App listening on port ${port}`);
});