import { Router } from "express";
import { Pocao } from "../models/Pocao.js";

const router = Router();

// GET /api/pocoes - lista todas as poções
router.get("/", async (req, res) => {
  try {
    const pocoes = await Pocao.findAll({ order: [["id", "ASC"]] });
    res.status(200).json(pocoes);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao listar as poções." });
  }
});

// GET /api/pocoes/:id - detalha uma poção
router.get("/:id", async (req, res) => {
  try {
    const pocao = await Pocao.findByPk(req.params.id);
    if (!pocao) {
      return res.status(404).json({ erro: "Poção não encontrada." });
    }
    res.status(200).json(pocao);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao buscar a poção." });
  }
});

// POST /api/pocoes - cadastra uma poção
router.post("/", async (req, res) => {
  try {
    const { nome, descricao, imagem, preco } = req.body;

    if (!nome || !descricao || preco === undefined || preco === null) {
      return res
        .status(400)
        .json({ erro: "Campos obrigatórios: nome, descricao e preco." });
    }

    const nova = await Pocao.create({ nome, descricao, imagem, preco });
    res.status(201).json(nova);
  } catch (erro) {
    console.error(erro);
    res.status(400).json({ erro: "Dados inválidos para cadastrar a poção." });
  }
});

// DELETE /api/pocoes/:id - remove uma poção
router.delete("/:id", async (req, res) => {
  try {
    const pocao = await Pocao.findByPk(req.params.id);
    if (!pocao) {
      return res.status(404).json({ erro: "Poção não encontrada." });
    }
    await pocao.destroy();
    res.status(204).send();
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao remover a poção." });
  }
});

export default router;
