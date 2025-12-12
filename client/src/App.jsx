import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Container, TextField, Typography } from "@mui/material";

// SOCKET SHOULD BE OUTSIDE COMPONENT
const socket = io("http://localhost:3000");

const App = () => {
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        socket.emit("message", message);
    };

    useEffect(() => {
        socket.on("connect", () => {
            console.log("Connected to server:", socket.id);
        });

        socket.on("welcome", (msg) => {
            console.log("Server says:", msg);
        });

        return () => {
            socket.off("connect");
            socket.off("welcome");
        };
    }, []);

    return (
        <Container maxWidth="sm">
            <Typography variant="h5" gutterBottom>
                Welcome to the server!
            </Typography>

            <form onSubmit={handleSubmit}>
                <TextField
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    id="outlined-basic"
                    label="Message"
                    variant="outlined"
                />
                <button type="submit">Submit</button>
            </form>
        </Container>
    );
};

export default App;
