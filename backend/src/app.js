import express from "express";
import cors from "cors";

import pocoesRouter from "./routes/pocoes.js";
import "./models/Pocao.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/pocoes", pocoesRouter);

app.get("/", (req, res) => {
  res.json({
    mensagem: "API da loja Poções e Soluções no ar!",
    documentacao: "Use /api/pocoes para listar, cadastrar e remover poções.",
  });
});
