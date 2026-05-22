import express from "express";
import pizzasRouter from "./routers/pizzas.js";
const SERVER_URL = process.env.SERVER_URL || "localhost";
const SERVER_PORT = process.env.SERVER_PORT || 2222;
const app = express();

app.use("/pizzas", pizzasRouter);

app.listen(SERVER_PORT, (error) => {
    if(error){
        return console.error(error);
    }
    console.log(`Server listening on ${SERVER_URL}:${SERVER_PORT}`);
})