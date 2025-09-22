import express from "express";


const app = express();
const { PORT } = process.env;

app.listen(PORT, () => {
    console.log(`Servidor está rodando na porta ${PORT}`)
});
